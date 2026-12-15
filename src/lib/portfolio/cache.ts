import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { getStore } from "@netlify/blobs";
import type { PortfolioProject } from "./types";

const PROMPT_VERSION = "portfolio-v5";
const BLOB_STORE_NAME = "portfolio-cms";
const PROJECTS_CACHE_KEY = "published-projects";
const localCacheDir = path.resolve(".astro/portfolio-cache");

function cacheKey(
  fileId: string,
  modifiedTime: string,
  imageInventoryKey = "",
): string {
  return crypto
    .createHash("sha256")
    .update(`${fileId}:${modifiedTime}:${imageInventoryKey}:${PROMPT_VERSION}`)
    .digest("hex");
}

function getBlobStore(name = BLOB_STORE_NAME) {
  try {
    return getStore(name);
  } catch {
    return null;
  }
}

export async function readCache<T>(
  fileId: string,
  modifiedTime: string,
  imageInventoryKey = "",
): Promise<T | null> {
  const key = cacheKey(fileId, modifiedTime, imageInventoryKey);
  const store = getBlobStore();

  if (store) {
    try {
      const data = await store.get(`doc:${key}`, { type: "json" });
      if (data) return data as T;
    } catch {
      // Fall through to local cache
    }
  }

  try {
    const filePath = path.join(localCacheDir, `${key}.json`);
    return JSON.parse(await fs.readFile(filePath, "utf8")) as T;
  } catch {
    return null;
  }
}

export async function writeCache(
  fileId: string,
  modifiedTime: string,
  value: unknown,
  imageInventoryKey = "",
): Promise<void> {
  const key = cacheKey(fileId, modifiedTime, imageInventoryKey);
  const store = getBlobStore();

  if (store) {
    try {
      await store.setJSON(`doc:${key}`, value);
      return;
    } catch (error) {
      console.warn(
        "[portfolio-cache] Failed to write to Netlify Blobs, falling back to local:",
        error instanceof Error ? error.message : "Unknown error",
      );
    }
  }

  try {
    await fs.mkdir(localCacheDir, { recursive: true });
    const filePath = path.join(localCacheDir, `${key}.json`);
    await fs.writeFile(filePath, JSON.stringify(value, null, 2), "utf8");
  } catch {
    // Ignore local filesystem errors in read-only serverless environments
  }
}

export async function readPublishedProjects(): Promise<PortfolioProject[] | null> {
  const store = getBlobStore();
  if (store) {
    try {
      const data = await store.get(PROJECTS_CACHE_KEY, { type: "json" });
      if (Array.isArray(data)) {
        return data as PortfolioProject[];
      }
    } catch {
      // Fall through to local cache
    }
  }

  try {
    const filePath = path.join(localCacheDir, `${PROJECTS_CACHE_KEY}.json`);
    const data = JSON.parse(await fs.readFile(filePath, "utf8"));
    return Array.isArray(data) ? (data as PortfolioProject[]) : null;
  } catch {
    return null;
  }
}

export async function writePublishedProjects(
  projects: PortfolioProject[],
): Promise<void> {
  const store = getBlobStore();
  if (store) {
    try {
      await store.setJSON(PROJECTS_CACHE_KEY, projects);
      return;
    } catch (error) {
      console.warn(
        "[portfolio-cache] Failed to write published projects to Netlify Blobs:",
        error instanceof Error ? error.message : "Unknown error",
      );
    }
  }

  try {
    await fs.mkdir(localCacheDir, { recursive: true });
    const filePath = path.join(localCacheDir, `${PROJECTS_CACHE_KEY}.json`);
    await fs.writeFile(filePath, JSON.stringify(projects, null, 2), "utf8");
  } catch {
    // Ignore local filesystem errors in read-only serverless environments
  }
}
