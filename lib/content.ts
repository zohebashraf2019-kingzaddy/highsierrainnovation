import type { L } from "./i18n";

export const news = [
  {
    slug: "construction-resumes-damonte-ranch",
    publisher: "News 4 & Fox 11",
    headline: "Construction resumes on Reno home nearly 18 months after fire",
    headlineEs: "Se reanuda la construcción de una casa en Reno casi 18 meses después de un incendio",
    published: "2025-12-22",
    updated: "2025-12-23",
    url: "https://mynews4.com/news/local/construction-resumes-on-reno-home-nearly-18-months-after-fire-blaze-damonte-ranch-burned-permit-blaze-safety-red-tag-city-delay",
    image: "/images/news/damonte-ranch-fire-rebuild.webp" as string | null, // still from the News 4 & Fox 11 report
    imageAlt: {
      en: "Fire-damaged Reno home with a High Sierra Innovation sign posted on the boarded-up garage",
      es: "Casa dañada por incendio en Reno con un letrero de High Sierra Innovation en el garaje tapiado",
    } as L,
    imageCredit: "News 4 & Fox 11",
    summary: {
      en: "News 4 & Fox 11 reported on construction resuming at a fire-damaged home in Reno's Damonte Ranch neighborhood after a lengthy period of delays and permit-related issues. High Sierra Innovation participated in the construction work on the home.",
      es: "News 4 y Fox 11 informaron sobre la reanudación de la construcción de una casa dañada por un incendio en el vecindario Damonte Ranch de Reno, tras un largo periodo de retrasos y problemas de permisos. High Sierra Innovation participó en los trabajos de construcción de la vivienda.",
    } as L,
  },
];

export const whyChoose: { icon: string; title: L; text: L }[] = [
  {
    icon: "layers",
    title: { en: "Multi-Trade Expertise", es: "Experiencia en Múltiples Oficios" },
    text: { en: "Multiple construction capabilities coordinated through one company.", es: "Múltiples capacidades de construcción coordinadas por una sola empresa." },
  },
  {
    icon: "mountain",
    title: { en: "Local Knowledge", es: "Conocimiento Local" },
    text: { en: "Experience working with Northern Nevada's environmental and construction demands.", es: "Experiencia con las exigencias ambientales y de construcción del norte de Nevada." },
  },
  {
    icon: "file",
    title: { en: "Transparent Estimates", es: "Presupuestos Transparentes" },
    text: { en: "Free consultations and clear written estimates.", es: "Consultas gratuitas y presupuestos claros por escrito." },
  },
  {
    icon: "users",
    title: { en: "Experienced Leadership", es: "Liderazgo con Experiencia" },
    text: { en: "Leadership with decades of combined industry experience.", es: "Liderazgo con décadas de experiencia combinada en la industria." },
  },
  {
    icon: "ruler",
    title: { en: "Quality Craftsmanship", es: "Calidad Artesanal" },
    text: { en: "Attention to construction details and customer requirements.", es: "Atención a los detalles de construcción y a los requisitos del cliente." },
  },
  {
    icon: "shield",
    title: { en: "Licensed and Insured", es: "Con Licencia y Asegurados" },
    text: { en: "Nevada contractor licenses B2, C3, C15 and C16 with a published unlimited bid limit.", es: "Licencias de contratista de Nevada B2, C3, C15 y C16 con límite de oferta ilimitado publicado." },
  },
];

