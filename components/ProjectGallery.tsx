"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { getUI, href, t, type Lang } from "@/lib/i18n";
import { projectCategories, projects, type ProjectCategory } from "@/lib/projects";

export default function ProjectGallery({ lang }: { lang: Lang }) {
  const ui = getUI(lang);
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");
  const list = filter === "all" ? projects : projects.filter((p) => p.categories.includes(filter));
  const counts = (id: "all" | ProjectCategory) => (id === "all" ? projects.length : projects.filter((p) => p.categories.includes(id)).length);

  return (
    <div>
      <div role="group" aria-label={ui.projects.filter} className="flex flex-wrap gap-2">
        {projectCategories.map((c) => {
          const n = counts(c.id);
          const on = filter === c.id;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(c.id)}
              className={`border px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                on ? "border-copper bg-copper text-white" : "border-obsidian/15 text-slate hover:border-copper hover:text-copper"
              }`}
            >
              {t(c.label, lang)} <span className="ml-1 opacity-60">{n}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {list.length} {lang === "en" ? "projects shown" : "proyectos mostrados"}
      </p>

      {list.length === 0 ? (
        <p className="mt-16 text-center text-slate">{ui.projects.empty}</p>
      ) : (
        <motion.ul layout={!reduce} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.li
                key={p.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4 }}
                className={i === 0 && filter === "all" ? "sm:col-span-2 sm:row-span-2" : ""}
              >
                <Link href={href(lang, `/projects/${p.slug}`)} className="group relative block h-full min-h-[20rem] overflow-hidden bg-slate">
                  <Image
                    src={p.images[0].src}
                    alt={t(p.images[0].alt, lang)}
                    fill
                    sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="eyebrow !text-[10px]">
                      {p.categories
                        .slice(0, 2)
                        .map((c) => t(projectCategories.find((x) => x.id === c)!.label, lang))
                        .join(" · ")}
                    </p>
                    <h3 className="mt-2 flex items-start justify-between gap-3 font-display text-xl font-semibold">
                      {t(p.title, lang)}
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-copper-light transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </h3>
                    <p className="mt-1 text-xs text-white/60">
                      {p.images.length} {ui.projects.photos}
                    </p>
                  </div>
                </Link>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
}
