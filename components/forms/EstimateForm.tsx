"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, CheckCircle2 } from "lucide-react";
import { getUI, t, type Lang } from "@/lib/i18n";
import { estimateOptions as O } from "@/lib/content";
import { site } from "@/lib/site";
import { EMAIL_RE, Field, FilePicker, inputCls, phoneOk, postForm, SpamGuard, StatusMessage, validateFiles } from "./fields";

type Data = {
  projectType: string;
  location: string;
  propertyType: string;
  description: string;
  timeline: string;
  budget: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  contactMethod: string;
  availability: string[];
  consent: boolean;
};

const empty: Data = {
  projectType: "",
  location: "",
  propertyType: "",
  description: "",
  timeline: "",
  budget: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  contactMethod: "phone",
  availability: [],
  consent: false,
};

const copy = {
  en: {
    steps: ["Project Type", "Project Details", "Your Information", "Review & Submit"],
    step: "Step",
    q1: "What type of project are you planning?",
    location: "Project address or ZIP code",
    property: "Property type",
    description: "Project description",
    descHint: "Tell us about the scope, the space and what you'd like to achieve.",
    timeline: "Desired timeline",
    budget: "Estimated budget",
    photos: "Project photographs",
    first: "First name",
    last: "Last name",
    email: "Email address",
    phone: "Telephone number",
    method: "Preferred contact method",
    avail: "Preferred consultation availability",
    review: "Please review your request before submitting.",
    edit: "Edit",
    consent: "I agree to be contacted by High Sierra Innovation about this request by phone, text or email. See our Privacy Policy.",
    choose: "Select…",
    pick: "Please select a project type.",
    doneTitle: "Request received.",
    doneBody: "Thank you — your estimate request has been delivered to the High Sierra Innovation team. We'll reach out using your preferred contact method.",
    doneCall: "Need to talk sooner? Call",
    addPhotos: "Add photos (JPG, PNG or WebP)",
    photoHint: "Up to 2 images, 2 MB each",
    none: "—",
  },
  es: {
    steps: ["Tipo de Proyecto", "Detalles", "Sus Datos", "Revisar y Enviar"],
    step: "Paso",
    q1: "¿Qué tipo de proyecto está planeando?",
    location: "Dirección del proyecto o código postal",
    property: "Tipo de propiedad",
    description: "Descripción del proyecto",
    descHint: "Cuéntenos sobre el alcance, el espacio y lo que desea lograr.",
    timeline: "Plazo deseado",
    budget: "Presupuesto estimado",
    photos: "Fotografías del proyecto",
    first: "Nombre",
    last: "Apellido",
    email: "Correo electrónico",
    phone: "Teléfono",
    method: "Método de contacto preferido",
    avail: "Disponibilidad preferida para la consulta",
    review: "Revise su solicitud antes de enviarla.",
    edit: "Editar",
    consent: "Acepto que High Sierra Innovation me contacte sobre esta solicitud por teléfono, mensaje de texto o correo. Consulte nuestra Política de Privacidad.",
    choose: "Seleccione…",
    pick: "Seleccione un tipo de proyecto.",
    doneTitle: "Solicitud recibida.",
    doneBody: "Gracias. Su solicitud de presupuesto fue entregada al equipo de High Sierra Innovation. Le contactaremos por el medio que prefirió.",
    doneCall: "¿Necesita hablar antes? Llame al",
    addPhotos: "Agregar fotos (JPG, PNG o WebP)",
    photoHint: "Hasta 2 imágenes de 2 MB cada una",
    none: "—",
  },
};

