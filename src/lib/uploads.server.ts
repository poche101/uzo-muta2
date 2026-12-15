import { randomBytes } from "node:crypto";
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

const TYPES: Record<string, { ext: string; mime: string }> = {
  "image/jpeg": { ext: "jpg", mime: "image/jpeg" },
  "image/png": { ext: "png", mime: "image/png" },
  "image/webp": { ext: "webp", mime: "image/webp" },
};

function uploadsDir() {
  return path.join(process.cwd(), "data", "uploads");
}

export function safeUploadName(name: string) {
  if (!/^[a-zA-Z0-9._-]+$/.test(name) || name.includes("..")) return null;
  return name;
}

export async function saveUpload(type: string, base64: string) {
  const kind = TYPES[type];
  if (!kind) throw new Error("Use a JPG, PNG, or WebP image.");
  const bytes = Buffer.from(base64, "base64");
  if (bytes.length < 32 || bytes.length > 4_000_000) throw new Error("Choose an image under 4 MB.");
  const name = `${Date.now().toString(36)}-${randomBytes(6).toString("hex")}.${kind.ext}`;
  const dir = uploadsDir();
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, name), bytes);
  return name;
}

export async function readUpload(name: string) {
  const safe = safeUploadName(name);
  if (!safe) return null;
  const ext = path.extname(safe).slice(1);
  const mime = Object.values(TYPES).find((item) => item.ext === ext)?.mime;
  if (!mime) return null;
  try {
    const bytes = await readFile(path.join(uploadsDir(), safe));
    return { bytes, mime };
  } catch {
    return null;
  }
}

export async function removeUpload(name: string | null) {
  const safe = name ? safeUploadName(name) : null;
  if (!safe) return;
  await unlink(path.join(uploadsDir(), safe)).catch(() => undefined);
}
