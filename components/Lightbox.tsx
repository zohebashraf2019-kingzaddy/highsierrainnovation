"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";

export type LightboxImage = { src: string; alt: string; w: number; h: number };

export default function Lightbox({
  images,
  index,
  onClose,
  onIndex,
  labels,
}: {
  images: LightboxImage[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
  labels: { close: string; prev: string; next: string; of: string };
}) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const open = index !== null;
  const go = useCallback(
    (d: number) => {
      if (index === null) return;
      onIndex((index + d + images.length) % images.length);
    },
    [index, images.length, onIndex],
  );

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lastFocus.current?.focus();
    };
  }, [open, go, onClose]);

  const img = index !== null ? images[index] : null;

  return (
    <AnimatePresence>
      {img && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={img.alt}
          className="fixed inset-0 z-[80] flex flex-col bg-obsidian/97"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
        >
          <div className="flex items-center justify-between px-5 py-4 text-white/70">
            <span className="font-mono text-xs tracking-widest">
              {String(index! + 1).padStart(2, "0")} {labels.of} {String(images.length).padStart(2, "0")}
            </span>
            <button ref={closeRef} type="button" onClick={onClose} aria-label={labels.close} className="p-2 hover:text-white">
              <X className="h-7 w-7" aria-hidden />
            </button>
          </div>
          <div className="relative flex-1">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={img.src}
                className="absolute inset-0 touch-pan-y"
                initial={reduce ? false : { opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: -40 }}
                transition={{ duration: 0.35 }}
                drag={images.length > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.4}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(1);
                  else if (info.offset.x > 60) go(-1);
                }}
              >
                <Image src={img.src} alt={img.alt} fill sizes="100vw" quality={85} className="pointer-events-none select-none object-contain p-2 md:p-8" />
              </motion.div>
            </AnimatePresence>
            {images.length > 1 && (
              <>
                <button type="button" onClick={() => go(-1)} aria-label={labels.prev} className="absolute left-2 top-1/2 -translate-y-1/2 bg-obsidian/60 p-3 text-white hover:bg-copper md:left-6">
                  <ChevronLeft className="h-6 w-6" aria-hidden />
                </button>
                <button type="button" onClick={() => go(1)} aria-label={labels.next} className="absolute right-2 top-1/2 -translate-y-1/2 bg-obsidian/60 p-3 text-white hover:bg-copper md:right-6">
                  <ChevronRight className="h-6 w-6" aria-hidden />
                </button>
              </>
            )}
          </div>
          <p className="px-5 py-4 text-center text-sm text-white/65">{img.alt}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
