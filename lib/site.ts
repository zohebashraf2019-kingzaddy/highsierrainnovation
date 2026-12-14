/**
 * Centralized business configuration.
 * Edit this file to update company details everywhere on the site.
 * Only company-published information belongs here — do not add hours,
 * awards, warranties or certifications until the company confirms them.
 */
export const site = {
  name: "High Sierra Innovation",
  legalName: "Steve Lopez Nevada Inc. DBA High Sierra Innovation",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.highsierrainnovation.com",
  logo: "/images/logo/high-sierra-innovation-logo.png",

  address: {
    street: "412A East Taylor Street",
    city: "Reno",
    state: "NV",
    zip: "89502",
    country: "US",
  },
  // Approximate coordinates for 412A E Taylor St, Reno — confirm before relying on them for structured data.
  geo: { lat: 39.5145, lng: -119.8058 },

  phone: { display: "(775) 357-9551", tel: "+17753579551" },
  email: "contact@highsierrainnovation.com",

  leadership: [
    {
      id: "steve-lopez",
      name: "Steve Lopez",
      role: { en: "Chief Executive Officer", es: "Director General (CEO)" },
      phone: { display: "(408) 688-1776", tel: "+14086881776" },
      bio: {
        en: "Steve Lopez brings more than 30 years of construction industry experience to the company. His leadership supports the company's focus on quality, customer satisfaction and construction project execution.",
        es: "Steve Lopez aporta más de 30 años de experiencia en la industria de la construcción. Su liderazgo respalda el enfoque de la empresa en la calidad, la satisfacción del cliente y la ejecución de proyectos de construcción.",
      },
      portrait: null as string | null, // e.g. "/images/leadership/steve-lopez.webp" once supplied
    },
    {
      id: "jorge-zamora",
      name: "Jorge Zamora",
      role: { en: "Business Partner", es: "Socio Comercial" },
      phone: { display: "(530) 386-2597", tel: "+15303862597" },
      bio: {
        en: "Jorge Zamora brings more than a decade of industry experience and works alongside Steve Lopez to deliver construction solutions and support customer projects.",
        es: "Jorge Zamora aporta más de una década de experiencia en la industria y trabaja junto a Steve Lopez para ofrecer soluciones de construcción y apoyar los proyectos de los clientes.",
      },
      portrait: null as string | null,
    },
  ],

  stats: { years: 40, projects: 400 },

  // Company-published Nevada contractor licenses. Verify current status with the NSCB before launch.
  licenses: [
    { classification: "B2", number: "0092354" },
    { classification: "C3", number: "0094388" },
    { classification: "C15", number: "0094386" },
    { classification: "C16", number: "0094387" },
  ],
  bidLimit: { en: "Unlimited", es: "Ilimitado" },
  licenseVerifyUrl: "https://www.nvcontractorsboard.com/",

  social: {
    instagram: "https://www.instagram.com/highsierrainnovation",
  },
  google: {
    reviewUrl: "https://g.page/r/CbMXAnD3MMCmEAE/review",
    reviewsUrl:
      "https://www.google.com/search?q=High+Sierra+Innovation+Reno+NV#lrd=0x809941182cf1c663:0xc5562945f0791baf,1,,,,",
  },
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=412A+East+Taylor+Street+Reno+NV+89502",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=412A+East+Taylor+Street,+Reno,+NV+89502&output=embed",

  // Business hours are NOT published yet. Add them here once confirmed, e.g. [{ days: "Mon–Fri", hours: "..." }]
  hours: null as null | { days: { en: string; es: string }; hours: string }[],

  // Hero video. Drop the approved file at /public/videos/high-sierra-hero.mp4 and set enabled: true.
  heroVideo: {
    src: "/videos/high-sierra-hero.mp4",
    poster: "/images/projects/kitchen-herringbone-01.webp",
    enabled: false,
  },

  uploads: {
    maxBytes: 2 * 1024 * 1024, // 2 MB per image (matches the original website)
    maxFiles: 2, // keeps each submission under Vercel's 4.5 MB request limit
    accept: ["image/jpeg", "image/png", "image/webp"],
  },

  credit: {
    show: true, // replace the original developer credit only with client approval
    name: "Nexora Digital LLC",
    url: "https://www.nexoradigital.live",
  },
} as const;

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`;
