import type { Metadata } from "next";
import { Mail, MapPin, Navigation, Phone } from "lucide-react";
import ContactForm from "@/components/forms/ContactForm";
import { ButtonLink } from "@/components/ui";
import { FAQ, PageHero } from "@/components/Sections";
import { getUI, href, t, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta({
    lang,
    path: "/contact",
    title: lang === "en" ? "Contact Us — Reno General Contractor" : "Contacto — Contratista General en Reno",
    description:
      lang === "en"
        ? "Contact High Sierra Innovation at 412A East Taylor Street, Reno, NV 89502. Call (775) 357-9551 or email contact@highsierrainnovation.com."
        : "Contacte a High Sierra Innovation en 412A East Taylor Street, Reno, NV 89502. Llame al (775) 357-9551 o escriba a contact@highsierrainnovation.com.",
  });
}

export default async function ContactPage({ params }: P) {
  const { lang } = await params;
  const ui = getUI(lang);
  const en = lang === "en";
  return (
    <>
      <PageHero lang={lang} label={en ? "CONTACT" : "CONTACTO"} title={ui.cta.title} sub={en ? "For inquiries or to schedule a consultation, reach out — no project is too big or too small." : "Para consultas o para agendar una cita, contáctenos: ningún proyecto es demasiado grande ni pequeño."} />
      <section className="bg-ivory py-16 md:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <ul className="divide-y divide-obsidian/10 border-y border-obsidian/10">
              <ContactRow icon={<Phone className="h-5 w-5" />} label={en ? "General inquiries" : "Consultas generales"} value={site.phone.display} href={`tel:${site.phone.tel}`} />
              <ContactRow icon={<Mail className="h-5 w-5" />} label={ui.common.email} value={site.email} href={`mailto:${site.email}`} />
              {site.leadership.map((p) => (
                <ContactRow key={p.id} icon={<Phone className="h-5 w-5" />} label={`${p.name} · ${t(p.role, lang)}`} value={p.phone.display} href={`tel:${p.phone.tel}`} />
              ))}
              <ContactRow
                icon={<MapPin className="h-5 w-5" />}
                label={en ? "Office" : "Oficina"}
                value={`${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`}
                href={site.mapsDirectionsUrl}
                external
              />
            </ul>
            {site.hours && (
              <dl className="mt-8 space-y-1 text-sm">
                {site.hours.map((h) => (
                  <div key={h.days.en} className="flex justify-between">
                    <dt>{t(h.days, lang)}</dt>
                    <dd>{h.hours}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href={href(lang, "/request-estimate")}>{ui.nav.estimate}</ButtonLink>
              <a href={site.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-obsidian/30 px-6 py-4 text-[11px] font-bold uppercase tracking-[0.2em] hover:border-copper hover:text-copper">
                <Navigation className="h-4 w-4" aria-hidden /> {ui.common.directions}
              </a>
            </div>
          </div>
          <div className="bg-white p-8 shadow-[0_30px_80px_-50px_rgba(17,19,21,.5)] md:p-12">
            <h2 className="mb-8 text-3xl font-semibold">{en ? "Send us a message" : "Envíenos un mensaje"}</h2>
            <ContactForm lang={lang} />
          </div>
        </div>
      </section>
      <section aria-label={en ? "Map" : "Mapa"} className="h-[28rem] bg-stone grayscale-[40%]">
        <iframe
          title={en ? "Map to High Sierra Innovation, 412A East Taylor Street, Reno" : "Mapa a High Sierra Innovation, 412A East Taylor Street, Reno"}
          src={site.mapsEmbedUrl}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
      <FAQ lang={lang} />
    </>
  );
}

function ContactRow({ icon, label, value, href, external }: { icon: React.ReactNode; label: string; value: string; href: string; external?: boolean }) {
  return (
    <li>
      <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center gap-5 py-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-copper/40 text-copper transition-colors group-hover:bg-copper group-hover:text-white" aria-hidden>
          {icon}
        </span>
        <span>
          <span className="block text-xs uppercase tracking-[0.16em] text-slate/70">{label}</span>
          <span className="mt-1 block break-all font-display text-lg font-semibold group-hover:text-copper">{value}</span>
        </span>
      </a>
    </li>
  );
}
