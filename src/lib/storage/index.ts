import fs from "node:fs/promises";
import path from "node:path";

/**
 * Returns the root directory where uploaded media & PDFs are stored.
 * - Locally: ./uploads
 * - On Easypanel VPS: /app/uploads (mounted as a persistent Volume)
 */
export function getUploadDir(): string {
  const configured = process.env.UPLOAD_DIR?.trim();
  if (configured) {
    return path.resolve(configured);
  }
  return path.resolve(process.cwd(), "uploads");
}

/**
 * Safely normalizes a storage key (e.g. "blogs/01-applied-ai.webp")
 * and prevents path traversal (../).
 */
export function sanitizeStorageKey(rawKey: string): string {
  const normalized = rawKey.replace(/\\/g, "/").replace(/^\/+/, "");
  const parts = normalized.split("/").filter(Boolean);

  if (parts.length === 0) {
    throw new Error("Invalid empty storage key");
  }

  for (const part of parts) {
    if (part === "." || part === ".." || part.includes("\0")) {
      throw new Error("Invalid storage key path");
    }
  }

  return parts.join("/");
}

/**
 * Resolves a safe absolute file path inside getUploadDir().
 */
export function resolveStoragePath(rawKey: string): string {
  const root = getUploadDir();
  const cleanKey = sanitizeStorageKey(rawKey);
  const fullPath = path.resolve(root, cleanKey);

  if (!fullPath.startsWith(root + path.sep) && fullPath !== root) {
    throw new Error("Storage path escapes upload directory");
  }

  return fullPath;
}

/**
 * Turns a stored media key into a public URL served by /api/media/...
 * Leaves existing full URLs (https://...) or /images/... paths untouched.
 */
export function getMediaPublicUrl(key: string | null | undefined): string {
  if (!key) return "";
  if (key.startsWith("http://") || key.startsWith("https://")) return key;
  if (key.startsWith("/")) return key;

  const cleanKey = sanitizeStorageKey(key);
  return `/api/media/${cleanKey}`;
}

export async function saveUploadedFile(params: {
  key: string;
  body: Buffer | Uint8Array;
}): Promise<{ key: string; url: string; fullPath: string }> {
  const cleanKey = sanitizeStorageKey(params.key);
  const fullPath = resolveStoragePath(cleanKey);

  await fs.mkdir(path.dirname(fullPath), { recursive: true });
  await fs.writeFile(fullPath, params.body);

  return {
    key: cleanKey,
    url: getMediaPublicUrl(cleanKey),
    fullPath,
  };
}

export async function deleteStoredFile(key: string): Promise<void> {
  const fullPath = resolveStoragePath(key);
  try {
    await fs.unlink(fullPath);
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code !== "ENOENT") {
      throw err;
    }
  }
}

export function getContentTypeFromKey(key: string): string {
  const ext = path.extname(key).toLowerCase();
  const map: Record<string, string> = {
    ".webp": "image/webp",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".svg": "image/svg+xml",
    ".avif": "image/avif",
    ".pdf": "application/pdf",
  };
  return map[ext] ?? "application/octet-stream";
}
