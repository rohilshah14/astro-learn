import { getStore } from "@netlify/blobs";
import { google } from "googleapis";

const FALLBACK_IMAGE_PATH = "/banner-main.webp";

function fallbackRedirect(req: Request): Response {
  const origin = new URL(req.url).origin;
  return Response.redirect(`${origin}${FALLBACK_IMAGE_PATH}`, 302);
}

function getImageStore() {
  try {
    return getStore("portfolio-images");
  } catch {
    return null;
  }
}

export default async (req: Request): Promise<Response> => {
  const url = new URL(req.url);
  const embeddedName = url.searchParams.get("embedded")?.trim();
  const fileId = url.searchParams.get("id")?.trim();
  const imageStore = getImageStore();

  // 1. Serve embedded images extracted from .docx files via Netlify Blobs.
  if (embeddedName) {
    if (!/^[a-zA-Z0-9._-]+$/.test(embeddedName) || !imageStore) {
      return fallbackRedirect(req);
    }

    try {
      const entry = await imageStore.getWithMetadata(`embedded:${embeddedName}`, {
        type: "arrayBuffer",
      });
      if (!entry || !entry.data) {
        return fallbackRedirect(req);
      }

      const contentType =
        (entry.metadata?.contentType as string | undefined) || "image/png";

      return new Response(entry.data, {
        status: 200,
        headers: {
          "Content-Type": contentType,
          "Cache-Control": "public, max-age=300, s-maxage=3600",
        },
      });
    } catch {
      return fallbackRedirect(req);
    }
  }

  // 2. Serve Google Drive images by file ID.
  if (!fileId || !/^[a-zA-Z0-9_-]+$/.test(fileId)) {
    return fallbackRedirect(req);
  }

  if (imageStore) {
    try {
      const cached = await imageStore.getWithMetadata(`drive:${fileId}`, {
        type: "arrayBuffer",
      });
      if (cached && cached.data) {
        const contentType =
          (cached.metadata?.contentType as string | undefined) || "image/jpeg";
        return new Response(cached.data, {
          status: 200,
          headers: {
            "Content-Type": contentType,
            "Cache-Control": "public, max-age=300, s-maxage=3600",
          },
        });
      }
    } catch {
      // Continue to Drive fetch
    }
  }

  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY
    ?.trim()
    .replace(/^["']|["']$/g, "")
    .replace(/\\n/g, "\n");

  if (!clientEmail || !privateKey) {
    return fallbackRedirect(req);
  }

  try {
    const auth = new google.auth.JWT({
      email: clientEmail,
      key: privateKey,
      scopes: ["https://www.googleapis.com/auth/drive.readonly"],
    });

    const drive = google.drive({ version: "v3", auth });

    const meta = await drive.files.get({
      fileId,
      fields: "mimeType, name",
    });

    const mimeType = meta.data.mimeType || "image/jpeg";
    if (!mimeType.startsWith("image/")) {
      return fallbackRedirect(req);
    }

    const media = await drive.files.get(
      { fileId, alt: "media" },
      { responseType: "arraybuffer" },
    );

    const buffer = media.data as ArrayBuffer;

    if (imageStore) {
      try {
        await imageStore.set(`drive:${fileId}`, buffer, {
          metadata: { contentType: mimeType },
        });
      } catch {
        // Non-fatal if caching fails
      }
    }

    return new Response(buffer, {
      status: 200,
      headers: {
        "Content-Type": mimeType,
        "Cache-Control": "public, max-age=300, s-maxage=3600",
      },
    });
  } catch (error) {
    console.error(
      "[portfolio-image] Failed to serve image:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return fallbackRedirect(req);
  }
};
