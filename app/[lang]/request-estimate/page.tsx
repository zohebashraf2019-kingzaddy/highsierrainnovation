import type { Metadata } from "next";
import { Check, Mail, Phone } from "lucide-react";
import EstimateForm from "@/components/forms/EstimateForm";
import { PageHero } from "@/components/Sections";
import { type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta({
    lang,
    path: "/request-estimate",
    title: lang === "en" ? "Request a Free Estimate" : "Solicite un Presupuesto Gratis",
    description:
      lang === "en"
        ? "Request a free consultation and written estimate from High Sierra Innovation for construction, remodeling, roofing, siding or flooring in Reno and Northern Nevada."
        : "Solicite una consulta gratuita y un presupuesto por escrito a High Sierra Innovation para construcción, remodelación, techos, revestimientos o pisos en Reno y el norte de Nevada.",
  });
}

export default async function EstimatePage({ params }: P) {
  const { lang } = await params;
  const en = lang === "en";
  const points = en
    ? ["Free initial consultation", "Clear written project estimate", "Transparent communication", "No-pressure consultation"]
    : ["Consulta inicial gratuita", "Presupuesto claro por escrito", "Comunicación transparente", "Consulta sin presiones"];
  return (
    <>
      <PageHero lang={lang} label={en ? "FREE ESTIMATE" : "PRESUPUESTO GRATIS"} title={en ? "Start Your Project." : "Inicie Su Proyecto."} sub={en ? "Tell us about your plans in four quick steps." : "Cuéntenos sus planes en cuatro pasos rápidos."} />
      <section className="bg-ivory py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_22rem]">
          <div className="bg-ivory">
            <EstimateForm lang={lang} />
          </div>
          <aside className="space-y-8 self-start lg:sticky lg:top-28">
            <div className="bg-obsidian p-8 text-white">
              <p className="eyebrow">{en ? "What to expect" : "Qué esperar"}</p>
              <ul className="mt-6 space-y-3">
                {points.map((p) => (
                  <li key={p} className="flex gap-3 text-white/80">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-copper" aria-hidden /> {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-obsidian/10 bg-white p-8">
              <p className="eyebrow">{en ? "Prefer to talk?" : "¿Prefiere hablar?"}</p>
              <a href={`tel:${site.phone.tel}`} className="mt-4 flex items-center gap-3 font-display text-xl font-semibold hover:text-copper">
                <Phone className="h-5 w-5 text-copper" aria-hidden /> {site.phone.display}
              </a>
              <a href={`mailto:${site.email}`} className="mt-3 flex items-center gap-3 break-all text-sm text-slate hover:text-copper">
                <Mail className="h-4 w-4 shrink-0 text-copper" aria-hidden /> {site.email}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
