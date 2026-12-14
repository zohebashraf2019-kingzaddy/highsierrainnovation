import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, Droplets, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import ServiceCard from "@/components/ServiceCard";
import FlooringGallery from "@/components/FlooringGallery";
import BeforeAfter from "@/components/BeforeAfter";
import { LineArt } from "@/components/Art";
import { ButtonLink, CopperRule, JsonLd } from "@/components/ui";
import { CTABand, ProcessTimeline } from "@/components/Sections";
import { getUI, href, locales, t, type Lang } from "@/lib/i18n";
import { getService, services } from "@/lib/services";
import { projects, type ProjectCategory } from "@/lib/projects";
import { pageMeta, serviceJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

type P = { params: Promise<{ lang: Lang; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((lang) => services.map((s) => ({ lang, slug: s.slug })));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ lang, path: `/services/${slug}`, title: t(s.seo.title, lang), description: t(s.seo.description, lang), image: s.image });
}

const projectMap: Record<string, ProjectCategory[]> = {
  "new-construction": ["new-construction"],
  "general-contracting": ["new-construction", "remodeling"],
  "home-remodeling": ["remodeling"],
  "kitchen-remodeling": ["kitchens"],
  "bathroom-remodeling": ["bathrooms"],
  "home-additions-adu": ["custom-spaces"],
  roofing: ["roofing"],
  gutters: ["roofing", "exterior"],
  siding: ["siding", "exterior"],
  windows: ["exterior"],
  flooring: ["flooring"],
};

