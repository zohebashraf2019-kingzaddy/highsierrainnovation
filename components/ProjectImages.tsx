"use client";

import Image from "next/image";
import { useState } from "react";
import { Expand } from "lucide-react";
import Lightbox from "./Lightbox";

export default function ProjectImages({
  images,
  labels,
}: {
  images: { src: string; alt: string; w: number; h: number }[];
  labels: { close: string; prev: string; next: string; of: string; open: string };
}) {
  const [idx, setIdx] = useState<number | null>(null);
  return (
    <>
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {images.map((img, i) => (
          <li key={img.src} className="mb-4 break-inside-avoid">
            <button
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`${labels.open}: ${img.alt}`}
              className="group relative block w-full overflow-hidden bg-stone"
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.w}
                height={img.h}
                sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                loading={i < 3 ? "eager" : "lazy"}
                className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <span className="absolute right-3 top-3 bg-obsidian/70 p-2 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="h-4 w-4" aria-hidden />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox images={images} index={idx} onClose={() => setIdx(null)} onIndex={setIdx} labels={labels} />
    </>
  );
}