export default function EstimateForm({ lang }: { lang: Lang }) {
  const ui = getUI(lang);
  const c = copy[lang];
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [d, setD] = useState<Data>(empty);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error" | "unconfigured">("idle");
  const [progress, setProgress] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const type = new URLSearchParams(window.location.search).get("type");
    if (type && O.projectTypes.some((p) => p.id === type)) setD((v) => ({ ...v, projectType: type }));
  }, []);

  useEffect(() => {
    headingRef.current?.focus();
  }, [step]);

  const set = <K extends keyof Data>(k: K, v: Data[K]) => setD((p) => ({ ...p, [k]: v }));
  const lbl = (list: { id: string; label: { en: string; es: string } }[], id: string) => {
    const f = list.find((x) => x.id === id);
    return f ? t(f.label, lang) : c.none;
  };
  const fileLabels = { add: c.addPhotos, hint: c.photoHint, tooBig: ui.form.fileTooBig, type: ui.form.fileType, tooMany: ui.form.tooMany };

  function validate(s: number) {
    const e: Record<string, string> = {};
    const req = ui.form.requiredField;
    if (s === 0 && !d.projectType) e.projectType = c.pick;
    if (s === 1) {
      if (!d.location.trim()) e.location = req;
      if (!d.propertyType) e.propertyType = req;
      if (!d.description.trim()) e.description = req;
      if (!d.timeline) e.timeline = req;
      const fe = validateFiles(files, fileLabels);
      if (fe) e.photos = fe;
    }
    if (s === 2) {
      if (!d.firstName.trim()) e.firstName = req;
      if (!d.lastName.trim()) e.lastName = req;
      if (!EMAIL_RE.test(d.email)) e.email = ui.form.invalidEmail;
      if (!phoneOk(d.phone)) e.phone = ui.form.invalidPhone;
    }
    if (s === 3 && !d.consent) e.consent = req;
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  const next = () => validate(step) && setStep((s) => Math.min(3, s + 1));
  const back = () => {
    setErrors({});
    setStep((s) => Math.max(0, s - 1));
  };

  async function submit() {
    if (!validate(3)) return;
    setStatus("sending");
    setProgress(0);
    const fd = new FormData(formRef.current!);
    (Object.keys(d) as (keyof Data)[]).forEach((k) => {
      if (k === "availability") d.availability.forEach((a) => fd.append("availability", a));
      else if (k === "consent") fd.set("consent", d.consent ? "yes" : "");
      else fd.set(k, String(d[k]));
    });
    fd.set("lang", lang);
    files.forEach((f) => fd.append("photos", f));
    const r = await postForm("/api/estimate", fd, setProgress);
    if (r.ok) setStatus("done");
    else setStatus(r.status === 503 ? "unconfigured" : "error");
  }

  if (status === "done") {
    return (
      <div className="border border-copper/30 bg-white p-10 text-center md:p-16" role="status">
        <CheckCircle2 className="mx-auto h-14 w-14 text-copper" strokeWidth={1.3} aria-hidden />
        <h2 className="mt-6 text-3xl font-semibold">{c.doneTitle}</h2>
        <p className="mx-auto mt-4 max-w-lg text-slate">{c.doneBody}</p>
        <p className="mt-6 text-sm text-slate">
          {c.doneCall}{" "}
          <a href={`tel:${site.phone.tel}`} className="font-semibold text-copper">
            {site.phone.display}
          </a>
        </p>
      </div>
    );
  }

  const err = (k: string) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `${k}-error` } : {});

  return (
    <form ref={formRef} noValidate onSubmit={(e) => e.preventDefault()} className="relative">
      <SpamGuard />
      {/* Progress */}
      <ol className="mb-10 grid grid-cols-4 gap-2" aria-label="Progress">
        {c.steps.map((s, i) => (
          <li key={s} aria-current={i === step ? "step" : undefined}>
            <span className={`block h-1 transition-colors duration-500 ${i <= step ? "bg-copper" : "bg-obsidian/10"}`} />
            <span className={`mt-3 hidden text-[11px] font-semibold uppercase tracking-[0.14em] sm:block ${i === step ? "text-obsidian" : "text-slate/50"}`}>
              {String(i + 1).padStart(2, "0")} · {s}
            </span>
          </li>
        ))}
      </ol>
      <p className="sr-only" aria-live="polite">
        {c.step} {step + 1} / 4: {c.steps[step]}
      </p>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={reduce ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduce ? undefined : { opacity: 0, x: -24 }}
          transition={{ duration: 0.35 }}
        >
          <h2 ref={headingRef} tabIndex={-1} className="mb-8 text-2xl font-semibold outline-none md:text-3xl">
            {step === 0 ? c.q1 : c.steps[step]}
          </h2>

          {step === 0 && (
            <fieldset>
              <legend className="sr-only">{c.q1}</legend>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                {O.projectTypes.map((p) => {
                  const on = d.projectType === p.id;
                  return (
                    <label
                      key={p.id}
                      className={`relative flex cursor-pointer items-center gap-3 border px-4 py-4 text-sm font-medium transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-copper ${
                        on ? "border-copper bg-copper/10 text-obsidian" : "border-obsidian/15 bg-white hover:border-copper/60"
                      }`}
                    >
                      <input type="radio" name="projectTypeChoice" value={p.id} checked={on} onChange={() => set("projectType", p.id)} className="sr-only" />
                      <span className={`flex h-5 w-5 shrink-0 items-center justify-center border ${on ? "border-copper bg-copper text-white" : "border-obsidian/25"}`} aria-hidden>
                        {on && <Check className="h-3.5 w-3.5" />}
                      </span>
                      {t(p.label, lang)}
                    </label>
                  );
                })}
              </div>
              {errors.projectType && (
                <p className="mt-3 text-sm text-red-700" role="alert">
                  {errors.projectType}
                </p>
              )}
            </fieldset>
          )}

          {step === 1 && (
            <div className="grid gap-6 md:grid-cols-2">
              <Field id="location" label={c.location} required error={errors.location}>
                <input id="location" className={inputCls} value={d.location} onChange={(e) => set("location", e.target.value)} autoComplete="street-address" {...err("location")} />
              </Field>
              <Field id="propertyType" label={c.property} required error={errors.propertyType}>
                <select id="propertyType" className={inputCls} value={d.propertyType} onChange={(e) => set("propertyType", e.target.value)} {...err("propertyType")}>
                  <option value="">{c.choose}</option>
                  {O.propertyTypes.map((p) => (
                    <option key={p.id} value={p.id}>
                      {t(p.label, lang)}
                    </option>
                  ))}
                </select>
              </Field>
              <div className="md:col-span-2">
                <Field id="description" label={c.description} required error={errors.description} hint={c.descHint}>
                  <textarea id="description" rows={5} className={inputCls} value={d.description} onChange={(e) => set("description", e.target.value)} maxLength={5000} {...err("description")} />
                </Field>
              </div>
              <Field id="timeline" label={c.timeline} required error={errors.timeline}>
                <select id="timeline" className={inputCls} value={d.timeline} onChange={(e) => set("timeline", e.target.value)} {...err("timeline")}>
                  <option value="">{c.choose}</option>
                  {O.timelines.map((p) => (
                    <option key={p.id} value={p.id}>
                      {t(p.label, lang)}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="budget" label={c.budget} optional={ui.form.optional}>
                <select id="budget" className={inputCls} value={d.budget} onChange={(e) => set("budget", e.target.value)}>
                  {O.budgets.map((p) => (
                    <option key={p.id} value={p.id}>
                      {t(p.label, lang)}
                    </option>
                  ))}
                </select>
              </Field>
              <div className="md:col-span-2">
                <Field id="photos" label={c.photos} optional={ui.form.optional}>
                  <FilePicker id="photos" files={files} setFiles={setFiles} labels={fileLabels} error={errors.photos} />
                </Field>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-6 md:grid-cols-2">
              <Field id="firstName" label={c.first} required error={errors.firstName}>
                <input id="firstName" className={inputCls} value={d.firstName} onChange={(e) => set("firstName", e.target.value)} autoComplete="given-name" {...err("firstName")} />
              </Field>
              <Field id="lastName" label={c.last} required error={errors.lastName}>
                <input id="lastName" className={inputCls} value={d.lastName} onChange={(e) => set("lastName", e.target.value)} autoComplete="family-name" {...err("lastName")} />
              </Field>
              <Field id="email" label={c.email} required error={errors.email}>
                <input id="email" type="email" className={inputCls} value={d.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" {...err("email")} />
              </Field>
              <Field id="phone" label={c.phone} required error={errors.phone}>
                <input id="phone" type="tel" className={inputCls} value={d.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" {...err("phone")} />
              </Field>
              <fieldset className="md:col-span-2">
                <legend className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-slate">{c.method}</legend>
                <div className="flex flex-wrap gap-3">
                  {O.contactMethods.map((m) => (
                    <label key={m.id} className={`flex cursor-pointer items-center gap-2 border px-4 py-3 text-sm ${d.contactMethod === m.id ? "border-copper bg-copper/10" : "border-obsidian/15 bg-white"}`}>
                      <input type="radio" name="contactMethodChoice" checked={d.contactMethod === m.id} onChange={() => set("contactMethod", m.id)} className="accent-[#B78A52]" />
                      {t(m.label, lang)}
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset className="md:col-span-2">
                <legend className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-slate">
                  {c.avail} <span className="font-normal normal-case tracking-normal text-slate/60">({ui.form.optional})</span>
                </legend>
                <div className="flex flex-wrap gap-3">
                  {O.availability.map((m) => {
                    const on = d.availability.includes(m.id);
                    return (
                      <label key={m.id} className={`flex cursor-pointer items-center gap-2 border px-4 py-3 text-sm ${on ? "border-copper bg-copper/10" : "border-obsidian/15 bg-white"}`}>
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() => set("availability", on ? d.availability.filter((x) => x !== m.id) : [...d.availability, m.id])}
                          className="accent-[#B78A52]"
                        />
                        {t(m.label, lang)}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </div>
          )}

          {step === 3 && (
            <div>
              <p className="mb-6 text-slate">{c.review}</p>
              <dl className="divide-y divide-obsidian/10 border-y border-obsidian/10 bg-white">
                {(
                  [
                    [c.steps[0], lbl(O.projectTypes, d.projectType), 0],
                    [c.location, d.location, 1],
                    [c.property, lbl(O.propertyTypes, d.propertyType), 1],
                    [c.description, d.description, 1],
                    [c.timeline, lbl(O.timelines, d.timeline), 1],
                    [c.budget, lbl(O.budgets, d.budget), 1],
                    [c.photos, files.length ? files.map((f) => f.name).join(", ") : c.none, 1],
                    [`${c.first} / ${c.last}`, `${d.firstName} ${d.lastName}`, 2],
                    [c.email, d.email, 2],
                    [c.phone, d.phone, 2],
                    [c.method, lbl(O.contactMethods, d.contactMethod), 2],
                    [c.avail, d.availability.map((a) => lbl(O.availability, a)).join(", ") || c.none, 2],
                  ] as [string, string, number][]
                ).map(([k, v, s]) => (
                  <div key={k} className="grid grid-cols-[1fr_auto] gap-4 px-5 py-4 md:grid-cols-[14rem_1fr_auto]">
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-slate/70">{k}</dt>
                    <dd className="col-span-2 whitespace-pre-wrap break-words text-sm md:col-span-1">{v}</dd>
                    <button type="button" onClick={() => setStep(s)} className="col-start-2 row-start-1 self-start text-xs font-semibold uppercase tracking-[0.14em] text-copper hover:text-obsidian md:col-start-3">
                      {c.edit}
                    </button>
                  </div>
                ))}
              </dl>
              <label className="mt-8 flex cursor-pointer items-start gap-3 text-sm text-slate">
                <input type="checkbox" checked={d.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-1 h-4 w-4 accent-[#B78A52]" aria-invalid={!!errors.consent} />
                <span>
                  {c.consent} <span className="text-copper">*</span>
                </span>
              </label>
              {errors.consent && (
                <p className="mt-2 text-sm text-red-700" role="alert">
                  {errors.consent}
                </p>
              )}
              <div className="mt-6 space-y-3">
                {status === "sending" && files.length > 0 && (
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
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-10 flex items-center justify-between gap-4 border-t border-obsidian/10 pt-8">
        <button type="button" onClick={back} disabled={step === 0} className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate disabled:invisible hover:text-obsidian">
          ← {ui.form.back}
        </button>
        {step < 3 ? (
          <button type="button" onClick={next} className="bg-obsidian px-8 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-copper">
            {ui.form.next} →
          </button>
        ) : (
          <button type="button" onClick={submit} disabled={status === "sending"} className="bg-copper px-8 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-copper-light disabled:opacity-60">
            {status === "sending" ? ui.form.sending : ui.form.submit}
          </button>
        )}
      </div>
    </form>
  );
}
