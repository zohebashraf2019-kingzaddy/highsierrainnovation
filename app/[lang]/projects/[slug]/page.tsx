import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, Info } from "lucide-react";
import ProjectImages from "@/components/ProjectImages";
import BeforeAfter from "@/components/BeforeAfter";
import { CTABand, PageHero } from "@/components/Sections";
import { getUI, href, locales, t, type Lang } from "@/lib/i18n";
import { getProject, projectCategories, projects } from "@/lib/projects";
import { pageMeta } from "@/lib/seo";

type P = { params: Promise<{ lang: Lang; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return pageMeta({ lang, path: `/projects/${slug}`, title: t(p.title, lang), description: t(p.description, lang), image: p.images[0].src });
}

export default async function ProjectPage({ params }: P) {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const ui = getUI(lang);
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const nextP = projects[(idx + 1) % projects.length];

  return (
    <>
      <PageHero
        lang={lang}
        label={p.categories.map((c) => t(projectCategories.find((x) => x.id === c)!.label, lang)).join(" · ")}
        title={t(p.title, lang)}
        image={p.images[0].src}
        imageAlt={t(p.images[0].alt, lang)}
      />
      <section className="bg-ivory py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Link href={href(lang, "/projects")} className="text-xs font-semibold uppercase tracking-[0.18em] text-copper hover:text-obsidian">
              ← {ui.projects.back}
            </Link>
            <p className="mt-8 text-xl leading-relaxed text-slate">{t(p.description, lang)}</p>
            {!p.detailsConfirmed && (
              <p className="mt-6 flex gap-3 text-sm text-slate/70">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-copper" aria-hidden />
                {ui.projects.pending}
              </p>
            )}
          </div>
          <aside className="border-t-2 border-copper bg-white p-8">
            <h2 className="eyebrow">{ui.projects.scope}</h2>
            <ul className="mt-5 space-y-3">
              {p.scope.map((s) => (
                <li key={s.en} className="flex gap-3 text-slate">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-copper" aria-hidden /> {t(s, lang)}
                </li>
              ))}
            </ul>
            {p.location && (
              <p className="mt-6 text-sm">
                <strong>{lang === "en" ? "Location" : "Ubicación"}:</strong> {t(p.location, lang)}
              </p>
            )}
            {p.completed && (
              <p className="mt-2 text-sm">
                <strong>{lang === "en" ? "Completed" : "Terminado"}:</strong> {p.completed}
              </p>
            )}
          </aside>
        </div>
      </section>
      <section className="bg-white py-16 md:py-24" aria-labelledby="gallery-title">
        <div className="container-x">
          <h2 id="gallery-title" className="mb-10 text-3xl font-semibold">
            {ui.projects.gallery} <span className="text-base font-normal text-slate/60">· {p.images.length} {ui.projects.photos}</span>
          </h2>
          <ProjectImages
            images={p.images.map((i) => ({ src: i.src, w: i.w, h: i.h, alt: t(i.alt, lang) }))}
            labels={{ close: ui.projects.close, prev: ui.projects.prev, next: ui.projects.next, of: ui.projects.of, open: ui.projects.openImage }}
          />
          {p.beforeAfter?.map((b) => (
            <div key={b.after} className="mt-12">
              <BeforeAfter
                before={b.before}
                after={b.after}
                alt={t(b.alt, lang)}
                labels={{ before: lang === "en" ? "Before" : "Antes", after: lang === "en" ? "After" : "Después", slider: lang === "en" ? "Compare before and after" : "Comparar antes y después" }}
              />
            </div>
          ))}
          <div className="mt-16 flex justify-end border-t border-obsidian/10 pt-8">
            <Link href={href(lang, `/projects/${nextP.slug}`)} className="group text-right">
              <span className="eyebrow block">{lang === "en" ? "Next project" : "Siguiente proyecto"}</span>
              <span className="mt-2 block font-display text-2xl font-semibold group-hover:text-copper">{t(nextP.title, lang)} →</span>
            </Link>
          </div>
        </div>
      </section>
      <CTABand lang={lang} />
    </>
  );
}
