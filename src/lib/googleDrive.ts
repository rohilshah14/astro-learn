import { google } from "googleapis";
import mammoth from "mammoth";

export interface PortfolioProject {
  title: string;
  category: string;
  description: string;
  image?: string;
  technologies: string[];
  liveUrl: string;
}

const folderId = import.meta.env.GOOGLE_DRIVE_FOLDER_ID;

const privateKey = import.meta.env.GOOGLE_PRIVATE_KEY
  ?.trim()
  .replace(/^["']|["']$/g, "")
  .replace(/\\n/g, "\n");

const clientEmail = import.meta.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;

if (!folderId || !privateKey || !clientEmail) {
  throw new Error("Google Drive environment variables are missing.");
}

const auth = new google.auth.JWT({
  email: clientEmail,
  key: privateKey,
  scopes: ["https://www.googleapis.com/auth/drive.readonly"],
});

const drive = google.drive({
  version: "v3",
  auth,
});

// Find the DOCX file inside the Google Drive folder.
async function getDocumentFileId(): Promise<string> {
  const response = await drive.files.list({
    q: `'${folderId}' in parents and name = 'astrojs-summary-content.docx' and trashed = false`,
    fields: "files(id, name, mimeType)",
  });

  const file = response.data.files?.[0];

  if (!file?.id) {
    throw new Error(
      "astrojs-summary-content.docx was not found in the Google Drive folder."
    );
  }

  console.log("Found Google Drive document:", file.name);

  return file.id;
}

// Download and convert the DOCX file to HTML (preserving embedded images).
async function getDocumentHtml(fileId: string): Promise<string> {
  const response = await drive.files.get(
    {
      fileId,
      alt: "media",
    },
    {
      responseType: "arraybuffer",
    }
  );

  const buffer = Buffer.from(response.data as ArrayBuffer);

  const result = await mammoth.convertToHtml({
    buffer,
  });

  return result.value;
}

// Convert an HTML section to plain text lines for field extraction.
function htmlToText(html: string): string {
  return html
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

// Extract a field value from one project section.
function getField(sectionText: string, field: string): string {
  const regex = new RegExp(
    `^\\s*${field}\\s*:\\s*([\\s\\S]*?)(?=\\n\\s*[A-Za-z][A-Za-z ]*\\s*:|$)`,
    "im"
  );

  return sectionText.match(regex)?.[1]?.trim() ?? "";
}

// Parse all portfolio projects.
function getProjects(documentHtml: string): PortfolioProject[] {
  const sections = documentHtml.split(/(?=<[^>]+>\s*Section\s+\d+\s*:)/i);

  return sections
    .slice(1)
    .map((sectionHtml): PortfolioProject | null => {
      const sectionText = htmlToText(sectionHtml);
      const title = getField(sectionText, "Project Title");

      if (!title) {
        return null;
      }

      const technologies = getField(sectionText, "Technologies")
        .split(",")
        .map((technology) => technology.trim())
        .filter(Boolean);

      const liveUrl = getField(sectionText, "Live URL");
      const imageSrc = sectionHtml.match(/<img[^>]+src="([^"]+)"/i)?.[1];

      return {
        title,
        category: getField(sectionText, "Category"),
        description: getField(sectionText, "Description"),
        image: imageSrc || getField(sectionText, "Image") || undefined,
        technologies,
        liveUrl,
      };
    })
    .filter((project): project is PortfolioProject => project !== null);
}

// Main function used by Astro.
export async function getPortfolioProjects(): Promise<PortfolioProject[]> {
  try {
    await auth.authorize();

    const fileId = await getDocumentFileId();

    const documentHtml = await getDocumentHtml(fileId);

    console.log("Google Drive document HTML extracted.");

    const projects = getProjects(documentHtml);

    console.log("Portfolio projects found:", projects.length);

    return projects;
  } catch (error) {
    console.error("Google Drive portfolio error:", error);

    throw error;
  }
}
