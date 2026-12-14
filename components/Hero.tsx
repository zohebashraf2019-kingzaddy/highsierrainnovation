"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { getUI, href, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { ButtonLink } from "./ui";
import Counter from "./Counter";

export default function Hero({ lang }: { lang: Lang }) {
  const ui = getUI(lang);
  const reduce = useReducedMotion();
  const [videoOk, setVideoOk] = useState(false);

  useEffect(() => {
    // Only load the video when one has been supplied and motion is allowed.
    setVideoOk(site.heroVideo.enabled && !reduce);
  }, [reduce]);

  const fade = (d: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1.1, delay: d, ease: [0.22, 1, 0.36, 1] as const } };

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-obsidian text-white" aria-label="Introduction">
      <div className="absolute inset-0">
        <Image
          src={site.heroVideo.poster}
          alt=""
          fill
          priority
          sizes="100vw"
          quality={75}
          className={`object-cover ${reduce ? "" : "animate-kenburns"}`}
        />
        {videoOk && (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={site.heroVideo.poster}
            aria-hidden
            onError={() => setVideoOk(false)}
          >
            <source src={site.heroVideo.src} type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/95 via-obsidian/70 to-obsidian/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/40" />
        <div className="blueprint-dark absolute inset-0 opacity-60" />
      </div>

      <div className="container-x relative flex flex-1 flex-col justify-center pb-16 pt-32">
        <motion.p {...fade(0.1)} className="eyebrow flex items-center gap-4">
          <span className="h-px w-12 bg-copper" aria-hidden />
          {ui.hero.eyebrow}
        </motion.p>
        <motion.h1 {...fade(0.25)} className="mt-6 max-w-5xl text-[clamp(3rem,9vw,8.5rem)] font-semibold leading-[0.92] tracking-[-0.03em]">
          {ui.hero.title1}
          <br />
          <span className="text-copper-light">{ui.hero.title2}</span>
        </motion.h1>
        <motion.p {...fade(0.45)} className="mt-8 font-serif text-2xl italic text-stone md:text-3xl">
          {ui.hero.sub}
        </motion.p>
        <motion.p {...fade(0.55)} className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
          {ui.hero.body}
        </motion.p>
        <motion.div {...fade(0.7)} className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href={href(lang, "/request-estimate")}>{ui.hero.cta1}</ButtonLink>
          <ButtonLink href={href(lang, "/projects")} variant="outline">
            {ui.hero.cta2}
          </ButtonLink>
        </motion.div>
      </div>

      <div className="relative border-t border-white/10 bg-obsidian/70 backdrop-blur-sm">
        <dl className="container-x grid grid-cols-2 md:grid-cols-4">
          <Stat value={<Counter to={site.stats.years} suffix="+" />} label={ui.trust.years} />
          <Stat value={<Counter to={site.stats.projects} suffix="+" />} label={ui.trust.projects} />
          <Stat value={ui.trust.licensedShort} label={ui.trust.licensed} />
          <Stat value={ui.trust.bidShort} label={ui.trust.bid} />
        </dl>
      </div>

      <div className="pointer-events-none absolute bottom-32 right-8 hidden flex-col items-center gap-3 md:flex" aria-hidden>
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/50 [writing-mode:vertical-rl]">{ui.hero.scroll}</span>
        <span className="relative h-16 w-px overflow-hidden bg-white/15">
          <span className="animate-scrollcue absolute inset-x-0 top-0 h-1/2 bg-copper" />
        </span>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: React.ReactNode; label: string }) {
  return (
    <div className="border-white/10 px-2 py-6 odd:border-r md:border-r md:px-6 md:last:border-r-0">
      <dt className="sr-only">{label}</dt>
      <dd>
        <span className="block font-display text-3xl font-semibold text-white md:text-4xl">{value}</span>
        <span className="mt-1 block text-[11px] uppercase tracking-[0.18em] text-white/55">{label}</span>
      </dd>
    </div>
  );
}