export default async function ServicePage({ params }: P) {
  const { lang, slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const ui = getUI(lang);
  const estimateHref = `${href(lang, "/request-estimate")}?type=${s.estimateType}`;
  const related = (s.related ?? []).map(getService).filter(Boolean) as typeof services;
  const cats = projectMap[s.slug] ?? [];
  const relProjects = projects.filter((p) => p.categories.some((c) => cats.includes(c))).slice(0, 3);
  const pairs = projects.flatMap((p) => (p.categories.some((c) => cats.includes(c)) ? p.beforeAfter ?? [] : []));

  return (
    <>
      <JsonLd data={serviceJsonLd(t(s.title, lang), t(s.short, lang), `${site.url}${href(lang, `/services/${s.slug}`)}`)} />

      {/* Split hero */}
      <section className="relative overflow-hidden bg-obsidian text-white">
        <div className="grid min-h-[88svh] lg:grid-cols-2">
          <div className="blueprint-dark relative flex flex-col justify-end px-5 pb-16 pt-36 md:px-10 lg:pb-24 lg:pl-[max(2.5rem,calc((100vw-88rem)/2+2.5rem))]">
            <nav aria-label="Breadcrumb" className="mb-8 text-xs uppercase tracking-[0.18em] text-white/50">
              <Link href={href(lang, "/services")} className="hover:text-copper-light">
                {ui.nav.services}
              </Link>{" "}
              / <span className="text-copper-light">{t(s.title, lang)}</span>
            </nav>
            <p className="font-mono text-sm text-copper">{s.number}</p>
            <h1 className="mt-4 text-5xl font-semibold leading-[0.98] md:text-7xl">{t(s.heroTitle, lang)}</h1>
            <p className="mt-6 max-w-xl font-serif text-2xl italic text-stone">{t(s.heroSub, lang)}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href={estimateHref}>{t(s.cta, lang)}</ButtonLink>
              <a href={`tel:${site.phone.tel}`} className="inline-flex items-center gap-3 border border-white/30 px-7 py-4 text-sm font-semibold hover:border-copper">
                <Phone className="h-4 w-4 text-copper" aria-hidden /> {site.phone.display}
              </a>
            </div>
          </div>
          <div className="relative min-h-[50vh] bg-slate">
            {s.image ? (
              <Image src={s.image} alt={s.imageAlt ? t(s.imageAlt, lang) : ""} fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            ) : (
              <div className="blueprint-dark absolute inset-0 flex items-center justify-center">
                <LineArt kind={s.illustration ?? "frame"} className="w-3/4 max-w-lg text-copper" />
                <span className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.2em] text-white/40">{ui.services.illustration}</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian/60 to-transparent lg:from-obsidian/40" />
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <p className="eyebrow">{t(s.title, lang)}</p>
            <p className="mt-5 font-display text-3xl font-semibold leading-tight md:text-4xl">{t(s.short, lang)}</p>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-slate">
            {s.intro.map((p) => (
              <p key={p.en}>{t(p, lang)}</p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* GC special: one contractor vs many */}
      {s.special === "gc" && (
        <section className="bg-white py-20 md:py-28" aria-labelledby="gc-compare">
          <div className="container-x">
            <h2 id="gc-compare" className="max-w-3xl text-3xl font-semibold md:text-5xl">
              {lang === "en" ? "Why one general contractor simplifies everything." : "Por qué un solo contratista general lo simplifica todo."}
            </h2>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="border border-obsidian/10 p-8">
                <p className="eyebrow !text-slate">{lang === "en" ? "Hiring each trade separately" : "Contratar cada oficio por separado"}</p>
                <ul className="mt-6 space-y-3 text-slate">
                  {(lang === "en"
                    ? ["Several contracts and points of contact", "You relay decisions between trades", "Scheduling gaps between crews", "Unclear responsibility when issues arise"]
                    : ["Varios contratos y contactos", "Usted transmite decisiones entre oficios", "Vacíos de calendario entre cuadrillas", "Responsabilidad poco clara ante problemas"]
                  ).map((x) => (
                    <li key={x} className="flex gap-3">
                      <span className="mt-2.5 h-px w-4 shrink-0 bg-slate/40" aria-hidden />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border border-copper bg-obsidian p-8 text-white">
                <p className="eyebrow">{lang === "en" ? "With High Sierra Innovation" : "Con High Sierra Innovation"}</p>
                <ul className="mt-6 space-y-3">
                  {(lang === "en"
                    ? ["One company and one point of contact", "Decisions coordinated across every trade", "Work sequenced so each stage is ready for the next", "Clear accountability from estimate to walkthrough"]
                    : ["Una empresa y un solo punto de contacto", "Decisiones coordinadas entre todos los oficios", "Trabajo organizado para que cada etapa esté lista", "Responsabilidad clara del presupuesto al recorrido final"]
                  ).map((x) => (
                    <li key={x} className="flex gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-copper" aria-hidden />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Groups */}
      {s.groups && (
        <section className="bg-white py-20 md:py-28">
          <div className="container-x">
            <div className={`grid gap-6 ${s.groups.length > 1 ? "md:grid-cols-2" : ""}`}>
              {s.groups.map((g, i) => (
                <Reveal key={g.id} delay={i * 0.06}>
                  <div id={g.id} className="h-full border-t-2 border-copper bg-ivory p-8 md:p-10">
                    <h2 className="text-2xl font-semibold md:text-3xl">{t(g.title, lang)}</h2>
                    <ul className={`mt-6 grid gap-x-8 gap-y-3 ${g.items.length > 6 ? "sm:grid-cols-2" : ""}`}>
                      {g.items.map((it) => (
                        <li key={it.en} className="flex gap-3 text-slate">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-copper" aria-hidden />
                          {t(it, lang)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Roofing special: drainage explainer */}
      {s.special === "roofing" && (
        <section className="relative overflow-hidden bg-slate py-20 text-white md:py-28">
          <div className="blueprint-dark absolute inset-0" />
          <div className="container-x relative grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Droplets className="h-8 w-8 text-copper" strokeWidth={1.3} aria-hidden />
              <h2 className="mt-6 text-3xl font-semibold md:text-5xl">{lang === "en" ? "Roof and drainage, working together." : "Techo y drenaje, trabajando juntos."}</h2>
              <ol className="mt-8 space-y-5 text-white/75">
                {(lang === "en"
                  ? [
                      ["Roof surface", "Sheds rain and snowmelt away from the structure below."],
                      ["Gutters & downspouts", "Collect runoff and carry it off the roof edge."],
                      ["Ground drainage", "Directs water away from siding, the foundation and landscaping."],
                    ]
                  : [
                      ["Superficie del techo", "Desaloja la lluvia y el deshielo lejos de la estructura."],
                      ["Canaletas y bajantes", "Recogen el agua y la conducen fuera del borde del techo."],
                      ["Drenaje en el suelo", "Aleja el agua de los revestimientos, cimientos y jardines."],
                    ]
                ).map(([h, p], i) => (
                  <li key={h} className="flex gap-5">
                    <span className="font-mono text-copper">0{i + 1}</span>
                    <span>
                      <strong className="block font-display text-white">{h}</strong>
                      {p}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <LineArt kind="gutters" className="mx-auto w-full max-w-lg text-copper" />
          </div>
          <p className="container-x relative mt-12 text-xs text-white/45">
            {lang === "en"
              ? "Material options, manufacturer details and any warranty coverage are discussed during your consultation."
              : "Las opciones de materiales, detalles del fabricante y cualquier cobertura de garantía se revisan durante su consulta."}
          </p>
        </section>
      )}

      {/* Highlights */}
      {s.highlights && (
        <section className="bg-ivory py-20 md:py-28">
          <div className="container-x">
            {s.special === "siding" && (
              <h2 className="mb-12 max-w-3xl text-3xl font-semibold md:text-5xl">
                {lang === "en" ? "Explore your exterior options with our team." : "Explore sus opciones exteriores con nuestro equipo."}
              </h2>
            )}
            <ul className={`grid border-l border-t border-obsidian/10 sm:grid-cols-2 ${s.highlights.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
              {s.highlights.map((h, i) => (
                <Reveal as="li" key={h.title.en} delay={(i % 4) * 0.05} className="border-b border-r border-obsidian/10 p-8">
                  <div id={h.id}>
                    <span className="font-mono text-xs text-copper">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-4 font-display text-xl font-semibold">{t(h.title, lang)}</h3>
                    <p className="mt-3 leading-relaxed text-slate">{t(h.text, lang)}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Flooring special */}
      {s.special === "flooring" && (
        <>
          <section id="lvp" className="bg-obsidian py-20 text-white md:py-28">
            <div className="container-x grid gap-12 lg:grid-cols-2">
              <div>
                <p className="eyebrow">{lang === "en" ? "Flooring Education" : "Guía de Pisos"}</p>
                <h2 className="mt-5 text-3xl font-semibold md:text-5xl">{lang === "en" ? "Understanding Luxury Vinyl (LVP & LVT)" : "Conozca el Vinil de Lujo (LVP y LVT)"}</h2>
                <p className="mt-6 text-lg leading-relaxed text-white/70">
                  {lang === "en"
                    ? "Luxury vinyl flooring can offer the appearance of natural materials like wood and stone while providing practical maintenance and durability benefits. Plank (LVP) and tile (LVT) formats suit a wide range of rooms and styles."
                    : "El vinil de lujo puede ofrecer la apariencia de materiales naturales como madera y piedra, con ventajas prácticas de mantenimiento y durabilidad. Los formatos de tablón (LVP) y loseta (LVT) se adaptan a muchos espacios y estilos."}
                </p>
                <p className="mt-6 border-l-2 border-copper pl-4 text-sm text-white/55">
                  {lang === "en"
                    ? "Product performance and expected lifespan vary by product and depend on manufacturer specifications, installation conditions and maintenance."
                    : "El desempeño y la vida útil varían según el producto y dependen de las especificaciones del fabricante, las condiciones de instalación y el mantenimiento."}
                </p>
              </div>
              <ul className="grid gap-px self-start bg-white/10 sm:grid-cols-2">
                {(lang === "en"
                  ? [
                      "Wood and stone-inspired finishes",
                      "Water-resistant or waterproof product options",
                      "Scratch and stain resistance depending on product",
                      "Affordability",
                      "Easy maintenance",
                      "Comfortable underfoot options",
                      "Wide variety of styles",
                      "Potential installation over suitable existing flooring",
                    ]
                  : [
                      "Acabados inspirados en madera y piedra",
                      "Opciones resistentes al agua o impermeables",
                      "Resistencia a rayones y manchas según el producto",
                      "Precio accesible",
                      "Mantenimiento sencillo",
                      "Opciones cómodas al pisar",
                      "Gran variedad de estilos",
                      "Posible instalación sobre pisos existentes adecuados",
                    ]
                ).map((x) => (
                  <li key={x} className="flex gap-3 bg-obsidian p-5 text-sm text-white/80">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-copper" aria-hidden /> {x}
                  </li>
                ))}
              </ul>
            </div>
          </section>
          <section id="materials" className="bg-ivory py-20 md:py-28">
            <div className="container-x">
              <p className="eyebrow">{lang === "en" ? "Material Gallery" : "Galería de Materiales"}</p>
              <h2 className="mb-12 mt-5 text-3xl font-semibold md:text-5xl">{lang === "en" ? "Explore finish categories." : "Explore categorías de acabado."}</h2>
              <FlooringGallery lang={lang} />
            </div>
          </section>
        </>
      )}

      {/* Process */}
      {s.process && (
        <section id="process" className="bg-white py-20 md:py-28">
          <div className="container-x">
            <p className="eyebrow">{ui.common.process}</p>
            <ProcessTimeline
              steps={s.process.steps}
              lang={lang}
              proposed={s.process.proposed}
              title={
                s.special === "flooring"
                  ? lang === "en"
                    ? "Our flooring installation process"
                    : "Nuestro proceso de instalación de pisos"
                  : lang === "en"
                    ? "Your project, step by step"
                    : "Su proyecto, paso a paso"
              }
            />
          </div>
        </section>
      )}

      {/* Before / after — only genuine pairs */}
      {pairs.length > 0 && (
        <section className="bg-ivory py-20">
          <div className="container-x grid gap-8">
            {pairs.map((b) => (
              <BeforeAfter
                key={b.after}
                before={b.before}
                after={b.after}
                alt={t(b.alt, lang)}
                labels={{ before: lang === "en" ? "Before" : "Antes", after: lang === "en" ? "After" : "Después", slider: lang === "en" ? "Compare before and after" : "Comparar antes y después" }}
              />
            ))}
          </div>
        </section>
      )}

      {/* Related projects */}
      {relProjects.length > 0 && (
        <section className="bg-ivory py-20 md:py-24">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-3xl font-semibold md:text-4xl">{ui.featured.title}</h2>
              <ButtonLink href={href(lang, "/projects")} variant="text">
                {ui.featured.cta}
              </ButtonLink>
            </div>
            <CopperRule className="my-8" />
            <ul className="grid gap-4 md:grid-cols-3">
              {relProjects.map((p) => (
                <li key={p.slug}>
                  <Link href={href(lang, `/projects/${p.slug}`)} className="group relative block aspect-[4/3] overflow-hidden bg-slate">
                    <Image src={p.images[0].src} alt={t(p.images[0].alt, lang)} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute inset-0 bg-gradient-to-t from-obsidian/80 to-transparent" />
                    <span className="absolute bottom-4 left-4 right-4 font-display text-lg font-semibold text-white">{t(p.title, lang)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Related services */}
      {related.length > 0 && (
        <section className="bg-obsidian py-20 md:py-24">
          <div className="container-x">
            <h2 className="mb-10 text-3xl font-semibold text-white md:text-4xl">{lang === "en" ? "Related Services" : "Servicios Relacionados"}</h2>
            <ul className="grid gap-4 md:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <ServiceCard s={r} lang={lang} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CTABand lang={lang} image={s.image} />
    </>
  );
}
