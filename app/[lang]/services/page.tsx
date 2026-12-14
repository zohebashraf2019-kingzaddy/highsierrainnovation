import type { Metadata } from "next";
import ServiceCard from "@/components/ServiceCard";
import Reveal from "@/components/Reveal";
import { PageHero, CTABand, FAQ } from "@/components/Sections";
import { getUI, href, t, type Lang } from "@/lib/i18n";
import { megaMenu, services } from "@/lib/services";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta({
    lang,
    path: "/services",
    title: lang === "en" ? "Construction, Remodeling, Roofing & Flooring Services" : "Servicios de Construcción, Remodelación, Techos y Pisos",
    description:
      lang === "en"
        ? "Explore High Sierra Innovation's services in Reno and Northern Nevada: general contracting, new construction, remodeling, additions & ADUs, roofing, gutters, siding, windows and flooring."
        : "Conozca los servicios de High Sierra Innovation en Reno y el norte de Nevada: contratista general, construcción nueva, remodelación, ampliaciones y ADU, techos, canaletas, revestimientos, ventanas y pisos.",
  });
}

export default async function ServicesPage({ params }: P) {
  const { lang } = await params;
  const ui = getUI(lang);
  return (
    <>
      <PageHero
        lang={lang}
        label={ui.services.label}
        title={`${ui.services.title1} ${ui.services.title2}`}
        sub={lang === "en" ? "Construction, remodeling, exterior and flooring — under one trusted company." : "Construcción, remodelación, exteriores y pisos, bajo una sola empresa de confianza."}
        image="/images/projects/kitchen-herringbone-01.webp"
      />
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-x">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 3) * 0.06}>
                <ServiceCard s={s} lang={lang} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-white py-20" aria-labelledby="index-title">
        <div className="container-x">
          <h2 id="index-title" className="text-3xl font-semibold md:text-4xl">
            {lang === "en" ? "Service Index" : "Índice de Servicios"}
          </h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {megaMenu.map((g) => (
              <div key={g.group}>
                <p className="eyebrow mb-4">{ui.megaGroups[g.group]}</p>
                <ul className="space-y-2">
                  {g.items.map((it) => (
                    <li key={it.path + it.label.en}>
                      <Link href={href(lang, it.path)} className="text-slate hover:text-copper">
                        {t(it.label, lang)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FAQ lang={lang} />
      <CTABand lang={lang} />
    </>
  );
}