export const storyScenes: { id: string; kicker: L; text: L; image?: string; alt?: L; art?: "blueprint" | "foundation" }[] = [
  {
    id: "vision",
    kicker: { en: "01 — The Vision", es: "01 — La Visión" },
    text: { en: "Every exceptional project begins with a vision.", es: "Todo proyecto excepcional comienza con una visión." },
    art: "blueprint",
  },
  {
    id: "foundation",
    kicker: { en: "02 — The Foundation", es: "02 — Los Cimientos" },
    text: { en: "Great craftsmanship starts with a solid foundation.", es: "La gran calidad comienza con cimientos sólidos." },
    art: "foundation",
  },
  {
    id: "structure",
    kicker: { en: "03 — The Structure", es: "03 — La Estructura" },
    text: { en: "Precision at every stage.", es: "Precisión en cada etapa." },
    image: "/images/projects/new-construction-framing.webp",
    alt: { en: "Two-story wood framing on a residential project", es: "Estructura de madera de dos pisos en un proyecto residencial" },
  },
  {
    id: "details",
    kicker: { en: "04 — The Details", es: "04 — Los Detalles" },
    text: { en: "The details make the difference.", es: "Los detalles marcan la diferencia." },
    image: "/images/projects/kitchen-herringbone-02.webp",
    alt: { en: "Lit glass cabinets and stone backsplash detail", es: "Detalle de vitrinas iluminadas y salpicadero de piedra" },
  },
  {
    id: "transformation",
    kicker: { en: "05 — The Transformation", es: "05 — La Transformación" },
    text: { en: "Built for the way you live.", es: "Construido para su forma de vivir." },
    image: "/images/projects/kitchen-herringbone-01.webp",
    alt: { en: "Completed open kitchen and great room", es: "Cocina abierta y estancia terminadas" },
  },
];

export const values: { title: L; text: L }[] = [
  {
    title: { en: "Quality Workmanship", es: "Trabajo de Calidad" },
    text: { en: "Careful attention to the details that make a project last.", es: "Atención cuidadosa a los detalles que hacen durar un proyecto." },
  },
  {
    title: { en: "Clear Communication", es: "Comunicación Clara" },
    text: { en: "Transparent estimates and one point of contact throughout your project.", es: "Presupuestos transparentes y un solo punto de contacto en todo su proyecto." },
  },
  {
    title: { en: "Tailored Solutions", es: "Soluciones a la Medida" },
    text: { en: "Construction solutions built around each customer's needs.", es: "Soluciones de construcción diseñadas según las necesidades de cada cliente." },
  },
  {
    title: { en: "Local Commitment", es: "Compromiso Local" },
    text: { en: "A locally owned company serving the Reno-Tahoe region.", es: "Una empresa de propiedad local que sirve a la región de Reno-Tahoe." },
  },
];

/** Confirmed service regions are displayed. Potential areas stay hidden until confirmed: set confirmed: true. */
export const serviceAreas: { name: string; confirmed: boolean }[] = [
  { name: "Reno-Tahoe Region", confirmed: true },
  { name: "Northern Nevada", confirmed: true },
  { name: "Reno", confirmed: false },
  { name: "Sparks", confirmed: false },
  { name: "Carson City", confirmed: false },
  { name: "Spanish Springs", confirmed: false },
  { name: "South Reno", confirmed: false },
  { name: "Verdi", confirmed: false },
  { name: "Washoe Valley", confirmed: false },
  { name: "Incline Village", confirmed: false },
  { name: "Nevada-side Lake Tahoe communities", confirmed: false },
];

/**
 * Genuine customer reviews only. Leave empty until the company supplies reviews
 * (with permission) or an authorized Google review integration is connected.
 */
export const testimonials: { name: string; date?: string; rating?: number; source: string; text: L }[] = [];

