import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, FileText, Layers, Mountain, Phone, Ruler, ShieldCheck, Users } from "lucide-react";
import { getUI, href, t, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { faqs, news, whyChoose } from "@/lib/content";
import { projects, projectCategories } from "@/lib/projects";
import { ButtonLink, CopperRule, SectionHeading } from "./ui";
import Reveal from "./Reveal";
import { MountainLine } from "./Art";

const icons: Record<string, typeof Layers> = { layers: Layers, mountain: Mountain, file: FileText, users: Users, ruler: Ruler, shield: ShieldCheck };

export function PageHero({
  lang,
  label,
  title,
  sub,
  image,
  imageAlt = "",
  children,
}: {
  lang: Lang;
  label: string;
  title: string;
  sub?: string;
  image?: string;
  imageAlt?: string;
  children?: React.ReactNode;
}) {
  void lang;
  return (
    <section className="relative overflow-hidden bg-obsidian pb-20 pt-40 text-white md:pb-28 md:pt-48">
      {image && (
        <>
          <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-obsidian/30" />
        </>
      )}
      <div className="blueprint-dark absolute inset-0" />
      <MountainLine className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full text-copper/20" />
      <div className="container-x relative">
        <p className="eyebrow flex items-center gap-4">
          <span className="h-px w-10 bg-copper" aria-hidden />
          {label}
        </p>
        <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1] md:text-7xl">{title}</h1>
        {sub && <p className="mt-6 max-w-2xl font-serif text-2xl italic text-stone">{sub}</p>}
        {children}
      </div>
    </section>
  );
}

