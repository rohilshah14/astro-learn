import fs from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { getStore } from "@netlify/blobs";
import { google } from "googleapis";
import mammoth from "mammoth";
import type { DriveFile } from "./types";

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

const folderId =
  process.env.GOOGLE_DRIVE_FOLDER_ID ?? import.meta.env.GOOGLE_DRIVE_FOLDER_ID;
const clientEmail =
  process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL ??
  import.meta.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
const privateKey = (
  process.env.GOOGLE_PRIVATE_KEY ?? import.meta.env.GOOGLE_PRIVATE_KEY
)
  ?.trim()
  .replace(/^["']|["']$/g, "")
  .replace(/\\n/g, "\n");

if (!folderId || !clientEmail || !privateKey) {
  throw new Error("Google Drive environment variables are missing.");
}

const auth = new google.auth.JWT({
  email: clientEmail,
  key: privateKey,
  scopes: ["https://www.googleapis.com/auth/drive.readonly"],
});

export const drive = google.drive({ version: "v3", auth });

const DOCUMENT_MIME_TYPES = new Set([
  "application/vnd.google-apps.document",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/pdf",
  "text/plain",
  "text/markdown",
]);

const DOCUMENT_EXTENSIONS = [".docx", ".pdf", ".txt", ".md"];

const IMAGE_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".gif"];

export function isSupportedDocument(file: DriveFile): boolean {
  const lower = file.name.toLowerCase();
  if (lower === "portfolio_content_guide.md") {
    return false;
  }
  return (
    DOCUMENT_MIME_TYPES.has(file.mimeType) ||
    DOCUMENT_EXTENSIONS.some((ext) => lower.endsWith(ext))
  );
}

export function isSupportedImage(file: DriveFile): boolean {
  const lower = file.name.toLowerCase();
  return (
    IMAGE_MIME_TYPES.has(file.mimeType) ||
    IMAGE_EXTENSIONS.some((ext) => lower.endsWith(ext))
  );
}

export function isWithinSizeLimit(file: DriveFile): boolean {
  if (!file.size) return true;
  const parsed = Number(file.size);
  return Number.isFinite(parsed) && parsed <= MAX_FILE_SIZE_BYTES;
}

export async function listPortfolioFiles(): Promise<DriveFile[]> {
  await auth.authorize();

  const files: DriveFile[] = [];
  let pageToken: string | undefined;

  do {
    const result = await drive.files.list({
      q: `'${folderId}' in parents and trashed = false`,
      pageSize: 100,
      pageToken,
      orderBy: "modifiedTime desc",
      fields: "nextPageToken,files(id,name,mimeType,modifiedTime,size)",
    });

    for (const file of result.data.files ?? []) {
      if (file.id && file.name && file.mimeType) {
        files.push({
          id: file.id,
          name: file.name,
          mimeType: file.mimeType,
          modifiedTime: file.modifiedTime,
          size: file.size,
        });
      }
    }

    pageToken = result.data.nextPageToken ?? undefined;
  } while (pageToken);

  return files;
}

async function downloadFile(fileId: string): Promise<Buffer> {
  const response = await drive.files.get(
    { fileId, alt: "media" },
    { responseType: "arraybuffer" },
  );

  return Buffer.from(response.data as ArrayBuffer);
}

async function extractPdfText(buffer: Buffer): Promise<string> {
  const require = createRequire(import.meta.url);
  const mod = require("pdf-parse") as {
    default?: (buf: Buffer) => Promise<{ text: string }>;
    PDFParse?: new (opts: { data: Buffer }) => {
      getText: () => Promise<{ text: string }>;
      destroy?: () => Promise<void>;
    };
  };

  if (typeof mod.default === "function") {
    const result = await mod.default(buffer);
    return result.text;
  }

  if (typeof mod.PDFParse === "function") {
    const parser = new mod.PDFParse({ data: buffer });
    try {
      const result = await parser.getText();
      return result.text;
    } finally {
      await parser.destroy?.();
    }
  }

  throw new Error("Unsupported pdf-parse module export.");
}

const CONTENT_TYPE_TO_EXT: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};

