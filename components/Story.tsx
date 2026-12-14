"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { getUI, t, type Lang } from "@/lib/i18n";
import { storyScenes } from "@/lib/content";
import { LineArt } from "./Art";

export default function Story({ lang }: { lang: Lang }) {
  const ui = getUI(lang);
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  const n = storyScenes.length;
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(n - 1, Math.max(0, Math.floor(v * n)))));
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={ref} className="relative bg-obsidian text-white md:h-[500vh]" aria-labelledby="story-title">
      {/* Accessible / mobile version */}
      <div className="container-x py-24 md:sr-only">
        <p className="eyebrow">{ui.story.label}</p>
        <h2 id="story-title" className="mt-4 text-4xl font-semibold">
          {ui.story.title}
        </h2>
        <ol className="mt-12 space-y-12">
          {storyScenes.map((s, i) => (
            <li key={s.id}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Visual i={i} lang={lang} />
              </div>
              <p className="eyebrow mt-5">{t(s.kicker, lang)}</p>
              <p className="mt-2 font-display text-2xl font-semibold">{t(s.text, lang)}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Desktop cinematic sticky version */}
      <div className="sticky top-0 hidden h-screen overflow-hidden md:block" aria-hidden>
        <div className="absolute inset-0">
          <AnimatePresence mode="sync">
            <motion.div
              key={active}
              className="absolute inset-0"
              initial={reduce ? false : { opacity: 0, clipPath: "inset(0 0 0 100%)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0 0 0%)" }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div className="absolute inset-0" style={reduce ? undefined : { scale }}>
                <Visual i={active} lang={lang} />
              </motion.div>
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/75 to-transparent" />
        </div>

        <div className="container-x relative flex h-full flex-col justify-center">
          <p className="eyebrow">{ui.story.label}</p>
          <div className="relative mt-8 h-64 max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -30 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-mono text-sm tracking-widest text-copper-light">{t(storyScenes[active].kicker, lang)}</p>
                <p className="mt-5 font-display text-5xl font-semibold leading-[1.05] tracking-tight lg:text-7xl">{t(storyScenes[active].text, lang)}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-12 flex max-w-md items-center gap-4">
            <span className="font-mono text-xs text-white/60">0{active + 1}</span>
            <span className="relative h-px flex-1 bg-white/15">
              <motion.span className="absolute inset-y-0 left-0 bg-copper" style={{ width: bar }} />
            </span>
            <span className="font-mono text-xs text-white/60">0{n}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Visual({ i, lang }: { i: number; lang: Lang }) {
  const s = storyScenes[i];
  return s.image ? (
    <Image src={s.image} alt={s.alt ? t(s.alt, lang) : ""} fill sizes="(min-width:768px) 60vw, 100vw" className="object-cover" />
  ) : (
    <div className="blueprint-dark absolute inset-0 flex items-center justify-center bg-slate">
      <LineArt kind={s.art ?? "blueprint"} className="w-2/3 max-w-xl text-copper" />
    </div>
  );
}