export function FeaturedProjects({ lang }: { lang: Lang }) {
  const ui = getUI(lang);
  const featured = projects.filter((p) => p.featured).slice(0, 6);
  return (
    <section className="bg-ivory py-24 md:py-36" aria-labelledby="featured-title">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <p className="eyebrow flex items-center gap-4">
              <span className="h-px w-10 bg-copper" aria-hidden />
              {ui.featured.label}
            </p>
            <h2 id="featured-title" className="mt-5 text-4xl font-semibold md:text-6xl">
              {ui.featured.title}
            </h2>
          </Reveal>
          <ButtonLink href={href(lang, "/projects")} variant="outline-dark">
            {ui.featured.cta}
          </ButtonLink>
        </div>
        <ul className="mt-14 grid auto-rows-[16rem] gap-4 md:grid-cols-4 md:auto-rows-[18rem]">
          {featured.map((p, i) => (
            <Reveal key={p.slug} as="li" delay={i * 0.08} className={i === 0 ? "md:col-span-2 md:row-span-2" : i >= 3 ? "md:col-span-2" : ""}>
              <Link href={href(lang, `/projects/${p.slug}`)} className="group relative block h-full overflow-hidden bg-slate">
                <Image
                  src={p.images[0].src}
                  alt={t(p.images[0].alt, lang)}
                  fill
                  sizes={i === 0 ? "(min-width:768px) 50vw, 100vw" : "(min-width:768px) 25vw, 100vw"}
                  className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                  <div>
                    <p className="eyebrow !text-[10px]">{t(projectCategories.find((c) => c.id === p.categories[0])!.label, lang)}</p>
                    <h3 className="mt-1 font-display text-lg font-semibold">{t(p.title, lang)}</h3>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-copper-light" aria-hidden />
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function WhyChoose({ lang }: { lang: Lang }) {
  const ui = getUI(lang);
  return (
    <section className="blueprint relative bg-ivory py-24 md:py-36" aria-labelledby="why-title">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow flex items-center gap-4">
            <span className="h-px w-10 bg-copper" aria-hidden />
            {ui.why.label}
          </p>
          <h2 id="why-title" className="mt-5 text-4xl font-semibold md:text-6xl">
            {ui.why.title}
          </h2>
        </Reveal>
        <ul className="mt-16 grid border-l border-t border-obsidian/10 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((w, i) => {
            const Icon = icons[w.icon] ?? BadgeCheck;
            return (
              <Reveal as="li" key={w.title.en} delay={i * 0.06} className="border-b border-r border-obsidian/10 bg-ivory/80 p-8 md:p-10">
                <Icon className="h-7 w-7 text-copper" strokeWidth={1.4} aria-hidden />
                <h3 className="mt-6 font-display text-xl font-semibold">{t(w.title, lang)}</h3>
                <p className="mt-3 leading-relaxed text-slate">{t(w.text, lang)}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Credentials({ lang, id }: { lang: Lang; id?: string }) {
  const ui = getUI(lang);
  return (
    <section id={id} className="relative overflow-hidden bg-slate py-24 text-white md:py-32" aria-labelledby="creds-title">
      <div className="blueprint-dark absolute inset-0" />
      <div className="container-x relative grid gap-14 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <SectionHeading label={ui.creds.label} title={ui.creds.title} dark>
            <p>{ui.creds.body}</p>
          </SectionHeading>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href={site.licenseVerifyUrl} external>
              {ui.creds.verify}
            </ButtonLink>
          </div>
          <p className="mt-6 max-w-lg text-sm text-white/50">{ui.creds.note}</p>
        </Reveal>
        <Reveal delay={0.15}>
          <dl className="grid grid-cols-2 border border-copper/30">
            {site.licenses.map((l) => (
              <div key={l.number} className="border-b border-r border-copper/20 p-6 md:p-8 [&:nth-child(2n)]:border-r-0">
                <dt className="eyebrow">
                  {ui.creds.license} {l.classification}
                </dt>
                <dd className="mt-3 font-mono text-2xl text-white md:text-3xl">{l.number}</dd>
              </div>
            ))}
            <div className="col-span-2 flex items-center justify-between gap-4 p-6 md:p-8">
              <dt className="eyebrow">{ui.creds.bid}</dt>
              <dd className="font-display text-2xl font-semibold text-copper-light">{t(site.bidLimit, lang)}</dd>
            </div>
          </dl>
          <p className="mt-4 flex items-center gap-2 text-sm text-white/70">
            <ShieldCheck className="h-4 w-4 text-copper" aria-hidden /> {ui.trust.licensed}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function NewsCard({ lang, large = false }: { lang: Lang; large?: boolean }) {
  const ui = getUI(lang);
  const n = news[0];
  const fmt = (d: string) =>
    new Date(`${d}T12:00:00`).toLocaleDateString(lang === "en" ? "en-US" : "es-US", { year: "numeric", month: "long", day: "numeric" });
  return (
    <article className={`grid overflow-hidden bg-white shadow-[0_30px_80px_-40px_rgba(17,19,21,0.35)] ${large ? "lg:grid-cols-[1fr_1.2fr]" : "md:grid-cols-[0.9fr_1.1fr]"}`}>
      <div className="blueprint-dark relative flex min-h-72 flex-col justify-between overflow-hidden bg-obsidian p-8 text-white">
        {n.image && (
          <>
            <Image src={n.image} alt={t(n.imageAlt, lang)} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            <span className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-obsidian/50" />
            <span className="absolute bottom-3 right-4 text-[10px] uppercase tracking-[0.15em] text-white/60">
              {lang === "en" ? "Image" : "Imagen"}: {n.imageCredit}
            </span>
          </>
        )}
        <p className="eyebrow relative">{ui.news.label}</p>
        <div className="relative">
          <p className="font-display text-4xl font-bold tracking-tight md:text-5xl">News 4</p>
          <p className="font-display text-xl text-white/60">&amp; Fox 11</p>
        </div>
        {!n.image && <MountainLine className="absolute inset-x-0 bottom-0 h-16 w-full text-copper/25" />}
      </div>
      <div className="p-8 md:p-12">
        <p className="text-xs uppercase tracking-[0.18em] text-slate/70">
          {n.publisher} · {ui.news.published} <time dateTime={n.published}>{fmt(n.published)}</time> · {ui.news.updated}{" "}
          <time dateTime={n.updated}>{fmt(n.updated)}</time>
        </p>
        <h3 className="mt-4 font-display text-2xl font-semibold leading-snug md:text-3xl">
          {n.headline}
          {lang === "es" && <span className="mt-2 block text-base font-normal italic text-slate">({n.headlineEs})</span>}
        </h3>
        <CopperRule className="my-6 w-24" />
        <p className="leading-relaxed text-slate">{t(n.summary, lang)}</p>
        <a
          href={n.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-8 inline-flex items-center gap-3 bg-obsidian px-6 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-copper"
        >
          {ui.news.read} <ArrowUpRight className="h-4 w-4" aria-hidden />
          <span className="sr-only">{ui.news.opens}</span>
        </a>
      </div>
    </article>
  );
}

export function FAQ({ lang, limit }: { lang: Lang; limit?: number }) {
  const ui = getUI(lang);
  const list = limit ? faqs.slice(0, limit) : faqs;
  return (
    <section id="faq" className="bg-ivory py-24 md:py-32" aria-labelledby="faq-title">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <p className="eyebrow flex items-center gap-4">
            <span className="h-px w-10 bg-copper" aria-hidden />
            {ui.faq.label}
          </p>
          <h2 id="faq-title" className="mt-5 text-4xl font-semibold md:text-5xl">
            {ui.faq.title}
          </h2>
          <a href={`tel:${site.phone.tel}`} className="mt-8 inline-flex items-center gap-2 text-copper hover:text-obsidian">
            <Phone className="h-4 w-4" aria-hidden /> {site.phone.display}
          </a>
        </Reveal>
        <div className="divide-y divide-obsidian/10 border-y border-obsidian/10">
          {list.map((f) => (
            <details key={f.q.en} className="group py-2">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {t(f.q, lang)}
                <span className="relative h-4 w-4 shrink-0" aria-hidden>
                  <span className="absolute inset-x-0 top-1/2 h-px bg-copper" />
                  <span className="absolute inset-y-0 left-1/2 w-px bg-copper transition-transform duration-300 group-open:scale-y-0" />
                </span>
              </summary>
              <p className="pb-5 pr-10 leading-relaxed text-slate">{t(f.a, lang)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTABand({ lang, image = "/images/projects/kitchen-herringbone-06.webp" }: { lang: Lang; image?: string }) {
  const ui = getUI(lang);
  return (
    <section className="relative overflow-hidden bg-obsidian py-28 text-white md:py-40" aria-labelledby="cta-title">
      <Image src={image} alt="" fill sizes="100vw" className="object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/70 to-obsidian/40" />
      <div className="blueprint-dark absolute inset-0" />
      <div className="container-x relative text-center">
        <Reveal>
          <p className="eyebrow">{ui.cta.label}</p>
          <h2 id="cta-title" className="mx-auto mt-6 max-w-4xl text-5xl font-semibold leading-[1] md:text-7xl">
            {ui.cta.title}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-white/70">{ui.cta.body}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <ButtonLink href={href(lang, "/request-estimate")}>{ui.cta.button}</ButtonLink>
            <a href={`tel:${site.phone.tel}`} className="inline-flex items-center gap-3 border border-white/30 px-7 py-4 text-sm font-semibold hover:border-copper">
              <Phone className="h-4 w-4 text-copper" aria-hidden /> {site.phone.display}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function SubmitTeaser({ lang }: { lang: Lang }) {
  const ui = getUI(lang);
  return (
    <section className="bg-stone/40 py-20" aria-labelledby="submit-title">
      <div className="container-x grid items-center gap-10 md:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <p className="eyebrow">{ui.submit.label}</p>
          <h2 id="submit-title" className="mt-4 text-3xl font-semibold md:text-5xl">
            {ui.submit.title}
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-slate">{ui.submit.body}</p>
        </Reveal>
        <div className="md:text-right">
          <ButtonLink href={href(lang, "/submit-project")} variant="outline-dark">
            {ui.submit.cta}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function ProcessTimeline({ steps, lang, proposed, title }: { steps: { en: string; es: string }[]; lang: Lang; proposed?: boolean; title?: string }) {
  const ui = getUI(lang);
  return (
    <div>
      {title && <h2 className="text-3xl font-semibold md:text-5xl">{title}</h2>}
      <ol className="relative mt-12 grid gap-0 md:grid-cols-[repeat(auto-fit,minmax(0,1fr))]">
        {steps.map((s, i) => (
          <Reveal as="li" key={s.en} delay={i * 0.07} className="relative border-l border-copper/40 pb-10 pl-8 md:border-l-0 md:border-t md:pb-0 md:pl-0 md:pr-6 md:pt-8">
            <span className="absolute -left-[5px] top-0 h-2.5 w-2.5 rotate-45 bg-copper md:-top-[5px] md:left-0" aria-hidden />
            <span className="font-mono text-xs tracking-widest text-copper">{String(i + 1).padStart(2, "0")}</span>
            <p className="mt-2 font-display text-lg font-semibold leading-snug">{t(s, lang)}</p>
          </Reveal>
        ))}
      </ol>
      {proposed && <p className="mt-10 text-sm italic text-slate/70">{ui.common.proposed}</p>}
    </div>
  );
}