function htmlToPlainText(html: string): string {
  return html
    .replace(/<img[^>]*src=["']([^"']+)["'][^>]*>/gi, "\n$1\n")
    .replace(/<\/(td|th)>/gi, " | ")
    .replace(/<\/(p|h[1-6]|div|li|tr)>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
}

async function extractDocxWithEmbeddedImages(
  fileId: string,
  buffer: Buffer,
): Promise<{ text: string; embeddedImages: Map<string, string> }> {
  const embeddedImages = new Map<string, string>();
  const outputDir = path.resolve("public/generated-portfolio");
  let imageIndex = 0;

  const result = await mammoth.convertToHtml(
    { buffer },
    {
      convertImage: mammoth.images.imgElement(async (image) => {
        const ext = CONTENT_TYPE_TO_EXT[image.contentType];
        if (!ext) {
          return { src: "" };
        }

        imageIndex += 1;
        const outputName = `${fileId}-embedded-${imageIndex}${ext}`;
        const imageBuffer = await image.read();

        let savedToBlob = false;
        try {
          const imageStore = getStore("portfolio-images");
          const arrayBuffer = imageBuffer.buffer.slice(
            imageBuffer.byteOffset,
            imageBuffer.byteOffset + imageBuffer.byteLength,
          ) as ArrayBuffer;
          await imageStore.set(`embedded:${outputName}`, arrayBuffer, {
            metadata: { contentType: image.contentType },
          });
          savedToBlob = true;
        } catch {
          // Fall back to local disk in dev environments without Netlify Blobs
        }

        if (!savedToBlob) {
          try {
            await fs.mkdir(outputDir, { recursive: true });
            await fs.writeFile(path.join(outputDir, outputName), imageBuffer);
          } catch {
            // Ignore local filesystem errors in read-only serverless environments
          }
        }

        const publicUrl = savedToBlob
          ? `/.netlify/functions/portfolio-image?embedded=${encodeURIComponent(outputName)}`
          : `/generated-portfolio/${outputName}`;
        embeddedImages.set(outputName, publicUrl);

        return { src: `[Embedded Image: ${outputName}]` };
      }),
    },
  );

  return {
    text: htmlToPlainText(result.value),
    embeddedImages,
  };
}

export async function readDriveTextFile(
  file: DriveFile,
): Promise<{ text: string; embeddedImages: Map<string, string> }> {
  if (!isWithinSizeLimit(file)) {
    throw new Error(`File exceeds 10 MB size limit: ${file.name}`);
  }

  // Native Google Docs: export to text/plain.
  if (file.mimeType === "application/vnd.google-apps.document") {
    const response = await drive.files.export(
      { fileId: file.id, mimeType: "text/plain" },
      { responseType: "arraybuffer" },
    );

    return {
      text: Buffer.from(response.data as ArrayBuffer).toString("utf8"),
      embeddedImages: new Map(),
    };
  }

  const buffer = await downloadFile(file.id);
  const lower = file.name.toLowerCase();

  if (
    file.mimeType ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    lower.endsWith(".docx")
  ) {
    return extractDocxWithEmbeddedImages(file.id, buffer);
  }

  if (file.mimeType === "application/pdf" || lower.endsWith(".pdf")) {
    return {
      text: await extractPdfText(buffer),
      embeddedImages: new Map(),
    };
  }

  if (
    file.mimeType === "text/plain" ||
    file.mimeType === "text/markdown" ||
    lower.endsWith(".txt") ||
    lower.endsWith(".md")
  ) {
    return {
      text: buffer.toString("utf8"),
      embeddedImages: new Map(),
    };
  }

  throw new Error(`Unsupported document type: ${file.name}`);
}

export async function downloadPortfolioImage(
  fileId: string,
  safeFileName: string,
): Promise<string> {
  const extension = path.extname(safeFileName).toLowerCase();
  if (!IMAGE_EXTENSIONS.includes(extension)) {
    throw new Error(`Unsupported portfolio image extension: ${extension}`);
  }

  const outputDir = path.resolve("public/generated-portfolio");
  await fs.mkdir(outputDir, { recursive: true });

  const outputName = `${fileId}${extension}`;
  const outputPath = path.join(outputDir, outputName);

  const buffer = await downloadFile(fileId);
  await fs.writeFile(outputPath, buffer);

  return `/generated-portfolio/${outputName}`;
}
