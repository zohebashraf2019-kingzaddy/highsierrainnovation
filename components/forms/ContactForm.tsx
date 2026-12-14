"use client";

import { useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { getUI, type Lang } from "@/lib/i18n";
import { EMAIL_RE, Field, inputCls, phoneOk, postForm, SpamGuard, StatusMessage } from "./fields";

export default function ContactForm({ lang }: { lang: Lang }) {
  const ui = getUI(lang);
  const L =
    lang === "en"
      ? { first: "First name", last: "Last name", email: "Email", phone: "Telephone", message: "Message", send: "Send Message", done: "Message received. Thank you — our team will be in touch." }
      : { first: "Nombre", last: "Apellido", email: "Correo", phone: "Teléfono", message: "Mensaje", send: "Enviar Mensaje", done: "Mensaje recibido. Gracias, nuestro equipo se comunicará con usted." };
  const ref = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error" | "unconfigured">("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const fd = new FormData(ref.current!);
    const g = (k: string) => String(fd.get(k) || "").trim();
    const er: Record<string, string> = {};
    if (!g("firstName")) er.firstName = ui.form.requiredField;
    if (!g("lastName")) er.lastName = ui.form.requiredField;
    if (!EMAIL_RE.test(g("email"))) er.email = ui.form.invalidEmail;
    if (!phoneOk(g("phone"))) er.phone = ui.form.invalidPhone;
    if (!g("message")) er.message = ui.form.requiredField;
    setErrors(er);
    if (Object.keys(er).length) return;
    fd.set("lang", lang);
    setStatus("sending");
    const r = await postForm("/api/contact", fd);
    setStatus(r.ok ? "done" : r.status === 503 ? "unconfigured" : "error");
    if (r.ok) ref.current?.reset();
  }

  if (status === "done")
    return (
      <div role="status" className="flex items-start gap-4 border border-copper/30 bg-white p-8">
        <CheckCircle2 className="h-8 w-8 shrink-0 text-copper" aria-hidden />
        <p className="text-lg">{L.done}</p>
      </div>
    );

  const a = (k: string) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `${k}-error` } : {});
  return (
    <form ref={ref} onSubmit={onSubmit} noValidate className="relative grid gap-5 sm:grid-cols-2">
      <SpamGuard />
      <Field id="firstName" label={L.first} required error={errors.firstName}>
        <input id="firstName" name="firstName" className={inputCls} autoComplete="given-name" {...a("firstName")} />
      </Field>
      <Field id="lastName" label={L.last} required error={errors.lastName}>
        <input id="lastName" name="lastName" className={inputCls} autoComplete="family-name" {...a("lastName")} />
      </Field>
      <Field id="email" label={L.email} required error={errors.email}>
        <input id="email" name="email" type="email" className={inputCls} autoComplete="email" {...a("email")} />
      </Field>
      <Field id="phone" label={L.phone} required error={errors.phone}>
        <input id="phone" name="phone" type="tel" className={inputCls} autoComplete="tel" {...a("phone")} />
      </Field>
      <div className="sm:col-span-2">
        <Field id="message" label={L.message} required error={errors.message}>
          <textarea id="message" name="message" rows={5} maxLength={5000} className={inputCls} {...a("message")} />
        </Field>
      </div>
      <div className="space-y-4 sm:col-span-2">
        {status === "unconfigured" && <StatusMessage kind="info">{ui.form.notConfigured}</StatusMessage>}
        {status === "error" && <StatusMessage kind="error">{ui.form.failed}</StatusMessage>}
        <button type="submit" disabled={status === "sending"} className="bg-copper px-8 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-copper-light disabled:opacity-60">
          {status === "sending" ? ui.form.sending : L.send}
        </button>
      </div>
    </form>
  );
}
