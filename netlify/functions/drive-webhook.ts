import { google } from "googleapis";
import { getStore } from "@netlify/blobs";
import { timingSafeEqual } from "node:crypto";

interface DriveWatchState {
  channelId: string;
  resourceId: string;
  expiration: string;
  startPageToken: string;
  createdAt: string;
  knownFiles?: Record<string, string>;
}

interface DriveFileSnapshot {
  id: string;
  modifiedTime: string;
}

function safeCompare(a: string, b: string): boolean {
  const first = Buffer.from(a);
  const second = Buffer.from(b);

  return first.length === second.length && timingSafeEqual(first, second);
}

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  try {
    // 1. Read Google notification headers.
    const channelId = request.headers.get("x-goog-channel-id") ?? "";
    const resourceId = request.headers.get("x-goog-resource-id") ?? "";
    const channelToken = request.headers.get("x-goog-channel-token") ?? "";
    const resourceState = request.headers.get("x-goog-resource-state") ?? "";

    const expectedToken = process.env.DRIVE_WEBHOOK_TOKEN;

    if (
      !expectedToken ||
      !channelToken ||
      !safeCompare(channelToken, expectedToken)
    ) {
      return new Response("Unauthorized", { status: 401 });
    }

    // 2. Read the saved watch information.
    const store = getStore("google-drive-watch");

    const state = (await store.get("current", {
      type: "json",
    })) as DriveWatchState | null;

    // Google can send the initial sync notification before the
    // registration function has saved the channel information.
    if (resourceState === "sync" && !state) {
      return new Response(null, { status: 204 });
    }

    if (!state) {
      return new Response("Watch state not found", { status: 503 });
    }

    // 3. Verify that this notification belongs to our channel.
    if (channelId !== state.channelId || resourceId !== state.resourceId) {
      return new Response("Invalid notification channel", {
        status: 401,
      });
    }

    // 4. Ignore the initial sync notification.
    if (resourceState === "sync") {
      return new Response(null, { status: 204 });
    }

    if (resourceState !== "change") {
      return new Response(null, { status: 204 });
    }

    // 5. Check required environment variables.
    const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID;
    const serviceAccountEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
    const buildHookUrl = process.env.NETLIFY_BUILD_HOOK_URL;

    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(
      /^["']|["']$/g,
      "",
    )
      .replace(/\\n/g, "\n")
      .trim();

    if (!folderId || !serviceAccountEmail || !privateKey || !buildHookUrl) {
      throw new Error("Required environment variables are missing.");
    }

    // 6. Authenticate with Google Drive.
    const auth = new google.auth.JWT({
      email: serviceAccountEmail,
      key: privateKey,
      scopes: ["https://www.googleapis.com/auth/drive.readonly"],
    });

    await auth.authorize();

    const drive = google.drive({
      version: "v3",
      auth,
    });

    // 7. Retrieve all Drive changes since the saved page token.
    let pageToken = state.startPageToken;
    let latestPageToken = state.startPageToken;
    const changes: Array<{
      fileId?: string | null;
      removed?: boolean | null;
      file?: {
        id?: string | null;
        parents?: string[] | null;
        modifiedTime?: string | null;
        trashed?: boolean | null;
      } | null;
    }> = [];

    while (pageToken) {
      const response = await drive.changes.list({
        pageToken,
        pageSize: 1000,
        spaces: "drive",
        includeRemoved: true,
        includeItemsFromAllDrives: true,
        supportsAllDrives: true,
        includeCorpusRemovals: true,
        fields:
          "nextPageToken,newStartPageToken,changes(fileId,removed,file(id,parents,modifiedTime,trashed))",
      });

      changes.push(...(response.data.changes ?? []));

      if (response.data.nextPageToken) {
        pageToken = response.data.nextPageToken;
      } else {
        latestPageToken = response.data.newStartPageToken ?? pageToken;
        pageToken = "";
      }
    }

    // 8. List the current files directly inside the portfolio folder.
    const currentFiles: Record<string, string> = {};
    let filesPageToken: string | undefined;

    do {
      const response = await drive.files.list({
        q: `'${folderId}' in parents and trashed = false`,
        pageSize: 1000,
        pageToken: filesPageToken,
        spaces: "drive",
        supportsAllDrives: true,
        includeItemsFromAllDrives: true,
        fields: "nextPageToken,files(id,modifiedTime)",
      });

      for (const file of response.data.files ?? []) {
        if (file.id) {
          currentFiles[file.id] = file.modifiedTime ?? "";
        }
      }

      filesPageToken = response.data.nextPageToken ?? undefined;
    } while (filesPageToken);

    // 9. Compare the previous folder inventory with the current one.
    const previousFiles = state.knownFiles ?? {};

    const addedFiles = Object.keys(currentFiles).filter(
      (id) => !(id in previousFiles),
    );

    const deletedFiles = Object.keys(previousFiles).filter(
      (id) => !(id in currentFiles),
    );

    const updatedFiles = Object.keys(currentFiles).filter(
      (id) => id in previousFiles && currentFiles[id] !== previousFiles[id],
    );

    // Also check change records for files currently inside the folder.
    const changedFolderFiles = changes.some((change) => {
      const file = change.file;

      return Boolean(file?.id && file.parents?.includes(folderId));
    });

    const hasPortfolioChanges =
      addedFiles.length > 0 ||
      deletedFiles.length > 0 ||
      updatedFiles.length > 0 ||
      changedFolderFiles;

    // 10. Trigger a new Netlify deployment if portfolio files changed.
    if (hasPortfolioChanges) {
      const buildResponse = await fetch(buildHookUrl, {
        method: "POST",
      });

      if (!buildResponse.ok) {
        throw new Error(
          `Netlify Build Hook failed with status ${buildResponse.status}`,
        );
      }
    }

    // 11. Save the latest cursor and file inventory.
    // Save only after the Build Hook accepts the request.
    await store.setJSON("current", {
      ...state,
      startPageToken: latestPageToken,
      knownFiles: currentFiles,
    } satisfies DriveWatchState);

    console.log("Google Drive webhook processed", {
      added: addedFiles.length,
      updated: updatedFiles.length,
      deleted: deletedFiles.length,
      deploymentTriggered: hasPortfolioChanges,
    });

    return Response.json({
      success: true,
      portfolioChanged: hasPortfolioChanges,
      deploymentTriggered: hasPortfolioChanges,
    });
  } catch (error) {
    console.error(
      "Drive webhook error:",
      error instanceof Error ? error.message : "Unknown error",
    );

    // A 500 response allows Google to retry the notification.
    return Response.json(
      { success: false, message: "Webhook processing failed." },
      { status: 500 },
    );
  }
}
