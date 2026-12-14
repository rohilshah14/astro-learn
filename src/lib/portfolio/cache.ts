import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

const cacheDir = path.resolve(".astro/portfolio-cache");
const PROMPT_VERSION = "portfolio-v4";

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

export async function readCache<T>(
  fileId: string,
  modifiedTime: string,
  imageInventoryKey = "",
): Promise<T | null> {
  const key = cacheKey(fileId, modifiedTime, imageInventoryKey);
  const filePath = path.join(cacheDir, `${key}.json`);

  try {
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
  await fs.mkdir(cacheDir, { recursive: true });

  const key = cacheKey(fileId, modifiedTime, imageInventoryKey);
  const filePath = path.join(cacheDir, `${key}.json`);

  await fs.writeFile(filePath, JSON.stringify(value, null, 2), "utf8");
}
