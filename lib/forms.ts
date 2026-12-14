import "server-only";
import { site } from "./site";
import type { MailAttachment } from "./mail";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function str(fd: FormData, key: string, max = 2000) {
  const v = fd.get(key);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

/** Honeypot + minimum fill time. Returns true when the submission looks automated. */
export function isSpam(fd: FormData) {
  if (str(fd, "company_website")) return true;
  const started = Number(str(fd, "started_at"));
  if (!started || Date.now() - started < 3000) return true;
  return false;
}

function sniff(buf: Uint8Array): string | null {
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return "image/png";
  if (buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46 && buf[8] === 0x57 && buf[9] === 0x45 && buf[10] === 0x42 && buf[11] === 0x50)
    return "image/webp";
  return null;
}

/** Validates uploaded images server-side (count, size, real file signature). */
export async function readImages(fd: FormData, key: string): Promise<{ ok: true; files: MailAttachment[] } | { ok: false; error: string }> {
  const entries = fd.getAll(key).filter((f): f is File => typeof f === "object" && f !== null && "arrayBuffer" in f && (f as File).size > 0);
  if (entries.length > site.uploads.maxFiles) return { ok: false, error: "too_many_files" };
  const files: MailAttachment[] = [];
  for (const f of entries) {
    if (f.size > site.uploads.maxBytes) return { ok: false, error: "file_too_large" };
    const buf = new Uint8Array(await f.arrayBuffer());
    const type = sniff(buf);
    if (!type || !(site.uploads.accept as readonly string[]).includes(type)) return { ok: false, error: "bad_file_type" };
    const ext = type.split("/")[1].replace("jpeg", "jpg");
    const base = (f.name || "photo").replace(/\.[^.]+$/, "").replace(/[^a-z0-9_-]/gi, "_").slice(0, 60) || "photo";
    files.push({ filename: `${base}.${ext}`, content: Buffer.from(buf).toString("base64") });
  }
  return { ok: true, files };
}
