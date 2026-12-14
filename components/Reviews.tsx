"use client";

import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useState } from "react";
import { getUI, t, type Lang } from "@/lib/i18n";
import { testimonials } from "@/lib/content";
import { site } from "@/lib/site";
import { ButtonLink } from "./ui";

/** Shows genuine testimonials only. With none supplied, it presents the Google review actions. */
export default function Reviews({ lang }: { lang: Lang }) {
  const ui = getUI(lang);
  const [i, setI] = useState(0);
  const has = testimonials.length > 0;
  const r = has ? testimonials[i] : null;

  return (
    <section className="relative overflow-hidden bg-obsidian py-24 text-white md:py-32" aria-labelledby="reviews-title" aria-roledescription={has ? "carousel" : undefined}>
      <div className="blueprint-dark absolute inset-0" />
      <div className="container-x relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <p className="eyebrow flex items-center gap-4">
            <span className="h-px w-10 bg-copper" aria-hidden />
            {ui.reviews.label}
          </p>
          <h2 id="reviews-title" className="mt-5 text-4xl font-semibold leading-[1.05] md:text-6xl">
            {ui.reviews.title}
          </h2>
          <p className="mt-6 max-w-lg text-white/65">{ui.reviews.body}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href={site.google.reviewUrl} external>
              {ui.reviews.leave}
            </ButtonLink>
            <ButtonLink href={site.google.reviewsUrl} external variant="outline">
              {ui.reviews.read}
            </ButtonLink>
          </div>
        </div>

        {r ? (
          <figure className="border border-copper/30 p-8 md:p-12" aria-live="polite">
            {r.rating && (
              <div className="flex gap-1 text-copper" aria-label={`${r.rating} / 5`}>
                {Array.from({ length: r.rating }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-current" aria-hidden />
                ))}
              </div>
            )}
            <blockquote className="mt-6 font-serif text-2xl italic leading-relaxed text-stone md:text-3xl">“{t(r.text, lang)}”</blockquote>
            <figcaption className="mt-8 text-sm text-white/70">
              <span className="font-semibold text-white">{r.name}</span>
              {r.date && <> · {r.date}</>} · {ui.reviews.source}: {r.source}
            </figcaption>
            {testimonials.length > 1 && (
              <div className="mt-8 flex gap-2">
                <button type="button" onClick={() => setI((i - 1 + testimonials.length) % testimonials.length)} aria-label={ui.reviews.prev} className="border border-white/20 p-3 hover:border-copper">
                  <ChevronLeft className="h-5 w-5" aria-hidden />
                </button>
                <button type="button" onClick={() => setI((i + 1) % testimonials.length)} aria-label={ui.reviews.next} className="border border-white/20 p-3 hover:border-copper">
                  <ChevronRight className="h-5 w-5" aria-hidden />
                </button>
              </div>
            )}
          </figure>
        ) : (
          <div className="relative border border-copper/30 p-10 md:p-14">
            <span className="absolute -top-8 left-8 font-serif text-[8rem] leading-none text-copper/40" aria-hidden>
              “
            </span>
            <p className="font-serif text-2xl italic leading-relaxed text-stone md:text-3xl">
              {lang === "en"
                ? "Every project is a relationship — built on clear communication, honest estimates and work we're proud to put our name on."
                : "Cada proyecto es una relación, construida sobre comunicación clara, presupuestos honestos y un trabajo que nos enorgullece firmar."}
            </p>
            <p className="mt-8 text-xs uppercase tracking-[0.2em] text-white/50">{site.name}</p>
          </div>
        )}
      </div>
    </section>
  );
}
