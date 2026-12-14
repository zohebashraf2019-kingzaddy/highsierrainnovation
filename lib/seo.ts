import type { Metadata } from "next";
import { site } from "./site";
import type { Lang } from "./i18n";

export function pageMeta({
  lang,
  path,
  title,
  description,
  image = "/images/projects/kitchen-herringbone-01.webp",
  absoluteTitle = false,
}: {
  lang: Lang;
  path: string;
  title: string;
  description: string;
  image?: string;
  absoluteTitle?: boolean;
}): Metadata {
  const clean = path === "/" ? "" : path;
  const en = `${site.url}${clean || "/"}`;
  const es = `${site.url}/es${clean}`;
  const canonical = lang === "en" ? en : es;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical,
      languages: { "en-US": en, "es-US": es, "x-default": en },
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: site.name,
      title: absoluteTitle ? title : `${title} | ${site.name}`,
      description,
      locale: lang === "en" ? "en_US" : "es_US",
      images: [{ url: image, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function businessJsonLd(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": ["GeneralContractor", "LocalBusiness"],
    "@id": `${site.url}/#business`,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}${site.logo}`,
    image: `${site.url}/images/projects/kitchen-herringbone-01.webp`,
    telephone: site.phone.tel,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.zip,
      addressCountry: site.address.country,
    },
    areaServed: [
      { "@type": "Place", name: "Reno-Tahoe Region" },
      { "@type": "Place", name: "Northern Nevada" },
    ],
    sameAs: [site.social.instagram],
    inLanguage: lang === "en" ? "en-US" : "es-US",
    founder: site.leadership.map((p) => ({ "@type": "Person", name: p.name, jobTitle: p.role.en })),
    description:
      "General contracting, new construction, home remodeling, roofing, siding and flooring throughout Reno-Tahoe and Northern Nevada.",
    hasCredential: site.licenses.map((l) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "license",
      name: `Nevada contractor license ${l.classification} ${l.number}`,
      recognizedBy: { "@type": "GovernmentOrganization", name: "Nevada State Contractors Board" },
    })),
    contactPoint: { "@type": "ContactPoint", telephone: site.phone.tel, contactType: "customer service", availableLanguage: ["English", "Spanish"] },
  };
}

export function serviceJsonLd(name: string, description: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    serviceType: name,
    provider: { "@id": `${site.url}/#business` },
    areaServed: [
      { "@type": "Place", name: "Reno-Tahoe Region" },
      { "@type": "Place", name: "Northern Nevada" },
    ],
  };
}