export const faqs: { q: L; a: L }[] = [
  {
    q: { en: "What services does High Sierra Innovation provide?", es: "¿Qué servicios ofrece High Sierra Innovation?" },
    a: {
      en: "General contracting, new construction, home remodeling (including kitchens, bathrooms, living spaces and custom rooms), room additions and ADUs, residential and commercial roofing, roof repairs, gutters, wood and metal siding, windows, and flooring — including LVP, LVT, hardwood, tile, natural stone and carpet.",
      es: "Contratista general, construcción nueva, remodelación (incluidas cocinas, baños, salas y espacios personalizados), ampliaciones y ADU, techos residenciales y comerciales, reparación de techos, canaletas, revestimientos de madera y metal, ventanas y pisos: LVP, LVT, madera, loseta, piedra natural y alfombra.",
    },
  },
  {
    q: { en: "Do you offer free consultations?", es: "¿Ofrecen consultas gratuitas?" },
    a: {
      en: "Yes. We offer a free, no-pressure initial consultation and a clear written project estimate.",
      es: "Sí. Ofrecemos una consulta inicial gratuita y sin presiones, y un presupuesto claro por escrito.",
    },
  },
  {
    q: { en: "Can you manage an entire construction project?", es: "¿Pueden gestionar un proyecto de construcción completo?" },
    a: {
      en: "Yes. As a general contractor, High Sierra Innovation coordinates multiple trades through one company, giving you a single point of contact throughout the project.",
      es: "Sí. Como contratista general, High Sierra Innovation coordina múltiples oficios a través de una sola empresa, con un solo punto de contacto durante todo el proyecto.",
    },
  },
  {
    q: { en: "Are you licensed and insured?", es: "¿Cuentan con licencia y seguro?" },
    a: {
      en: "Yes. High Sierra Innovation is licensed and insured and publishes Nevada contractor licenses B2 0092354, C3 0094388, C15 0094386 and C16 0094387 with an unlimited bid limit. You can verify license status with the Nevada State Contractors Board.",
      es: "Sí. High Sierra Innovation cuenta con licencia y seguro, y publica las licencias de contratista de Nevada B2 0092354, C3 0094388, C15 0094386 y C16 0094387 con límite de oferta ilimitado. Puede verificar su estado con la Junta Estatal de Contratistas de Nevada.",
    },
  },
  {
    q: { en: "Do you provide residential roofing?", es: "¿Hacen techos residenciales?" },
    a: {
      en: "Yes — residential roof installation, roof replacement, roofing material consultation and roof repairs.",
      es: "Sí: instalación y reemplazo de techos residenciales, asesoría de materiales y reparaciones.",
    },
  },
  {
    q: { en: "Do you provide commercial roofing?", es: "¿Hacen techos comerciales?" },
    a: {
      en: "Yes — commercial roofing installation and replacement, with project planning aimed at minimizing business disruption.",
      es: "Sí: instalación y reemplazo de techos comerciales, con planificación para minimizar interrupciones al negocio.",
    },
  },
  {
    q: { en: "What flooring materials do you install?", es: "¿Qué materiales de piso instalan?" },
    a: {
      en: "Luxury vinyl plank (LVP), luxury vinyl tile (LVT), hardwood, tile, natural stone and carpet. We also handle flooring removal and subfloor preparation.",
      es: "Vinil de lujo en tablones (LVP), vinil de lujo en losetas (LVT), madera, loseta, piedra natural y alfombra. También retiramos pisos y preparamos el subsuelo.",
    },
  },
  {
    q: { en: "Can you build room additions and ADUs?", es: "¿Construyen ampliaciones y ADU?" },
    a: {
      en: "Yes. We build room additions and accessory dwelling units designed around your property, subject to applicable zoning and permitting requirements.",
      es: "Sí. Construimos ampliaciones y unidades de vivienda accesorias según su propiedad, sujetas a la zonificación y los permisos aplicables.",
    },
  },
  {
    q: { en: "Do you handle kitchen and bathroom renovations?", es: "¿Renuevan cocinas y baños?" },
    a: {
      en: "Yes. Kitchen and bathroom remodeling are core parts of our remodeling work.",
      es: "Sí. La remodelación de cocinas y baños es parte central de nuestro trabajo.",
    },
  },
  {
    q: { en: "What areas do you serve?", es: "¿Qué áreas atienden?" },
    a: {
      en: "We serve the Reno-Tahoe region and Northern Nevada. Contact us to confirm service for your specific location.",
      es: "Atendemos la región de Reno-Tahoe y el norte de Nevada. Contáctenos para confirmar el servicio en su ubicación.",
    },
  },
  {
    q: { en: "How do I request a project estimate?", es: "¿Cómo solicito un presupuesto?" },
    a: {
      en: "Use our Request a Free Estimate form, call (775) 357-9551 or email contact@highsierrainnovation.com.",
      es: "Use nuestro formulario de presupuesto gratuito, llame al (775) 357-9551 o escriba a contact@highsierrainnovation.com.",
    },
  },
  {
    q: { en: "Can I submit photographs of my completed project?", es: "¿Puedo enviar fotos de mi proyecto terminado?" },
    a: {
      en: "Yes. Past customers can submit photos through our Submit Project Photos page. Our team reviews every submission before anything is published.",
      es: "Sí. Los clientes pueden enviar fotos en nuestra página Enviar Fotos del Proyecto. Nuestro equipo revisa cada envío antes de publicar.",
    },
  },
];

