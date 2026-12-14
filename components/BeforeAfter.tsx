"use client";

import Image from "next/image";
import { useState } from "react";

/** Before/after comparison. Use ONLY genuine photographs of the same project. */
export default function BeforeAfter({ before, after, alt, labels }: { before: string; after: string; alt: string; labels: { before: string; after: string; slider: string } }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="relative aspect-[16/10] select-none overflow-hidden bg-slate">
      <Image src={after} alt={`${labels.after}: ${alt}`} fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before} alt={`${labels.before}: ${alt}`} fill sizes="100vw" className="object-cover" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-copper" style={{ left: `${pos}%` }} aria-hidden />
      <span className="absolute left-4 top-4 bg-obsidian/70 px-3 py-1 text-xs uppercase tracking-widest text-white">{labels.before}</span>
      <span className="absolute right-4 top-4 bg-obsidian/70 px-3 py-1 text-xs uppercase tracking-widest text-white">{labels.after}</span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={labels.slider}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
