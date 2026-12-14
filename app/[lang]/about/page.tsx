import Image from "next/image";
import type { Metadata } from "next";
import { Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { CTABand, Credentials, PageHero, WhyChoose } from "@/components/Sections";
import { getUI, href, t, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { values } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import Counter from "@/components/Counter";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta({
    lang,
    path: "/about",
    title: lang === "en" ? "About Us & Leadership" : "Nosotros y Liderazgo",
    description:
      lang === "en"
        ? "Meet High Sierra Innovation — a locally owned, licensed and insured construction company in Reno, NV, led by CEO Steve Lopez and business partner Jorge Zamora."
        : "Conozca High Sierra Innovation, empresa de construcción local con licencia y seguro en Reno, NV, dirigida por Steve Lopez (CEO) y su socio Jorge Zamora.",
  });
}

export default async function AboutPage({ params }: P) {
  const { lang } = await params;
  const ui = getUI(lang);
  const en = lang === "en";
  return (
    <>
      <PageHero
        lang={lang}
        label={en ? "ABOUT US" : "NOSOTROS"}
        title={en ? "Decades of Experience. A Commitment to Craftsmanship." : "Décadas de Experiencia. Un Compromiso con la Calidad."}
        image="/images/projects/kitchen-herringbone-06.webp"
      />

      <section className="bg-ivory py-24 md:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading label={en ? "OUR COMPANY" : "NUESTRA EMPRESA"} title={en ? "Experienced professionals, multiple trades, one company." : "Profesionales con experiencia, múltiples oficios, una empresa."}>
              <p>
                {en
                  ? "High Sierra Innovation brings together experienced construction professionals with expertise across multiple trades. The company focuses on quality workmanship, clear communication and construction solutions tailored to customer needs."
                  : "High Sierra Innovation reúne a profesionales de la construcción con experiencia en múltiples oficios. La empresa se enfoca en un trabajo de calidad, una comunicación clara y soluciones de construcción adaptadas a las necesidades de cada cliente."}
              </p>
              <p className="mt-4">
                {en
                  ? "As a locally owned company serving the Reno-Tahoe region, we understand what it takes to build in Northern Nevada — and we bring construction, remodeling, roofing, siding and flooring together so customers have a single point of contact."
                  : "Como empresa de propiedad local en la región de Reno-Tahoe, entendemos lo que implica construir en el norte de Nevada, y reunimos construcción, remodelación, techos, revestimientos y pisos para que nuestros clientes tengan un solo punto de contacto."}
              </p>
            </SectionHeading>
            <dl className="mt-12 grid grid-cols-2 gap-8 border-t border-obsidian/10 pt-8">
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-slate/70">{ui.trust.years}</dt>
                <dd className="mt-2 font-display text-5xl font-semibold text-copper">
                  <Counter to={site.stats.years} suffix="+" />
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-slate/70">{ui.trust.projects}</dt>
                <dd className="mt-2 font-display text-5xl font-semibold text-copper">
                  <Counter to={site.stats.projects} suffix="+" />
                </dd>
              </div>
            </dl>
          </Reveal>
          <Reveal delay={0.1} className="relative aspect-[4/5] overflow-hidden">
            <Image src="/images/projects/kitchen-herringbone-11.webp" alt={en ? "Island sink with range and stone backsplash" : "Fregadero de isla con estufa y salpicadero de piedra"} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </section>

      <section id="leadership" className="bg-obsidian py-24 text-white md:py-32" aria-labelledby="lead-title">
        <div className="container-x">
          <p className="eyebrow">{en ? "LEADERSHIP" : "LIDERAZGO"}</p>
          <h2 id="lead-title" className="mt-5 text-4xl font-semibold md:text-6xl">
            {en ? "The people behind the work." : "Las personas detrás del trabajo."}
          </h2>
          <ul className="mt-16 grid gap-6 md:grid-cols-2">
            {site.leadership.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 0.1} className="blueprint-dark border border-copper/25 bg-slate/40">
                <div className="grid sm:grid-cols-[180px_1fr]">
                  <div className="relative flex aspect-square items-center justify-center bg-slate sm:aspect-auto">
                    {p.portrait ? (
                      <Image src={p.portrait} alt={p.name} fill sizes="180px" className="object-cover" />
                    ) : (
                      <span className="font-display text-6xl font-semibold text-copper/80" aria-hidden>
                        {p.name
                          .split(" ")
                          .map((x) => x[0])
                          .join("")}
                      </span>
                    )}
                  </div>
                  <div className="p-8">
                    <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
                    <p className="eyebrow mt-2">{t(p.role, lang)}</p>
                    <p className="mt-5 leading-relaxed text-white/70">{t(p.bio, lang)}</p>
                    <a href={`tel:${p.phone.tel}`} className="mt-6 inline-flex items-center gap-2 text-copper-light hover:text-white">
                      <Phone className="h-4 w-4" aria-hidden /> {p.phone.display}
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ivory py-24 md:py-32" aria-labelledby="values-title">
        <div className="container-x">
          <h2 id="values-title" className="text-4xl font-semibold md:text-5xl">
            {en ? "What we stand for." : "Lo que nos define."}
          </h2>
          <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title.en} delay={i * 0.06} className="border-t border-copper pt-6">
                <span className="font-mono text-xs text-copper">0{i + 1}</span>
                <h3 className="mt-3 font-display text-xl font-semibold">{t(v.title, lang)}</h3>
                <p className="mt-3 text-slate">{t(v.text, lang)}</p>
              </Reveal>
            ))}
          </ul>
          <div className="mt-14">
            <ButtonLink href={href(lang, "/services")} variant="outline-dark">
              {en ? "Our Multi-Trade Capabilities" : "Nuestras Capacidades"}
            </ButtonLink>
          </div>
        </div>
      </section>

      <Credentials lang={lang} id="credentials" />
      <WhyChoose lang={lang} />
      <CTABand lang={lang} />
    </>
  );
}
