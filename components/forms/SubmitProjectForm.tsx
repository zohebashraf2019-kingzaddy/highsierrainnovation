"use client";

import { useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { getUI, t, type Lang } from "@/lib/i18n";
import { estimateOptions } from "@/lib/content";
import { EMAIL_RE, Field, FilePicker, inputCls, postForm, SpamGuard, StatusMessage, validateFiles } from "./fields";

export default function SubmitProjectForm({ lang }: { lang: Lang }) {
  const ui = getUI(lang);
  const L =
    lang === "en"
      ? {
          name: "Customer name",
          email: "Email address",
          type: "Project type",
          location: "Project location or reference",
          desc: "Project description",
          photos: "Project photos",
          permission: "I took these photos (or have the right to share them) and give High Sierra Innovation permission to publish them in its project gallery after review.",
          send: "Submit Photos",
          choose: "Select…",
          need: "Please attach at least one photo.",
          add: "Add photos (JPG, PNG or WebP)",
          hint: "Up to 2 images, 2 MB each",
          doneT: "Thank you — your photos were received.",
          doneB: "Our team reviews every submission before anything is published. Nothing appears on the website automatically.",
        }
      : {
          name: "Nombre del cliente",
          email: "Correo electrónico",
          type: "Tipo de proyecto",
          location: "Ubicación o referencia del proyecto",
          desc: "Descripción del proyecto",
          photos: "Fotos del proyecto",
          permission: "Tomé estas fotos (o tengo derecho a compartirlas) y autorizo a High Sierra Innovation a publicarlas en su galería después de revisarlas.",
          send: "Enviar Fotos",
          choose: "Seleccione…",
          need: "Adjunte al menos una foto.",
          add: "Agregar fotos (JPG, PNG o WebP)",
          hint: "Hasta 2 imágenes de 2 MB cada una",
          doneT: "Gracias, recibimos sus fotos.",
          doneB: "Nuestro equipo revisa cada envío antes de publicar. Nada aparece en el sitio de forma automática.",
        };
  const ref = useRef<HTMLFormElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error" | "unconfigured">("idle");
  const [progress, setProgress] = useState(0);
  const fileLabels = { add: L.add, hint: L.hint, tooBig: ui.form.fileTooBig, type: ui.form.fileType, tooMany: ui.form.tooMany };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const fd = new FormData(ref.current!);
    const g = (k: string) => String(fd.get(k) || "").trim();
    const er: Record<string, string> = {};
    if (!g("name")) er.name = ui.form.requiredField;
    if (!EMAIL_RE.test(g("email"))) er.email = ui.form.invalidEmail;
    if (!g("projectType")) er.projectType = ui.form.requiredField;
    if (!fd.get("permission")) er.permission = ui.form.requiredField;
    const fe = files.length === 0 ? L.need : validateFiles(files, fileLabels);
    if (fe) er.photos = fe;
    setErrors(er);
    if (Object.keys(er).length) return;
    fd.set("lang", lang);
    files.forEach((f) => fd.append("photos", f));
    setStatus("sending");
    const r = await postForm("/api/submit-project", fd, setProgress);
    setStatus(r.ok ? "done" : r.status === 503 ? "unconfigured" : "error");
  }

  if (status === "done")
    return (
      <div role="status" className="border border-copper/30 bg-white p-10 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-copper" aria-hidden />
        <h2 className="mt-4 text-2xl font-semibold">{L.doneT}</h2>
        <p className="mx-auto mt-3 max-w-md text-slate">{L.doneB}</p>
      </div>
    );

  const a = (k: string) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `${k}-error` } : {});
  return (
    <form ref={ref} onSubmit={onSubmit} noValidate className="relative grid gap-5 sm:grid-cols-2">
      <SpamGuard />
      <Field id="name" label={L.name} required error={errors.name}>
        <input id="name" name="name" className={inputCls} autoComplete="name" {...a("name")} />
      </Field>
      <Field id="email" label={L.email} required error={errors.email}>
        <input id="email" name="email" type="email" className={inputCls} autoComplete="email" {...a("email")} />
      </Field>
      <Field id="projectType" label={L.type} required error={errors.projectType}>
        <select id="projectType" name="projectType" className={inputCls} defaultValue="" {...a("projectType")}>
          <option value="">{L.choose}</option>
          {estimateOptions.projectTypes.map((p) => (
            <option key={p.id} value={p.id}>
              {t(p.label, lang)}
            </option>
          ))}
        </select>
      </Field>
      <Field id="location" label={L.location} optional={ui.form.optional}>
        <input id="location" name="location" className={inputCls} />
      </Field>
      <div className="sm:col-span-2">
        <Field id="description" label={L.desc} optional={ui.form.optional}>
          <textarea id="description" name="description" rows={4} maxLength={5000} className={inputCls} />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field id="photos" label={L.photos} required>
          <FilePicker id="photos" files={files} setFiles={setFiles} labels={fileLabels} error={errors.photos} />
        </Field>
      </div>
      <label className="flex cursor-pointer items-start gap-3 text-sm text-slate sm:col-span-2">
        <input type="checkbox" name="permission" value="yes" className="mt-1 h-4 w-4 accent-[#B78A52]" aria-invalid={!!errors.permission} />
        <span>
          {L.permission} <span className="text-copper">*</span>
        </span>
      </label>
      {errors.permission && (
        <p className="-mt-3 text-sm text-red-700 sm:col-span-2" role="alert">
          {errors.permission}
        </p>
      )}
      <div className="space-y-4 sm:col-span-2">
        {status === "sending" && (
          <div aria-live="polite">
            <div className="h-1 w-full bg-obsidian/10">
              <div className="h-full bg-copper transition-[width]" style={{ width: `${progress}%` }} />
            </div>
            <p className="mt-1 text-xs text-slate">
              {ui.form.uploading} {progress}%
            </p>
          </div>
        )}
        {status === "unconfigured" && <StatusMessage kind="info">{ui.form.notConfigured}</StatusMessage>}
        {status === "error" && <StatusMessage kind="error">{ui.form.failed}</StatusMessage>}
        <button type="submit" disabled={status === "sending"} className="bg-copper px-8 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-copper-light disabled:opacity-60">
          {status === "sending" ? ui.form.sending : L.send}
        </button>
      </div>
    </form>
  );
}