export const estimateOptions = {
  projectTypes: [
    { id: "new-construction", label: { en: "New Construction", es: "Construcción Nueva" } },
    { id: "general-contracting", label: { en: "General Contracting", es: "Contratista General" } },
    { id: "kitchen-remodeling", label: { en: "Kitchen Remodeling", es: "Remodelación de Cocina" } },
    { id: "bathroom-remodeling", label: { en: "Bathroom Remodeling", es: "Remodelación de Baño" } },
    { id: "whole-home-remodeling", label: { en: "Whole Home Remodeling", es: "Remodelación Completa" } },
    { id: "roofing", label: { en: "Roofing", es: "Techo" } },
    { id: "roof-repair", label: { en: "Roof Repair", es: "Reparación de Techo" } },
    { id: "gutters", label: { en: "Gutters", es: "Canaletas" } },
    { id: "siding", label: { en: "Siding", es: "Revestimiento" } },
    { id: "flooring", label: { en: "Flooring", es: "Pisos" } },
    { id: "home-addition", label: { en: "Home Addition", es: "Ampliación" } },
    { id: "adu", label: { en: "ADU", es: "ADU" } },
    { id: "windows", label: { en: "Windows", es: "Ventanas" } },
    { id: "custom-project", label: { en: "Custom Project", es: "Proyecto Personalizado" } },
    { id: "other", label: { en: "Other", es: "Otro" } },
  ],
  propertyTypes: [
    { id: "single-family", label: { en: "Single-family home", es: "Casa unifamiliar" } },
    { id: "multi-family", label: { en: "Multi-family / townhome", es: "Multifamiliar / townhouse" } },
    { id: "commercial", label: { en: "Commercial property", es: "Propiedad comercial" } },
    { id: "land", label: { en: "Vacant land / new build", es: "Terreno / obra nueva" } },
    { id: "other", label: { en: "Other", es: "Otro" } },
  ],
  timelines: [
    { id: "asap", label: { en: "As soon as possible", es: "Lo antes posible" } },
    { id: "1-3", label: { en: "Within 1–3 months", es: "En 1–3 meses" } },
    { id: "3-6", label: { en: "Within 3–6 months", es: "En 3–6 meses" } },
    { id: "6+", label: { en: "6+ months", es: "Más de 6 meses" } },
    { id: "planning", label: { en: "Just planning", es: "Solo planificando" } },
  ],
  budgets: [
    { id: "", label: { en: "Prefer not to say", es: "Prefiero no decir" } },
    { id: "<25k", label: { en: "Under $25,000", es: "Menos de $25,000" } },
    { id: "25-75k", label: { en: "$25,000 – $75,000", es: "$25,000 – $75,000" } },
    { id: "75-150k", label: { en: "$75,000 – $150,000", es: "$75,000 – $150,000" } },
    { id: "150-500k", label: { en: "$150,000 – $500,000", es: "$150,000 – $500,000" } },
    { id: "500k+", label: { en: "$500,000+", es: "Más de $500,000" } },
  ],
  contactMethods: [
    { id: "phone", label: { en: "Phone call", es: "Llamada" } },
    { id: "text", label: { en: "Text message", es: "Mensaje de texto" } },
    { id: "email", label: { en: "Email", es: "Correo electrónico" } },
  ],
  availability: [
    { id: "weekday-morning", label: { en: "Weekday mornings", es: "Mañanas entre semana" } },
    { id: "weekday-afternoon", label: { en: "Weekday afternoons", es: "Tardes entre semana" } },
    { id: "weekday-evening", label: { en: "Weekday evenings", es: "Noches entre semana" } },
    { id: "weekend", label: { en: "Weekends", es: "Fines de semana" } },
    { id: "flexible", label: { en: "Flexible", es: "Flexible" } },
  ],
};
