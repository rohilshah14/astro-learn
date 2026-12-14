import { z } from "zod";
import { PortfolioSchema, type PortfolioAIResult } from "./ai";
import type { PortfolioProject } from "./types";

const SafeHttpsUrl = z
  .string()
  .url()
  .refine((value) => {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && !url.username && !url.password;
    } catch {
      return false;
    }
  }, "Only public HTTPS URLs are allowed.");

export function validatePortfolioResult(
  input: unknown,
  availableImageNames: Set<string>,
): PortfolioAIResult {
  const data = PortfolioSchema.parse(input);

  return {
    projects: data.projects.map((project) => {
      const safeImage =
        project.image && availableImageNames.has(project.image)
          ? project.image
          : null;

      let safeLiveUrl: string | null = null;
      if (project.liveUrl) {
        const checked = SafeHttpsUrl.safeParse(project.liveUrl);
        if (checked.success) {
          safeLiveUrl = checked.data;
        }
      }

      const uniqueTechnologies = Array.from(
        new Set(project.technologies.map((tech) => tech.trim()).filter(Boolean)),
      );

      return {
        ...project,
        category: project.category?.trim() || "Uncategorized",
        image: safeImage,
        technologies: uniqueTechnologies,
        liveUrl: safeLiveUrl,
      };
    }),
  };
}

export function deduplicateProjects(
  projects: PortfolioProject[],
): PortfolioProject[] {
  const seen = new Map<string, PortfolioProject>();

  for (const project of projects) {
    const key = project.title.trim().toLowerCase();
    if (!seen.has(key)) {
      seen.set(key, project);
    }
  }

  return Array.from(seen.values());
}
