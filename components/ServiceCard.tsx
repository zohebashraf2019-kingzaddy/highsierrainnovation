import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getUI, href, t, type Lang } from "@/lib/i18n";
import type { Service } from "@/lib/services";
import { LineArt } from "./Art";

export default function ServiceCard({ s, lang, tall = false }: { s: Service; lang: Lang; tall?: boolean }) {
  const ui = getUI(lang);
  return (
    <Link
      href={href(lang, `/services/${s.slug}`)}
      className={`group relative flex flex-col justify-end overflow-hidden bg-slate text-white ${tall ? "min-h-[30rem]" : "min-h-[24rem]"}`}
    >
      {s.image ? (
        <Image
          src={s.image}
          alt={s.imageAlt ? t(s.imageAlt, lang) : ""}
          fill
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
      ) : (
        <div className="blueprint-dark absolute inset-0 flex items-center justify-center bg-slate">
          <LineArt kind={s.illustration ?? "frame"} className="mb-24 w-3/4 text-copper transition-transform duration-700 group-hover:scale-105" />
          <span className="sr-only">{ui.services.illustration}</span>
        </div>
      )}
      <span className={`absolute inset-0 bg-gradient-to-t transition-opacity duration-500 group-hover:from-obsidian/95 ${s.image ? "from-obsidian via-obsidian/55 to-obsidian/5" : "from-obsidian via-obsidian/20 to-transparent"}`} />
      <span className="absolute left-6 top-6 font-mono text-xs tracking-widest text-copper-light">{s.number}</span>
      <div className="relative p-6 md:p-8">
        <span className="mb-4 block h-px w-10 bg-copper transition-all duration-500 group-hover:w-20" aria-hidden />
        <h3 className="font-display text-2xl font-semibold">{t(s.title, lang)}</h3>
        <p className="mt-3 text-sm leading-relaxed text-white/70">{t(s.short, lang)}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-copper-light">
          {ui.services.explore}
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
