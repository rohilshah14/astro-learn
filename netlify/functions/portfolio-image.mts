import { google } from "googleapis";

const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
const privateKey = process.env.GOOGLE_PRIVATE_KEY
  ?.trim()
  .replace(/^["']|["']$/g, "")
  .replace(/\\n/g, "\n");

export default async (req: Request): Promise<Response> => {
  const url = new URL(req.url);
  const fileId = url.searchParams.get("id")?.trim();

  if (!fileId || !/^[a-zA-Z0-9_-]+$/.test(fileId)) {
    return new Response("Invalid file id", { status: 400 });
  }

  if (!clientEmail || !privateKey) {
    return new Response("Google Drive credentials missing", { status: 500 });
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
      return new Response("Not an image", { status: 400 });
    }

    const media = await drive.files.get(
      { fileId, alt: "media" },
      { responseType: "arraybuffer" },
    );

    return new Response(Buffer.from(media.data as ArrayBuffer), {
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
    return new Response("Image not found", { status: 404 });
  }
};
