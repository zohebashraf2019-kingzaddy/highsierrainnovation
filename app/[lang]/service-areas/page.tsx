import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { CTABand, PageHero } from "@/components/Sections";
import { ButtonLink } from "@/components/ui";
import { href, type Lang } from "@/lib/i18n";
import { serviceAreas } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta({
    lang,
    path: "/service-areas",
    title: lang === "en" ? "Service Areas — Reno-Tahoe & Northern Nevada" : "Áreas de Servicio — Reno-Tahoe y Norte de Nevada",
    description:
      lang === "en"
        ? "High Sierra Innovation serves the Reno-Tahoe region and Northern Nevada with general contracting, remodeling, roofing, siding and flooring."
        : "High Sierra Innovation atiende la región de Reno-Tahoe y el norte de Nevada con contratista general, remodelación, techos, revestimientos y pisos.",
  });
}

export default async function ServiceAreasPage({ params }: P) {
  const { lang } = await params;
  const en = lang === "en";
  const confirmed = serviceAreas.filter((a) => a.confirmed);
  return (
    <>
      <PageHero
        lang={lang}
        label={en ? "SERVICE AREAS" : "ÁREAS DE SERVICIO"}
        title={en ? "Local Expertise. Built for the Sierra." : "Experiencia Local. Construido para la Sierra."}
        image="/images/projects/copper-cupola-slate-roof.webp"
      />
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold md:text-5xl">{en ? "Where we work" : "Dónde trabajamos"}</h2>
            <p className="mt-6 text-lg leading-relaxed text-slate">
              {en
                ? "From our office in Reno, High Sierra Innovation serves customers throughout the Reno-Tahoe region and Northern Nevada. Contact us to confirm service for your specific location."
                : "Desde nuestra oficina en Reno, High Sierra Innovation atiende a clientes en toda la región de Reno-Tahoe y el norte de Nevada. Contáctenos para confirmar el servicio en su ubicación."}
            </p>
            <ul className="mt-10 space-y-4">
              {confirmed.map((a) => (
                <li key={a.name} className="flex items-center gap-4 border-b border-obsidian/10 pb-4 font-display text-2xl font-semibold">
                  <MapPin className="h-5 w-5 text-copper" aria-hidden />
                  {en ? a.name : a.name === "Northern Nevada" ? "Norte de Nevada" : "Región de Reno-Tahoe"}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-slate/70">
              {en
                ? "High Sierra Innovation's published contractor licenses are issued by the State of Nevada."
                : "Las licencias de contratista publicadas por High Sierra Innovation son emitidas por el Estado de Nevada."}
            </p>
            <div className="mt-10">
              <ButtonLink href={href(lang, "/request-estimate")}>{en ? "Check Your Project Location" : "Consulte Su Ubicación"}</ButtonLink>
            </div>
          </div>
          <RegionMap en={en} />
        </div>
      </section>
      <CTABand lang={lang} />
    </>
  );
}

function RegionMap({ en }: { en: boolean }) {
  return (
    <figure className="blueprint-dark relative overflow-hidden bg-obsidian p-6 text-white">
      <svg viewBox="0 0 400 420" className="w-full" role="img" aria-label={en ? "Stylized map of the Reno-Tahoe region" : "Mapa estilizado de la región de Reno-Tahoe"}>
        <path d="M40 30 L360 30 L360 330 L250 420 L40 420 Z" fill="none" stroke="#B78A52" strokeOpacity=".35" strokeDasharray="4 6" />
        <path d="M120 40 L140 110 L110 180 L150 260 L120 340 L150 410" fill="none" stroke="#D6D0C5" strokeOpacity=".25" strokeWidth="1.5" />
        <ellipse cx="135" cy="305" rx="28" ry="45" fill="#30383D" stroke="#D6D0C5" strokeOpacity=".5" />
        <text x="135" y="309" fill="#D6D0C5" fillOpacity=".7" fontSize="10" textAnchor="middle" fontFamily="sans-serif">
          Lake Tahoe
        </text>
        <path d="M60 190 L90 150 L105 175 L130 130 L160 185" fill="none" stroke="#B78A52" strokeOpacity=".5" />
        <circle cx="210" cy="175" r="70" fill="#B78A52" fillOpacity=".08" stroke="#B78A52" strokeOpacity=".4" />
        <circle cx="210" cy="175" r="6" fill="#B78A52" />
        <circle cx="210" cy="175" r="14" fill="none" stroke="#B78A52" />
        <text x="225" y="170" fill="#fff" fontSize="15" fontFamily="sans-serif" fontWeight="600">
          Reno
        </text>
        <text x="225" y="188" fill="#D6D0C5" fillOpacity=".7" fontSize="9" fontFamily="sans-serif">
          412A E Taylor St
        </text>
        <text x="300" y="70" fill="#D6D0C5" fillOpacity=".5" fontSize="10" fontFamily="sans-serif" letterSpacing="2" textAnchor="middle">
          {en ? "NORTHERN NEVADA" : "NORTE DE NEVADA"}
        </text>
        <text x="60" y="400" fill="#D6D0C5" fillOpacity=".4" fontSize="9" fontFamily="sans-serif" letterSpacing="2">
          SIERRA NEVADA
        </text>
      </svg>
      <figcaption className="mt-2 text-xs text-white/50">
        {en ? "Illustrative map — not to scale." : "Mapa ilustrativo, no a escala."} {site.address.city}, {site.address.state}
      </figcaption>
    </figure>
  );
}
