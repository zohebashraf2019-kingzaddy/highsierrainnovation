"use client";

import { useRef, useState, type ReactNode } from "react";
import { ImagePlus, X } from "lucide-react";
import { site } from "@/lib/site";

export const inputCls =
  "w-full border border-obsidian/15 bg-white px-4 py-3.5 text-[15px] text-obsidian outline-none transition-colors placeholder:text-slate/40 focus:border-copper aria-[invalid=true]:border-red-600";

export function Field({ id, label, required, optional, error, children, hint }: { id: string; label: string; required?: boolean; optional?: string; error?: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.14em] text-slate">
        {label}
        {required && <span className="text-copper"> *</span>}
        {optional && <span className="ml-1 font-normal normal-case tracking-normal text-slate/60">({optional})</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-slate/60">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

/** Hidden anti-spam fields: honeypot + time-to-fill. */
export function SpamGuard() {
  const [started] = useState(() => Date.now());
  return (
    <>
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="company_website">Company website</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="started_at" value={started} />
    </>
  );
}

export type FileLabels = { add: string; tooBig: string; type: string; tooMany: string; hint: string };

export function validateFiles(files: File[], labels: FileLabels): string | null {
  if (files.length > site.uploads.maxFiles) return labels.tooMany;
  for (const f of files) {
    if (!(site.uploads.accept as readonly string[]).includes(f.type)) return labels.type;
    if (f.size > site.uploads.maxBytes) return labels.tooBig;
  }
  return null;
}

export function FilePicker({ id, files, setFiles, labels, error }: { id: string; files: File[]; setFiles: (f: File[]) => void; labels: FileLabels; error?: string }) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div>
      <input
        ref={ref}
        id={id}
        type="file"
        accept={site.uploads.accept.join(",")}
        multiple
        className="sr-only"
        aria-describedby={`${id}-hint`}
        aria-invalid={!!error}
        onChange={(e) => {
          const next = [...files, ...Array.from(e.target.files ?? [])].slice(0, site.uploads.maxFiles + 1);
          setFiles(next);
          e.target.value = "";
        }}
      />
      <button
        type="button"
        onClick={() => ref.current?.click()}
        className="flex w-full flex-col items-center justify-center gap-2 border border-dashed border-obsidian/25 bg-white px-6 py-8 text-slate transition-colors hover:border-copper hover:text-copper"
      >
        <ImagePlus className="h-6 w-6" aria-hidden />
        <span className="text-sm font-medium">{labels.add}</span>
        <span id={`${id}-hint`} className="text-xs text-slate/60">
          {labels.hint}
        </span>
      </button>
      {files.length > 0 && (
        <ul className="mt-3 space-y-2">
          {files.map((f, i) => (
            <li key={f.name + i} className="flex items-center justify-between gap-3 border border-obsidian/10 bg-white px-3 py-2 text-sm">
              <span className="truncate">
                {f.name} <span className="text-slate/60">({(f.size / 1024 / 1024).toFixed(2)} MB)</span>
              </span>
              <button type="button" onClick={() => setFiles(files.filter((_, k) => k !== i))} aria-label={`Remove ${f.name}`} className="p-1 text-slate hover:text-red-700">
                <X className="h-4 w-4" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
      {error && (
        <p className="mt-1.5 text-sm text-red-700" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Posts FormData with real upload progress (XMLHttpRequest).
 * Resolves with the server's status — the UI only shows success on a 2xx from the backend.
 */
export function postForm(url: string, data: FormData, onProgress?: (pct: number) => void): Promise<{ ok: boolean; status: number; error?: string }> {
  return new Promise((resolve) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", url);
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable && onProgress) onProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = () => {
      let body: { ok?: boolean; error?: string } = {};
      try {
        body = JSON.parse(xhr.responseText);
      } catch {}
      resolve({ ok: xhr.status >= 200 && xhr.status < 300 && body.ok === true, status: xhr.status, error: body.error });
    };
    xhr.onerror = () => resolve({ ok: false, status: 0, error: "network" });
    xhr.send(data);
  });
}

export function StatusMessage({ kind, children }: { kind: "error" | "info"; children: ReactNode }) {
  return (
    <div role="alert" className={`border-l-2 p-4 text-sm ${kind === "error" ? "border-red-700 bg-red-50 text-red-900" : "border-copper bg-copper/10 text-obsidian"}`}>
      {children}
    </div>
  );
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const phoneOk = (p: string) => p.replace(/\D/g, "").length >= 10;
