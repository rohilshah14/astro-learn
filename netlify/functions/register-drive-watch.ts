import { google } from "googleapis";
import { getStore } from "@netlify/blobs";
import { timingSafeEqual } from "node:crypto";
import type { Context } from "@netlify/functions";

interface DriveWatchState {
  channelId: string;
  resourceId: string;
  expiration: string;
  startPageToken: string;
  createdAt: string;
}

export default async function handler(
  request: Request,
  _context: Context,
): Promise<Response> {
  try {
    // 1. Allow POST requests only.
    if (request.method !== "POST") {
      return Response.json(
        { success: false, message: "Method not allowed." },
        { status: 405 },
      );
    }

    // 2. Read environment variables.
    const setupSecret = process.env.DRIVE_WATCH_SETUP_SECRET;
    const webhookToken = process.env.DRIVE_WEBHOOK_TOKEN;
    const siteUrl = process.env.SITE_URL;
    const serviceAccountEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;

    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(
      /^["']|["']$/g,
      "",
    )
      .replace(/\\n/g, "\n")
      .trim();

    if (
      !setupSecret ||
      !webhookToken ||
      !siteUrl ||
      !serviceAccountEmail ||
      !privateKey
    ) {
      return Response.json(
        {
          success: false,
          message: "Required environment variables are missing.",
        },
        { status: 500 },
      );
    }

    // 3. Verify the setup secret.
    const suppliedSecret = request.headers.get("x-setup-secret") ?? "";

    const expectedBuffer = Buffer.from(setupSecret);
    const suppliedBuffer = Buffer.from(suppliedSecret);

    const validSecret =
      expectedBuffer.length === suppliedBuffer.length &&
      timingSafeEqual(expectedBuffer, suppliedBuffer);

    if (!validSecret) {
      return Response.json(
        { success: false, message: "Unauthorized." },
        { status: 401 },
      );
    }

    // 4. Authenticate with Google Drive.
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

    // 5. Get the current Drive changes page token.
    const tokenResponse = await drive.changes.getStartPageToken({
      supportsAllDrives: true,
    });

    const startPageToken = tokenResponse.data.startPageToken;

    if (!startPageToken) {
      throw new Error("Google Drive did not return a start page token.");
    }

    // 6. Prepare the public Netlify webhook URL.
    const webhookUrl = `${siteUrl.replace(/\/+$/, "")}/.netlify/functions/drive-webhook`;

    // Google Drive changes channels can last up to 7 days.
    // We request 6 days so renewal can happen before expiration.
    const expiration = String(Date.now() + 6 * 24 * 60 * 60 * 1000);

    const channelId = crypto.randomUUID();

    // 7. Register the notification channel.
    const watchResponse = await drive.changes.watch({
      pageToken: startPageToken,
      supportsAllDrives: true,
      includeItemsFromAllDrives: true,
      includeRemoved: true,
      requestBody: {
        id: channelId,
        type: "web_hook",
        address: webhookUrl,
        token: webhookToken,
        expiration,
      },
    });

    const channel = watchResponse.data;

    if (!channel.id || !channel.resourceId) {
      throw new Error("Google Drive did not return valid channel details.");
    }

    // 8. Persist channel information across deployments.
    const store = getStore("google-drive-watch");

    const previousState = (await store.get("current", {
      type: "json",
    })) as DriveWatchState | null;

    const newState: DriveWatchState = {
      channelId: channel.id,
      resourceId: channel.resourceId,
      expiration: channel.expiration ?? expiration,
      startPageToken,
      createdAt: new Date().toISOString(),
    };

    await store.setJSON("current", newState);

    // 9. Stop the previous channel after the new one is saved.
    if (previousState?.channelId && previousState?.resourceId) {
      try {
        await drive.channels.stop({
          requestBody: {
            id: previousState.channelId,
            resourceId: previousState.resourceId,
          },
        });
      } catch (error) {
        console.warn(
          "Previous Drive channel could not be stopped:",
          error instanceof Error ? error.message : "Unknown error",
        );
      }
    }

    // 10. Return registration status.
    return Response.json({
      success: true,
      message: "Google Drive watch registered successfully.",
      channelId: channel.id,
      expiration: new Date(Number(newState.expiration)).toISOString(),
      webhookUrl,
    });
  } catch (error) {
    console.error(
      "Google Drive watch registration failed:",
      error instanceof Error ? error.message : "Unknown error",
    );

    return Response.json(
      {
        success: false,
        message: "Google Drive watch registration failed.",
      },
      { status: 500 },
    );
  }
}