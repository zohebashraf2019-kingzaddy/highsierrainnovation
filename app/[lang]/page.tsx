import Image from "next/image";
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Reviews from "@/components/Reviews";
import ServiceCard from "@/components/ServiceCard";
import Reveal from "@/components/Reveal";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { MountainLine } from "@/components/Art";
import { CTABand, Credentials, FAQ, FeaturedProjects, NewsCard, SubmitTeaser, WhyChoose } from "@/components/Sections";
import { getUI, href, type Lang } from "@/lib/i18n";
import { services } from "@/lib/services";
import { pageMeta } from "@/lib/seo";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta({
    lang,
    path: "/",
    absoluteTitle: true,
    title: lang === "en" ? "High Sierra Innovation | General Contractor in Reno, NV" : "High Sierra Innovation | Contratista General en Reno, NV",
    description:
      lang === "en"
        ? "High Sierra Innovation provides general contracting, new construction, home remodeling, roofing, siding and flooring services throughout Reno-Tahoe and Northern Nevada. Request a free consultation."
        : "High Sierra Innovation ofrece servicios de contratista general, construcción nueva, remodelación, techos, revestimientos y pisos en Reno-Tahoe y el norte de Nevada. Solicite una consulta gratuita.",
  });
}

export default async function Home({ params }: P) {
  const { lang } = await params;
  const ui = getUI(lang);
  const showcase = services.filter((s) => s.showcase);

  return (
    <>
      <Hero lang={lang} />

      {/* Company introduction */}
      <section className="relative overflow-hidden bg-ivory py-24 md:py-36" aria-labelledby="intro-title">
        <MountainLine className="pointer-events-none absolute inset-x-0 top-10 h-40 w-full text-copper/15" />
        <div className="container-x relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/projects/kitchen-herringbone-12.webp"
                alt={lang === "en" ? "Completed kitchen with lit glass cabinets beneath a wood-lined skylight" : "Cocina terminada con vitrinas iluminadas bajo un tragaluz de madera"}
                fill
                sizes="(min-width:1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 hidden w-56 border-8 border-ivory md:block lg:-right-10">
              <div className="relative aspect-[3/4]">
                <Image
                  src="/images/projects/kitchen-herringbone-10.webp"
                  alt={lang === "en" ? "Herringbone white oak flooring detail" : "Detalle de piso de roble blanco en espiga"}
                  fill
                  sizes="224px"
                  className="object-cover"
                />
              </div>
            </div>
            <span className="absolute -left-3 -top-3 h-24 w-24 border-l border-t border-copper" aria-hidden />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow flex items-center gap-4">
              <span className="h-px w-10 bg-copper" aria-hidden />
              {ui.intro.label}
            </p>
            <h2 id="intro-title" className="mt-5 text-4xl font-semibold leading-[1.05] md:text-6xl">
              {ui.intro.title1}
              <br />
              <span className="font-serif font-medium italic text-copper">{ui.intro.title2}</span>
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-slate">
              <p>{ui.intro.p1}</p>
              <p>{ui.intro.p2}</p>
              <p>{ui.intro.p3}</p>
            </div>
            <ButtonLink href={href(lang, "/about")} variant="outline-dark" className="mt-10">
              {ui.intro.cta}
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="bg-obsidian py-24 text-white md:py-36" aria-labelledby="services-title">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <Reveal>
              <SectionHeading label={ui.services.label} title={ui.services.title1} title2={ui.services.title2} dark />
            </Reveal>
            <ButtonLink href={href(lang, "/services")} variant="outline">
              {ui.nav.allServices}
            </ButtonLink>
          </div>
          <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {showcase.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 4) * 0.07}>
                <ServiceCard s={s} lang={lang} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Story lang={lang} />
      <FeaturedProjects lang={lang} />
      <WhyChoose lang={lang} />
      <Credentials lang={lang} />

      <section className="bg-ivory py-24 md:py-32" aria-labelledby="news-title">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow flex items-center gap-4">
              <span className="h-px w-10 bg-copper" aria-hidden />
              {ui.news.label}
            </p>
            <h2 id="news-title" className="mb-12 mt-5 text-4xl font-semibold md:text-6xl">
              {ui.news.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <NewsCard lang={lang} />
          </Reveal>
        </div>
      </section>

      <Reviews lang={lang} />
      <FAQ lang={lang} limit={6} />
      <SubmitTeaser lang={lang} />
      <CTABand lang={lang} />
    </>
  );
}
