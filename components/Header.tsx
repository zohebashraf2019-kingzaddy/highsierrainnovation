"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { getUI, href, stripLocale, t, type Lang } from "@/lib/i18n";
import { megaMenu } from "@/lib/services";
import { site } from "@/lib/site";

export default function Header({ lang }: { lang: Lang }) {
  const ui = getUI(lang);
  const pathname = usePathname() || "/";
  const basePath = stripLocale(pathname);
  const altLang: Lang = lang === "en" ? "es" : "en";
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const reduce = useReducedMotion();
  const megaRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMega(false);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMega(false);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  const nav = [
    { label: ui.nav.home, path: "/" },
    { label: ui.nav.services, path: "/services", mega: true },
    { label: ui.nav.projects, path: "/projects" },
    { label: ui.nav.about, path: "/about" },
    { label: ui.nav.news, path: "/news" },
    { label: ui.nav.contact, path: "/contact" },
  ];

  const isActive = (p: string) => (p === "/" ? basePath === "/" : basePath === p || basePath.startsWith(`${p}/`));
  const solid = scrolled || mega;

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMega(true);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMega(false), 160);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        solid ? "bg-obsidian/95 shadow-[0_1px_0_rgba(183,138,82,0.25)] backdrop-blur-md" : "bg-gradient-to-b from-black/50 to-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-copper focus:px-4 focus:py-2 focus:text-white"
      >
        {ui.skip}
      </a>
      <div className="container-x flex h-20 items-center justify-between gap-6">
        <Link href={href(lang, "/")} className="relative block h-12 w-[92px] shrink-0 md:h-14 md:w-[108px]" aria-label={`${site.name} — ${ui.nav.home}`}>
          <Image src={site.logo} alt={site.name} fill sizes="110px" className="object-contain" priority />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) =>
              item.mega ? (
                <li key={item.path} className="relative" onMouseEnter={openMega} onMouseLeave={scheduleClose}>
                  <div className="flex items-center">
                    <Link
                      href={href(lang, item.path)}
                      className={`px-3 py-2 text-[13px] font-medium tracking-wide transition-colors ${isActive(item.path) ? "text-copper-light" : "text-white/85 hover:text-white"}`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={mega}
                      aria-controls="mega-menu"
                      aria-label={`${item.label} menu`}
                      onClick={() => setMega((v) => !v)}
                      className="-ml-2 p-1 text-white/70 hover:text-white"
                    >
                      <ChevronDown className={`h-4 w-4 transition-transform ${mega ? "rotate-180" : ""}`} aria-hidden />
                    </button>
                  </div>
                </li>
              ) : (
                <li key={item.path}>
                  <Link
                    href={href(lang, item.path)}
                    aria-current={isActive(item.path) ? "page" : undefined}
                    className={`px-3 py-2 text-[13px] font-medium tracking-wide transition-colors ${isActive(item.path) ? "text-copper-light" : "text-white/85 hover:text-white"}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <Link
            href={href(altLang, basePath)}
            hrefLang={altLang}
            aria-label={ui.nav.languageLabel}
            className="text-[12px] font-semibold uppercase tracking-[0.2em] text-white/70 hover:text-copper-light"
          >
            {altLang.toUpperCase()}
          </Link>
          <a href={`tel:${site.phone.tel}`} className="flex items-center gap-2 text-[13px] font-medium text-white/85 hover:text-white">
            <Phone className="h-4 w-4 text-copper" aria-hidden />
            {site.phone.display}
          </a>
          <Link
            href={href(lang, "/request-estimate")}
            className="bg-copper px-5 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-copper-light"
          >
            {ui.nav.estimate}
          </Link>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <a href={`tel:${site.phone.tel}`} aria-label={`${ui.common.call} ${site.phone.display}`} className="p-2 text-white">
            <Phone className="h-5 w-5" aria-hidden />
          </a>
          <button type="button" onClick={() => setMobile(true)} aria-label={ui.nav.menu} aria-expanded={mobile} aria-controls="mobile-menu" className="p-2 text-white">
            <Menu className="h-6 w-6" aria-hidden />
          </button>
        </div>
      </div>

      {/* Mega menu */}
      <AnimatePresence>
        {mega && (
          <motion.div
            id="mega-menu"
            ref={megaRef}
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            onMouseEnter={openMega}
            onMouseLeave={scheduleClose}
            className="absolute inset-x-0 top-20 hidden border-t border-copper/20 bg-obsidian/98 lg:block"
          >
            <div className="container-x blueprint-dark grid grid-cols-[repeat(4,1fr)_1.2fr] gap-10 py-10">
              {megaMenu.map((g) => (
                <div key={g.group}>
                  <p className="eyebrow mb-4">{ui.megaGroups[g.group]}</p>
                  <ul className="space-y-2.5">
                    {g.items.map((it) => (
                      <li key={it.path + it.label.en}>
                        <Link href={href(lang, it.path)} onClick={() => setMega(false)} className="text-sm text-white/75 transition-colors hover:text-white">
                          {t(it.label, lang)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <Link
                href={href(lang, "/request-estimate")}
                onClick={() => setMega(false)}
                className="group relative flex min-h-48 flex-col justify-end overflow-hidden p-6"
              >
                <Image src="/images/projects/kitchen-herringbone-04.webp" alt="" fill sizes="320px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />
                <span className="relative eyebrow">{ui.cta.label}</span>
                <span className="relative mt-2 flex items-center gap-2 font-display text-lg font-semibold text-white">
                  {ui.nav.estimate} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </div>
            <div className="container-x border-t border-white/10 py-4">
              <Link href={href(lang, "/services")} onClick={() => setMega(false)} className="text-xs font-semibold uppercase tracking-[0.2em] text-copper hover:text-copper-light">
                {ui.nav.allServices} →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={ui.nav.menu}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-[70] overflow-y-auto bg-obsidian blueprint-dark lg:hidden"
          >
            <div className="container-x flex h-20 items-center justify-between">
              <span className="relative block h-12 w-[92px]">
                <Image src={site.logo} alt={site.name} fill sizes="92px" className="object-contain" />
              </span>
              <button type="button" onClick={() => setMobile(false)} aria-label={ui.nav.close} className="p-2 text-white" autoFocus>
                <X className="h-7 w-7" aria-hidden />
              </button>
            </div>
            <nav aria-label="Mobile" className="container-x pb-10 pt-4">
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {nav.map((item) => (
                  <li key={item.path}>
                    {item.mega ? (
                      <>
                        <div className="flex items-center justify-between">
                          <Link href={href(lang, item.path)} className="block py-4 font-display text-2xl font-semibold text-white">
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            onClick={() => setMobileServices((v) => !v)}
                            aria-expanded={mobileServices}
                            aria-label={`${item.label} submenu`}
                            className="p-3 text-copper"
                          >
                            <ChevronDown className={`h-6 w-6 transition-transform ${mobileServices ? "rotate-180" : ""}`} aria-hidden />
                          </button>
                        </div>
                        {mobileServices && (
                          <div className="grid gap-6 pb-6 sm:grid-cols-2">
                            {megaMenu.map((g) => (
                              <div key={g.group}>
                                <p className="eyebrow mb-2">{ui.megaGroups[g.group]}</p>
                                <ul className="space-y-2">
                                  {g.items.map((it) => (
                                    <li key={it.path + it.label.en}>
                                      <Link href={href(lang, it.path)} className="text-white/75 hover:text-white">
                                        {t(it.label, lang)}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        href={href(lang, item.path)}
                        aria-current={isActive(item.path) ? "page" : undefined}
                        className={`block py-4 font-display text-2xl font-semibold ${isActive(item.path) ? "text-copper-light" : "text-white"}`}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-8 space-y-4">
                <Link href={href(lang, "/request-estimate")} className="block bg-copper px-6 py-4 text-center text-xs font-bold uppercase tracking-[0.2em] text-white">
                  {ui.nav.estimate}
                </Link>
                <a href={`tel:${site.phone.tel}`} className="flex items-center justify-center gap-2 border border-white/20 px-6 py-4 text-white">
                  <Phone className="h-4 w-4 text-copper" aria-hidden /> {site.phone.display}
                </a>
                <Link href={href(altLang, basePath)} hrefLang={altLang} className="block py-2 text-center text-sm uppercase tracking-[0.2em] text-white/70">
                  {ui.nav.language}
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
