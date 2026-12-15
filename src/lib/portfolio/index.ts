import { extractPortfolioWithGemini, type PortfolioAIResult } from "./ai";
import {
  readCache,
  readPublishedProjects,
  writeCache,
  writePublishedProjects,
} from "./cache";
import {
  isSupportedDocument,
  isSupportedImage,
  isWithinSizeLimit,
  listPortfolioFiles,
  readDriveTextFile,
} from "./drive";
import type { ImageInventoryItem, PortfolioProject } from "./types";
import { deduplicateProjects, validatePortfolioResult } from "./validate";

export type { PortfolioProject } from "./types";

const PLACEHOLDER_IMAGE = "/banner-main.webp";
const MAX_DOCUMENTS_PER_BUILD = 20;

export async function refreshPortfolioCache(): Promise<PortfolioProject[]> {
  return getPortfolioProjects({ forceRefresh: true });
}

export async function getPortfolioProjects(options?: {
  forceRefresh?: boolean;
}): Promise<PortfolioProject[]> {
  if (!options?.forceRefresh) {
    const cachedProjects = await readPublishedProjects();
    if (cachedProjects) {
      return cachedProjects;
    }
  }

  const files = await listPortfolioFiles();

  const documents = files
    .filter((file) => isSupportedDocument(file) && isWithinSizeLimit(file))
    .slice(0, MAX_DOCUMENTS_PER_BUILD);

  const images: ImageInventoryItem[] = files
    .filter((file) => isSupportedImage(file) && isWithinSizeLimit(file))
    .map((file) => ({
      id: file.id,
      name: file.name,
      mimeType: file.mimeType,
      modifiedTime: file.modifiedTime,
      size: file.size,
    }));

  const imageByName = new Map(images.map((img) => [img.name, img]));
  const availableImageNames = new Set(imageByName.keys());
  const imageInventoryKey = Array.from(availableImageNames).sort().join("|");
  const embeddedImageMap = new Map<string, string>();

  const extractedProjects: PortfolioProject[] = [];
  let failedCount = 0;

  for (const doc of documents) {
    try {
      let validated: PortfolioAIResult | null = null;

      if (doc.modifiedTime) {
        const cached = await readCache<PortfolioAIResult>(
          doc.id,
          doc.modifiedTime,
          imageInventoryKey,
        );
        if (cached) {
          const cachedImageNames = new Set(availableImageNames);
          for (const project of cached.projects) {
            if (project.image && project.image.startsWith(`${doc.id}-embedded-`)) {
              cachedImageNames.add(project.image);
              embeddedImageMap.set(
                project.image,
                `/.netlify/functions/portfolio-image?embedded=${encodeURIComponent(project.image)}`,
              );
            }
          }
          validated = validatePortfolioResult(cached, cachedImageNames);
        }
      }

      if (!validated) {
        const { text, embeddedImages } = await readDriveTextFile(doc);
        if (!text.trim()) {
          continue;
        }

        const docAvailableImages = new Set(availableImageNames);
        for (const [name, publicUrl] of embeddedImages) {
          docAvailableImages.add(name);
          embeddedImageMap.set(name, publicUrl);
        }

        const aiResult = await extractPortfolioWithGemini(
          text,
          Array.from(docAvailableImages),
        );
        validated = validatePortfolioResult(aiResult, docAvailableImages);

        if (doc.modifiedTime) {
          await writeCache(doc.id, doc.modifiedTime, validated, imageInventoryKey);
        }
      }

      extractedProjects.push(
        ...validated.projects.map((project) => ({
          ...project,
          category: project.category?.trim() || "Uncategorized",
          image: project.image ?? PLACEHOLDER_IMAGE,
        })),
      );
    } catch (error) {
      failedCount += 1;
      console.error(
        `[portfolio] Failed processing document "${doc.name}" (${doc.id}):`,
        error instanceof Error ? error.message : "Unknown error",
      );
    }
  }

  if (documents.length > 0 && failedCount === documents.length) {
    throw new Error("All portfolio documents failed to process.");
  }

  const uniqueProjects = deduplicateProjects(extractedProjects);

  const resolvedProjects = await Promise.all(
    uniqueProjects.map(async (project): Promise<PortfolioProject> => {
      if (!project.image || project.image === PLACEHOLDER_IMAGE) {
        return { ...project, image: PLACEHOLDER_IMAGE };
      }

      const embeddedUrl = embeddedImageMap.get(project.image);
      if (embeddedUrl) {
        return { ...project, image: embeddedUrl };
      }

      const imageItem = imageByName.get(project.image);
      if (!imageItem) {
        return { ...project, image: PLACEHOLDER_IMAGE };
      }

      return {
        ...project,
        image: `/.netlify/functions/portfolio-image?id=${encodeURIComponent(imageItem.id)}`,
      };
    }),
  );

  await writePublishedProjects(resolvedProjects);

  return resolvedProjects;
}
