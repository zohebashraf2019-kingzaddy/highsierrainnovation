"use client";

import { useState } from "react";
import type { Lang } from "@/lib/i18n";

const finishes = [
  { id: "oak", en: "Natural Oak", es: "Roble Natural", bg: "repeating-linear-gradient(92deg,#c9a77c 0 3px,#d8b88e 3px 9px,#c29f73 9px 13px,#d4b387 13px 22px)", note: { en: "Light, warm wood tones that brighten open spaces.", es: "Tonos de madera claros y cálidos que iluminan los espacios abiertos." } },
  { id: "walnut", en: "Warm Walnut", es: "Nogal Cálido", bg: "repeating-linear-gradient(91deg,#5a3a24 0 4px,#6b4529 4px 10px,#4f321f 10px 14px,#704a2d 14px 24px)", note: { en: "Rich, deep browns for a classic, refined look.", es: "Marrones profundos para un aspecto clásico y refinado." } },
  { id: "gray", en: "Contemporary Gray", es: "Gris Contemporáneo", bg: "repeating-linear-gradient(90deg,#8a8b88 0 3px,#9b9c98 3px 10px,#7f807d 10px 13px,#a4a5a1 13px 22px)", note: { en: "Cool, modern tones that pair with clean-lined interiors.", es: "Tonos fríos y modernos para interiores de líneas limpias." } },
  { id: "rustic", en: "Rustic Wood", es: "Madera Rústica", bg: "radial-gradient(circle at 30% 40%,#3e2a1a 0 3px,transparent 4px),radial-gradient(circle at 70% 70%,#3e2a1a 0 2px,transparent 3px),repeating-linear-gradient(93deg,#8a6240 0 5px,#9c7149 5px 12px,#7c5737 12px 16px,#a3784f 16px 28px)", note: { en: "Character grain and knots with a lived-in warmth.", es: "Vetas y nudos con carácter y una calidez acogedora." } },
  { id: "stone", en: "Stone Finishes", es: "Acabados de Piedra", bg: "radial-gradient(ellipse at 20% 30%,rgba(255,255,255,.35),transparent 40%),radial-gradient(ellipse at 80% 70%,rgba(120,110,95,.35),transparent 45%),linear-gradient(135deg,#cfc7b8,#b8ae9c)", note: { en: "Natural-stone character for entries, baths and kitchens.", es: "Carácter de piedra natural para entradas, baños y cocinas." } },
  { id: "tile", en: "Tile Finishes", es: "Acabados de Loseta", bg: "linear-gradient(#e9e5dd 0 0) padding-box,repeating-linear-gradient(0deg,#bdb6aa 0 2px,transparent 2px 60px),repeating-linear-gradient(90deg,#bdb6aa 0 2px,#ece8e0 2px 60px)", note: { en: "Durable, versatile surfaces in countless sizes and patterns.", es: "Superficies durables y versátiles en muchos tamaños y patrones." } },
  { id: "carpet", en: "Carpet", es: "Alfombra", bg: "radial-gradient(#8f8477 1px,transparent 1.5px) 0 0/5px 5px,radial-gradient(#7d7366 1px,transparent 1.5px) 2px 2px/5px 5px,#958a7c", note: { en: "Soft, comfortable underfoot for bedrooms and living areas.", es: "Suave y cómoda para recámaras y salas." } },
];

export default function FlooringGallery({ lang }: { lang: Lang }) {
  const [sel, setSel] = useState(finishes[0].id);
  const f = finishes.find((x) => x.id === sel)!;
  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div className="relative aspect-[16/10] overflow-hidden border border-obsidian/10 shadow-inner" style={{ background: f.bg }} role="img" aria-label={`${f[lang]} — ${lang === "en" ? "visual finish category" : "categoría visual de acabado"}`}>
        <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,.18),transparent_45%,rgba(0,0,0,.15))]" />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-obsidian/80 to-transparent p-6 text-white">
          <p className="font-display text-2xl font-semibold">{f[lang]}</p>
          <p className="mt-1 text-sm text-white/80">{f.note[lang]}</p>
        </div>
      </div>
      <div>
        <div role="radiogroup" aria-label={lang === "en" ? "Finish categories" : "Categorías de acabado"} className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
          {finishes.map((x) => (
            <button
              key={x.id}
              type="button"
              role="radio"
              aria-checked={sel === x.id}
              onClick={() => setSel(x.id)}
              className={`group text-left ${sel === x.id ? "ring-2 ring-copper ring-offset-2 ring-offset-ivory" : ""}`}
            >
              <span className="block h-16 border border-obsidian/10" style={{ background: x.bg }} />
              <span className="mt-2 block text-sm font-medium">{x[lang]}</span>
            </button>
          ))}
        </div>
        <p className="mt-6 text-xs leading-relaxed text-slate/70">
          {lang === "en"
            ? "Visual finish categories for inspiration only. Specific products, brands and availability are reviewed during your material consultation."
            : "Categorías visuales de acabado solo como inspiración. Los productos, marcas y disponibilidad específicos se revisan en su asesoría de materiales."}
        </p>
      </div>
    </div>
  );
}
