import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { getUI, href, t, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { InstagramIcon, MountainLine } from "./Art";

export default function Footer({ lang }: { lang: Lang }) {
  const ui = getUI(lang);
  const year = new Date().getFullYear();
  const company = [
    { label: ui.nav.about, path: "/about" },
    { label: ui.footer.leadership, path: "/about#leadership" },
    { label: ui.nav.projects, path: "/projects" },
    { label: ui.nav.news, path: "/news" },
    { label: ui.footer.serviceAreas, path: "/service-areas" },
    { label: ui.nav.contact, path: "/contact" },
  ];
  const services = [
    { en: "General Contracting", es: "Contratista General", path: "/services/general-contracting" },
    { en: "New Construction", es: "Construcción Nueva", path: "/services/new-construction" },
    { en: "Remodeling", es: "Remodelación", path: "/services/home-remodeling" },
    { en: "Roofing", es: "Techos", path: "/services/roofing" },
    { en: "Gutters", es: "Canaletas", path: "/services/gutters" },
    { en: "Siding", es: "Revestimientos", path: "/services/siding" },
    { en: "Flooring", es: "Pisos", path: "/services/flooring" },
    { en: "Additions & ADUs", es: "Ampliaciones y ADU", path: "/services/home-additions-adu" },
  ];
  const resources = [
    { label: ui.nav.estimate, path: "/request-estimate" },
    { label: ui.footer.submitPhotos, path: "/submit-project" },
    { label: ui.footer.reviews, path: "/reviews" },
    { label: ui.footer.privacy, path: "/privacy" },
    { label: ui.footer.accessibility, path: "/accessibility" },
  ];

  return (
    <footer className="relative overflow-hidden bg-obsidian text-white/70">
      <MountainLine className="pointer-events-none absolute inset-x-0 top-0 h-40 w-full text-copper/15" />
      <div className="container-x blueprint-dark relative pb-10 pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href={href(lang, "/")} className="relative block h-24 w-44" aria-label={site.name}>
              <Image src={site.logo} alt={site.name} fill sizes="176px" className="object-contain object-left" />
            </Link>
            <ul className="mt-8 space-y-3 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper" aria-hidden />
                <a href={site.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {site.address.street}
                  <br />
                  {site.address.city}, {site.address.state} {site.address.zip}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="h-4 w-4 shrink-0 text-copper" aria-hidden />
                <a href={`tel:${site.phone.tel}`} className="hover:text-white">
                  {site.phone.display}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="h-4 w-4 shrink-0 text-copper" aria-hidden />
                <a href={`mailto:${site.email}`} className="break-all hover:text-white">
                  {site.email}
                </a>
              </li>
              <li className="flex gap-3">
                <InstagramIcon className="h-4 w-4 shrink-0 text-copper" />
                <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  @highsierrainnovation
                </a>
              </li>
            </ul>
          </div>

          <FooterCol title={ui.footer.company} items={company.map((c) => ({ label: c.label, href: href(lang, c.path) }))} />
          <FooterCol title={ui.footer.services} items={services.map((s) => ({ label: s[lang], href: href(lang, s.path) }))} />
          <div>
            <FooterCol title={ui.footer.resources} items={resources.map((r) => ({ label: r.label, href: href(lang, r.path) }))} />
            <a href={site.google.reviewUrl} target="_blank" rel="noopener noreferrer" className="mt-2.5 block text-sm hover:text-white">
              {ui.footer.leaveReview} ↗
            </a>
          </div>
        </div>

        <div className="mt-16 grid gap-6 border-t border-white/10 pt-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="eyebrow !text-[10px]">{ui.footer.licenses}</p>
            <p className="mt-2 flex flex-wrap gap-x-6 gap-y-1 font-mono text-sm text-white/80">
              {site.licenses.map((l) => (
                <span key={l.number}>
                  {l.classification}: {l.number}
                </span>
              ))}
              <span className="text-white/60">
                {ui.footer.bid}: {t(site.bidLimit, lang)}
              </span>
            </p>
          </div>
          <a
            href={site.licenseVerifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-bold uppercase tracking-[0.2em] text-copper hover:text-copper-light"
          >
            {ui.creds.verify} ↗
          </a>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.legalName}. {ui.footer.rights}
          </p>
          {site.credit.show && (
            <p>
              {ui.footer.credit}{" "}
              <a href={site.credit.url} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-copper-light">
                {site.credit.name}
              </a>
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="eyebrow mb-5">{title}</p>
      <ul className="space-y-2.5 text-sm">
        {items.map((i) => (
          <li key={i.href + i.label}>
            <Link href={i.href} className="transition-colors hover:text-white">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
