import type { L } from "./i18n";

export type ServiceCategory = "construction" | "remodeling" | "exterior" | "flooring";
export type Illustration = "gutters" | "siding" | "windows" | "frame";

export type Service = {
  slug: string;
  number: string;
  category: ServiceCategory;
  image?: string; // real company photo
  imageAlt?: L;
  illustration?: Illustration; // used when no photo is available yet
  title: L;
  short: L;
  heroTitle: L;
  heroSub: L;
  intro: L[];
  highlights?: { id?: string; title: L; text: L }[];
  groups?: { id: string; title: L; items: L[] }[];
  process?: { steps: L[]; proposed?: boolean };
  special?: "gc" | "remodel" | "roofing" | "flooring" | "siding";
  cta: L;
  estimateType: string;
  seo: { title: L; description: L };
  showcase?: boolean; // appears in the homepage service grid
  related?: string[];
};

const gcProcess = [
  { en: "Initial consultation", es: "Consulta inicial" },
  { en: "Project requirements and site evaluation", es: "Requisitos del proyecto y evaluación del sitio" },
  { en: "Scope development and written estimate", es: "Definición del alcance y presupuesto por escrito" },
  { en: "Planning and preparation", es: "Planificación y preparación" },
  { en: "Construction", es: "Construcción" },
  { en: "Final walkthrough", es: "Recorrido final" },
];

export const services: Service[] = [
  {
    slug: "new-construction",
    number: "01",
    category: "construction",
    image: "/images/projects/new-construction-framing.webp",
    imageAlt: {
      en: "Two-story wood framing on a residential new construction site",
      es: "Estructura de madera de dos pisos en una obra residencial nueva",
    },
    title: { en: "New Construction", es: "Construcción Nueva" },
    short: {
      en: "Ground-up construction services, including site preparation, framing and coordination through the final stages of the project.",
      es: "Servicios de construcción desde cero, incluida la preparación del sitio, la estructura y la coordinación hasta las etapas finales del proyecto.",
    },
    heroTitle: { en: "Built from the Ground Up.", es: "Construido desde los Cimientos." },
    heroSub: {
      en: "Ground-up residential construction coordinated by one experienced team.",
      es: "Construcción residencial desde cero coordinada por un solo equipo con experiencia.",
    },
    intro: [
      {
        en: "New construction brings together many trades — site work, framing, roofing, exterior finishes, flooring and interior details. High Sierra Innovation coordinates that work through one company, so you have a single point of contact from the first conversation to the final walkthrough.",
        es: "La construcción nueva reúne muchos oficios: trabajo de sitio, estructura, techos, acabados exteriores, pisos y detalles interiores. High Sierra Innovation coordina ese trabajo a través de una sola empresa, para que usted tenga un solo punto de contacto desde la primera conversación hasta el recorrido final.",
      },
    ],
    highlights: [
      {
        id: "site-prep",
        title: { en: "Site Preparation", es: "Preparación del Sitio" },
        text: {
          en: "Preparing the property for construction based on site conditions and project requirements.",
          es: "Preparación de la propiedad para la construcción según las condiciones del sitio y los requisitos del proyecto.",
        },
      },
      {
        id: "framing",
        title: { en: "Framing", es: "Estructura" },
        text: {
          en: "Structural framing that establishes the shape and strength of the home.",
          es: "Estructura que define la forma y la solidez de la vivienda.",
        },
      },
      {
        title: { en: "Multi-Trade Coordination", es: "Coordinación de Oficios" },
        text: {
          en: "Roofing, siding, windows, flooring and interior work coordinated through the final stages of the project.",
          es: "Techos, revestimientos, ventanas, pisos y trabajo interior coordinados hasta las etapas finales del proyecto.",
        },
      },
    ],
    process: { steps: gcProcess, proposed: true },
    cta: { en: "Discuss Your Construction Project", es: "Hablemos de Su Proyecto de Construcción" },
    estimateType: "new-construction",
    seo: {
      title: { en: "New Construction in Reno, NV", es: "Construcción Nueva en Reno, NV" },
      description: {
        en: "Ground-up residential construction in Reno and Northern Nevada — site preparation, framing and multi-trade coordination from High Sierra Innovation.",
        es: "Construcción residencial desde cero en Reno y el norte de Nevada: preparación del sitio, estructura y coordinación de oficios con High Sierra Innovation.",
      },
    },
    showcase: true,
    related: ["general-contracting", "home-additions-adu", "roofing"],
  },
  {
    slug: "general-contracting",
    number: "02",
    category: "construction",
    image: "/images/projects/kitchen-herringbone-01.webp",
    imageAlt: {
      en: "Completed open kitchen with herringbone wood flooring and a large island",
      es: "Cocina abierta terminada con piso de madera en espiga y una isla grande",
    },
    title: { en: "General Contracting", es: "Contratista General" },
    short: {
      en: "Construction project management and multi-trade coordination for projects throughout the Reno-Tahoe region.",
      es: "Gestión de proyectos de construcción y coordinación de oficios para proyectos en toda la región de Reno-Tahoe.",
    },
    heroTitle: { en: "From the Ground Up. Built Around Your Vision.", es: "Desde los Cimientos. Construido Alrededor de Su Visión." },
    heroSub: {
      en: "One general contractor. Every trade coordinated.",
      es: "Un contratista general. Todos los oficios coordinados.",
    },
    intro: [
      {
        en: "Most construction projects involve several trades working in sequence. When each trade is hired separately, the homeowner becomes the coordinator — managing schedules, relaying decisions and resolving gaps between contractors.",
        es: "La mayoría de los proyectos de construcción involucran varios oficios que trabajan en secuencia. Cuando cada oficio se contrata por separado, el propietario se convierte en el coordinador: maneja horarios, transmite decisiones y resuelve los vacíos entre contratistas.",
      },
      {
        en: "A single general contractor simplifies that. High Sierra Innovation brings construction, remodeling, roofing, siding and flooring capabilities together, so communication flows through one company and one point of contact.",
        es: "Un solo contratista general lo simplifica. High Sierra Innovation reúne capacidades de construcción, remodelación, techos, revestimientos y pisos, para que la comunicación fluya a través de una sola empresa y un solo punto de contacto.",
      },
    ],
    groups: [
      {
        id: "capabilities",
        title: { en: "Full Construction Capabilities", es: "Capacidades Completas de Construcción" },
        items: [
          { en: "New construction", es: "Construcción nueva" },
          { en: "Home remodeling", es: "Remodelación de viviendas" },
          { en: "Kitchen renovations", es: "Renovación de cocinas" },
          { en: "Bathroom renovations", es: "Renovación de baños" },
          { en: "Room additions", es: "Ampliaciones de habitaciones" },
          { en: "Accessory dwelling units", es: "Unidades de vivienda accesorias (ADU)" },
          { en: "Interior construction", es: "Construcción interior" },
          { en: "Exterior construction", es: "Construcción exterior" },
          { en: "Site preparation", es: "Preparación del sitio" },
          { en: "Framing", es: "Estructura" },
          { en: "Project coordination", es: "Coordinación de proyectos" },
        ],
      },
    ],
    highlights: [
      {
        title: { en: "One Point of Contact", es: "Un Solo Punto de Contacto" },
        text: {
          en: "Questions, decisions and updates go through one team instead of several separate contractors.",
          es: "Preguntas, decisiones y actualizaciones pasan por un solo equipo en lugar de varios contratistas.",
        },
      },
      {
        title: { en: "Coordinated Trades", es: "Oficios Coordinados" },
        text: {
          en: "Work is sequenced across trades so each stage is ready for the next.",
          es: "El trabajo se organiza entre oficios para que cada etapa esté lista para la siguiente.",
        },
      },
      {
        title: { en: "Clear Written Estimates", es: "Presupuestos Claros por Escrito" },
        text: {
          en: "Every project starts with a free consultation and a clear written estimate.",
          es: "Cada proyecto comienza con una consulta gratuita y un presupuesto claro por escrito.",
        },
      },
    ],
    process: { steps: gcProcess, proposed: true },
    special: "gc",
    cta: { en: "Discuss Your Construction Project", es: "Hablemos de Su Proyecto de Construcción" },
    estimateType: "general-contracting",
    seo: {
      title: { en: "General Contractor in Reno, NV", es: "Contratista General en Reno, NV" },
      description: {
        en: "Licensed general contractor serving Reno-Tahoe and Northern Nevada. New construction, remodeling, additions, ADUs and multi-trade project coordination.",
        es: "Contratista general con licencia en Reno-Tahoe y el norte de Nevada. Construcción nueva, remodelación, ampliaciones, ADU y coordinación de oficios.",
      },
    },
    showcase: true,
    related: ["new-construction", "home-remodeling", "home-additions-adu"],
  },
  {
    slug: "home-remodeling",
    number: "03",
    category: "remodeling",
    image: "/images/projects/kitchen-herringbone-04.webp",
    imageAlt: {
      en: "Remodeled kitchen island with stone countertop, brass hardware and herringbone flooring",
      es: "Isla de cocina remodelada con cubierta de piedra, herrajes de latón y piso en espiga",
    },
    title: { en: "Home Remodeling", es: "Remodelación de Viviendas" },
    short: {
      en: "Complete home transformations, including kitchens, bathrooms, living areas and customized interior spaces.",
      es: "Transformaciones completas del hogar, incluidas cocinas, baños, áreas de estar y espacios interiores personalizados.",
    },
    heroTitle: { en: "Transform the Space You Call Home.", es: "Transforme el Espacio al que Llama Hogar." },
    heroSub: {
      en: "Kitchens, bathrooms, living spaces and custom rooms — coordinated by one team.",
      es: "Cocinas, baños, salas y espacios personalizados, coordinados por un solo equipo.",
    },
    intro: [
      {
        en: "A remodel touches many parts of a home at once — layout, cabinetry, surfaces, flooring and lighting. Our team coordinates each part so the finished space works as a whole.",
        es: "Una remodelación afecta muchas partes del hogar a la vez: distribución, gabinetes, superficies, pisos e iluminación. Nuestro equipo coordina cada parte para que el espacio terminado funcione como un todo.",
      },
    ],
    highlights: [
      {
        id: "kitchen",
        title: { en: "Kitchen Remodeling", es: "Remodelación de Cocinas" },
        text: {
          en: "Create functional and beautiful kitchen spaces tailored to the homeowner's needs.",
          es: "Cocinas funcionales y hermosas, adaptadas a las necesidades del propietario.",
        },
      },
      {
        id: "bathroom",
        title: { en: "Bathroom Remodeling", es: "Remodelación de Baños" },
        text: {
          en: "Transform bathrooms through coordinated renovation and finish improvements.",
          es: "Transforme sus baños con renovaciones coordinadas y mejores acabados.",
        },
      },
      {
        id: "whole-home",
        title: { en: "Whole Home Remodeling", es: "Remodelación Completa del Hogar" },
        text: {
          en: "Reimagine existing homes through comprehensive interior and exterior upgrades.",
          es: "Reimagine su hogar con mejoras integrales interiores y exteriores.",
        },
      },
      {
        id: "living",
        title: { en: "Living Room & Great Room Remodeling", es: "Remodelación de Salas y Estancias" },
        text: {
          en: "Create comfortable, personalized gathering spaces that balance style and everyday functionality.",
          es: "Espacios de reunión cómodos y personalizados que equilibran estilo y funcionalidad diaria.",
        },
      },
      {
        id: "custom",
        title: { en: "Custom Trophy Rooms", es: "Salones de Trofeos Personalizados" },
        text: {
          en: "Design and construct personalized spaces that allow homeowners to display their achievements and collections while maintaining practical functionality.",
          es: "Diseño y construcción de espacios personalizados para exhibir logros y colecciones, sin perder funcionalidad.",
        },
      },
      {
        id: "additions",
        title: { en: "Room Additions", es: "Ampliaciones de Habitaciones" },
        text: {
          en: "Expand existing living spaces based on property requirements and homeowner goals.",
          es: "Amplíe sus espacios según los requisitos de la propiedad y sus objetivos.",
        },
      },
      {
        id: "adu",
        title: { en: "ADUs", es: "Unidades ADU" },
        text: {
          en: "Accessory dwelling unit construction, subject to applicable zoning and permitting requirements.",
          es: "Construcción de unidades de vivienda accesorias, sujeta a la zonificación y los permisos aplicables.",
        },
      },
    ],
    special: "remodel",
    cta: { en: "Plan Your Remodel", es: "Planifique Su Remodelación" },
    estimateType: "whole-home-remodeling",
    seo: {
      title: { en: "Home Remodeling in Reno, NV", es: "Remodelación de Viviendas en Reno, NV" },
      description: {
        en: "Whole-home, kitchen, bathroom and living room remodeling in Reno and Northern Nevada. Custom rooms, additions and ADUs from High Sierra Innovation.",
        es: "Remodelación completa, de cocinas, baños y salas en Reno y el norte de Nevada. Espacios personalizados, ampliaciones y ADU con High Sierra Innovation.",
      },
    },
    showcase: true,
    related: ["kitchen-remodeling", "bathroom-remodeling", "flooring"],
  },
  {
    slug: "roofing",
    number: "04",
    category: "exterior",
    image: "/images/projects/copper-cupola-slate-roof.webp",
    imageAlt: {
      en: "Copper-topped wood cupola on a slate roof against a blue sky",
      es: "Cúpula de madera con remate de cobre sobre un techo de pizarra y cielo azul",
    },
    title: { en: "Roofing & Gutters", es: "Techos y Canaletas" },
    short: {
      en: "Residential and commercial roofing, roof repairs, gutter installation and maintenance.",
      es: "Techos residenciales y comerciales, reparaciones, instalación y mantenimiento de canaletas.",
    },
    heroTitle: { en: "Protection Above. Confidence Below.", es: "Protección Arriba. Tranquilidad Abajo." },
    heroSub: {
      en: "Roofing solutions designed around the demanding weather conditions of Northern Nevada.",
      es: "Soluciones de techos diseñadas para las exigentes condiciones climáticas del norte de Nevada.",
    },
    intro: [
      {
        en: "A roof and its drainage system work together. Effective roofing sheds snow and rain, and well-designed gutters carry that water away from the building — helping protect the exterior walls, the foundation and the landscaping around the property.",
        es: "El techo y su sistema de drenaje trabajan juntos. Un buen techo desaloja la nieve y la lluvia, y unas canaletas bien diseñadas alejan esa agua del edificio, ayudando a proteger los muros exteriores, los cimientos y el jardín.",
      },
    ],
    groups: [
      {
        id: "residential",
        title: { en: "Residential Roofing", es: "Techos Residenciales" },
        items: [
          { en: "Residential roof installation", es: "Instalación de techos residenciales" },
          { en: "Roof replacement", es: "Reemplazo de techos" },
          { en: "Roofing material consultation", es: "Asesoría sobre materiales" },
          { en: "Weather-resistant roofing solutions", es: "Soluciones resistentes al clima" },
        ],
      },
      {
        id: "commercial",
        title: { en: "Commercial Roofing", es: "Techos Comerciales" },
        items: [
          { en: "Commercial roofing installation", es: "Instalación de techos comerciales" },
          { en: "Commercial roofing replacement", es: "Reemplazo de techos comerciales" },
          { en: "Project planning to minimize business disruption", es: "Planificación para minimizar interrupciones al negocio" },
        ],
      },
      {
        id: "repairs",
        title: { en: "Roof Repairs", es: "Reparación de Techos" },
        items: [
          { en: "Roof issue evaluation", es: "Evaluación de problemas en el techo" },
          { en: "Leak investigation", es: "Investigación de goteras" },
          { en: "Roof damage repairs", es: "Reparación de daños" },
          { en: "Recommended repair solutions", es: "Soluciones de reparación recomendadas" },
        ],
      },
      {
        id: "gutters",
        title: { en: "Gutters", es: "Canaletas" },
        items: [
          { en: "Gutter installation", es: "Instalación de canaletas" },
          { en: "Gutter maintenance", es: "Mantenimiento de canaletas" },
          { en: "Drainage improvements", es: "Mejoras de drenaje" },
          { en: "Water management around the property", es: "Manejo del agua alrededor de la propiedad" },
        ],
      },
    ],
    special: "roofing",
    cta: { en: "Request a Roofing Estimate", es: "Solicite un Presupuesto de Techo" },
    estimateType: "roofing",
    seo: {
      title: { en: "Roofing Contractor in Reno, NV", es: "Contratista de Techos en Reno, NV" },
      description: {
        en: "Residential and commercial roofing, roof repairs and gutters in Reno and Northern Nevada. Request a free roofing estimate from High Sierra Innovation.",
        es: "Techos residenciales y comerciales, reparaciones y canaletas en Reno y el norte de Nevada. Solicite un presupuesto gratuito a High Sierra Innovation.",
      },
    },
    showcase: true,
    related: ["gutters", "siding", "windows"],
  },
  {
    slug: "siding",
    number: "05",
    category: "exterior",
    illustration: "siding",
    title: { en: "Siding & Exterior Improvements", es: "Revestimientos y Mejoras Exteriores" },
    short: {
      en: "Wood and metal siding solutions designed to enhance appearance and provide protection from Northern Nevada weather.",
      es: "Revestimientos de madera y metal que mejoran la apariencia y protegen contra el clima del norte de Nevada.",
    },
    heroTitle: { en: "Built to Withstand the Elements.", es: "Hecho para Resistir los Elementos." },
    heroSub: {
      en: "Exterior materials suited to the Sierra Nevada climate.",
      es: "Materiales exteriores adecuados al clima de la Sierra Nevada.",
    },
    intro: [
      {
        en: "Homes in the Sierra Nevada face snow, freeze-thaw cycles, strong sun and dry summer heat. The exterior envelope — siding, trim and windows — is the first line of protection, so choosing materials suited to that climate matters as much as choosing a look you love.",
        es: "Las casas de la Sierra Nevada enfrentan nieve, ciclos de congelación y deshielo, sol intenso y calor seco en verano. La envolvente exterior —revestimiento, molduras y ventanas— es la primera línea de protección, por lo que elegir materiales adecuados al clima importa tanto como elegir el estilo que le gusta.",
      },
    ],
    groups: [
      {
        id: "exterior",
        title: { en: "Exterior Services", es: "Servicios Exteriores" },
        items: [
          { en: "Wood siding", es: "Revestimiento de madera" },
          { en: "Metal siding", es: "Revestimiento metálico" },
          { en: "Siding replacement", es: "Reemplazo de revestimiento" },
          { en: "Exterior improvements", es: "Mejoras exteriores" },
          { en: "Window upgrades", es: "Mejora de ventanas" },
        ],
      },
    ],
    highlights: [
      {
        title: { en: "Materials", es: "Materiales" },
        text: { en: "Compare wood and metal siding options for your home.", es: "Compare opciones de revestimiento de madera y metal." },
      },
      {
        title: { en: "Appearance", es: "Apariencia" },
        text: { en: "Explore profiles, colors and finishes that suit your architecture.", es: "Explore perfiles, colores y acabados acordes a su arquitectura." },
      },
      {
        title: { en: "Durability", es: "Durabilidad" },
        text: { en: "Discuss how each material performs in local weather conditions.", es: "Conozca cómo se comporta cada material en el clima local." },
      },
      {
        title: { en: "Project Requirements", es: "Requisitos del Proyecto" },
        text: { en: "Review scope, existing conditions and next steps with our team.", es: "Revise el alcance, las condiciones actuales y los próximos pasos con nuestro equipo." },
      },
    ],
    special: "siding",
    cta: { en: "Upgrade Your Home's Exterior", es: "Mejore el Exterior de Su Hogar" },
    estimateType: "siding",
    seo: {
      title: { en: "Siding Contractor in Reno, NV", es: "Contratista de Revestimientos en Reno, NV" },
      description: {
        en: "Wood and metal siding, siding replacement and exterior improvements for Reno and Northern Nevada homes. Free consultations from High Sierra Innovation.",
        es: "Revestimientos de madera y metal, reemplazo y mejoras exteriores para casas en Reno y el norte de Nevada. Consultas gratuitas con High Sierra Innovation.",
      },
    },
    showcase: true,
    related: ["windows", "roofing", "gutters"],
  },
  {
    slug: "flooring",
    number: "06",
    category: "flooring",
    image: "/images/projects/kitchen-herringbone-10.webp",
    imageAlt: {
      en: "Close-up of light oak herringbone flooring in a living area",
      es: "Detalle de piso de roble claro en patrón de espiga en una sala",
    },
    title: { en: "Flooring", es: "Pisos" },
    short: {
      en: "Professional flooring removal, subfloor preparation and installation across multiple flooring materials.",
      es: "Retiro profesional de pisos, preparación del subsuelo e instalación de múltiples materiales.",
    },
    heroTitle: { en: "Exceptional Floors. Every Step of the Way.", es: "Pisos Excepcionales. En Cada Paso." },
    heroSub: {
      en: "Removal, subfloor preparation and precision installation.",
      es: "Retiro, preparación del subsuelo e instalación de precisión.",
    },
    intro: [
      {
        en: "A beautiful floor depends on what's underneath it. Our flooring work covers the full sequence — evaluating and removing existing flooring, preparing the subfloor, planning the layout and installing the new material with care.",
        es: "Un piso hermoso depende de lo que hay debajo. Nuestro trabajo cubre toda la secuencia: evaluar y retirar el piso existente, preparar el subsuelo, planificar la distribución e instalar el nuevo material con cuidado.",
      },
    ],
    groups: [
      {
        id: "materials",
        title: { en: "Flooring Services", es: "Servicios de Pisos" },
        items: [
          { en: "Luxury Vinyl Plank (LVP)", es: "Vinil de lujo en tablones (LVP)" },
          { en: "Luxury Vinyl Tile (LVT)", es: "Vinil de lujo en losetas (LVT)" },
          { en: "Hardwood", es: "Madera" },
          { en: "Tile", es: "Loseta / azulejo" },
          { en: "Natural Stone", es: "Piedra natural" },
          { en: "Carpet", es: "Alfombra" },
          { en: "Flooring removal", es: "Retiro de pisos" },
          { en: "Subfloor preparation", es: "Preparación del subsuelo" },
          { en: "Flooring installation", es: "Instalación de pisos" },
        ],
      },
    ],
    process: {
      steps: [
        { en: "Existing flooring evaluation", es: "Evaluación del piso existente" },
        { en: "Material consultation", es: "Asesoría de materiales" },
        { en: "Flooring removal when required", es: "Retiro del piso cuando se requiera" },
        { en: "Subfloor preparation", es: "Preparación del subsuelo" },
        { en: "Layout planning", es: "Planificación de la distribución" },
        { en: "Precision cutting and installation", es: "Corte e instalación de precisión" },
        { en: "Final inspection", es: "Inspección final" },
      ],
    },
    special: "flooring",
    cta: { en: "Get Your Free Flooring Quote", es: "Obtenga Su Cotización de Pisos Gratis" },
    estimateType: "flooring",
    seo: {
      title: { en: "Flooring Installation in Reno, NV", es: "Instalación de Pisos en Reno, NV" },
      description: {
        en: "LVP, LVT, hardwood, tile, natural stone and carpet installation in Reno and Northern Nevada, including removal and subfloor preparation.",
        es: "Instalación de LVP, LVT, madera, loseta, piedra natural y alfombra en Reno y el norte de Nevada, incluido retiro y preparación del subsuelo.",
      },
    },
    showcase: true,
    related: ["home-remodeling", "kitchen-remodeling", "bathroom-remodeling"],
  },
  {
    slug: "home-additions-adu",
    number: "07",
    category: "construction",
    image: "/images/projects/kitchen-herringbone-05.webp",
    imageAlt: {
      en: "Bright room with a wood-lined skylight well, modern wood entry door and herringbone floor",
      es: "Habitación luminosa con tragaluz revestido de madera, puerta moderna y piso en espiga",
    },
    title: { en: "Additions & ADUs", es: "Ampliaciones y ADU" },
    short: {
      en: "Room additions and accessory dwelling units designed around the customer's property and requirements.",
      es: "Ampliaciones y unidades de vivienda accesorias diseñadas según la propiedad y los requisitos del cliente.",
    },
    heroTitle: { en: "More Room to Live.", es: "Más Espacio para Vivir." },
    heroSub: {
      en: "Room additions and accessory dwelling units, planned around your property.",
      es: "Ampliaciones y unidades de vivienda accesorias, planificadas según su propiedad.",
    },
    intro: [
      {
        en: "Whether you need another bedroom, a larger living area or a separate accessory dwelling unit, an addition starts with your property — its layout, access and requirements — and your goals for the space.",
        es: "Ya sea que necesite otra habitación, una sala más grande o una unidad de vivienda accesoria independiente, una ampliación comienza con su propiedad —su distribución, acceso y requisitos— y con sus objetivos para el espacio.",
      },
      {
        en: "ADU projects are subject to applicable zoning and permitting requirements, which we review with you during planning.",
        es: "Los proyectos de ADU están sujetos a la zonificación y los permisos aplicables, que revisamos con usted durante la planificación.",
      },
    ],
    highlights: [
      {
        title: { en: "Room Additions", es: "Ampliaciones" },
        text: {
          en: "Expand existing living spaces based on property requirements and homeowner goals.",
          es: "Amplíe sus espacios según los requisitos de la propiedad y sus objetivos.",
        },
      },
      {
        title: { en: "Accessory Dwelling Units", es: "Unidades de Vivienda Accesorias" },
        text: {
          en: "Detached or attached living units designed around the property, subject to zoning and permits.",
          es: "Unidades independientes o anexas diseñadas según la propiedad, sujetas a zonificación y permisos.",
        },
      },
      {
        title: { en: "Seamless Integration", es: "Integración Armoniosa" },
        text: {
          en: "Roofing, siding, windows and flooring coordinated so new space fits the existing home.",
          es: "Techos, revestimientos, ventanas y pisos coordinados para que el nuevo espacio armonice con la casa.",
        },
      },
    ],
    process: { steps: gcProcess, proposed: true },
    cta: { en: "Plan Your Addition", es: "Planifique Su Ampliación" },
    estimateType: "home-addition",
    seo: {
      title: { en: "Home Additions & ADU Contractor in Reno, NV", es: "Ampliaciones y ADU en Reno, NV" },
      description: {
        en: "Room additions and accessory dwelling units (ADUs) in Reno and Northern Nevada, planned around your property and applicable permitting requirements.",
        es: "Ampliaciones de habitaciones y unidades de vivienda accesorias (ADU) en Reno y el norte de Nevada, según su propiedad y los permisos aplicables.",
      },
    },
    showcase: true,
    related: ["new-construction", "general-contracting", "home-remodeling"],
  },
  {
    slug: "windows",
    number: "08",
    category: "exterior",
    illustration: "windows",
    title: { en: "Windows & Interior Improvements", es: "Ventanas y Mejoras Interiores" },
    short: {
      en: "Window upgrades and interior improvements designed to improve the functionality and appearance of the home.",
      es: "Mejora de ventanas e interiores para aumentar la funcionalidad y la apariencia del hogar.",
    },
    heroTitle: { en: "Let the Sierra In.", es: "Deje Entrar la Sierra." },
    heroSub: {
      en: "Window upgrades and interior improvements that refresh how a home looks and works.",
      es: "Mejoras de ventanas e interiores que renuevan cómo se ve y funciona su hogar.",
    },
    intro: [
      {
        en: "Windows shape the light, comfort and character of every room. Upgrading them — together with related interior improvements — can refresh how a home looks and how it functions day to day.",
        es: "Las ventanas definen la luz, el confort y el carácter de cada habitación. Mejorarlas, junto con mejoras interiores relacionadas, puede renovar cómo se ve un hogar y cómo funciona en el día a día.",
      },
    ],
    highlights: [
      {
        title: { en: "Window Upgrades", es: "Mejora de Ventanas" },
        text: { en: "Replace or upgrade windows to suit your home and goals.", es: "Reemplace o mejore ventanas según su hogar y objetivos." },
      },
      {
        title: { en: "Interior Improvements", es: "Mejoras Interiores" },
        text: { en: "Coordinated interior work that improves functionality and appearance.", es: "Trabajo interior coordinado que mejora funcionalidad y apariencia." },
      },
      {
        title: { en: "Coordinated Finishes", es: "Acabados Coordinados" },
        text: { en: "Trim, flooring and surrounding finishes handled by the same team.", es: "Molduras, pisos y acabados cercanos a cargo del mismo equipo." },
      },
    ],
    cta: { en: "Discuss Your Window Project", es: "Hablemos de Sus Ventanas" },
    estimateType: "windows",
    seo: {
      title: { en: "Window Upgrades in Reno, NV", es: "Mejora de Ventanas en Reno, NV" },
      description: {
        en: "Window upgrades and interior improvements for homes in Reno and Northern Nevada from High Sierra Innovation. Free consultation and written estimate.",
        es: "Mejora de ventanas e interiores para casas en Reno y el norte de Nevada con High Sierra Innovation. Consulta gratuita y presupuesto por escrito.",
      },
    },
    showcase: true,
    related: ["siding", "home-remodeling", "flooring"],
  },
  {
    slug: "kitchen-remodeling",
    number: "09",
    category: "remodeling",
    image: "/images/projects/kitchen-herringbone-12.webp",
    imageAlt: {
      en: "Kitchen with lit glass-front cabinets, stone backsplash, stainless range and island sink",
      es: "Cocina con gabinetes de vidrio iluminados, salpicadero de piedra, estufa de acero e isla con fregadero",
    },
    title: { en: "Kitchen Remodeling", es: "Remodelación de Cocinas" },
    short: {
      en: "Functional and beautiful kitchen spaces tailored to the homeowner's needs.",
      es: "Cocinas funcionales y hermosas adaptadas a las necesidades del propietario.",
    },
    heroTitle: { en: "The Heart of the Home, Reimagined.", es: "El Corazón del Hogar, Reimaginado." },
    heroSub: {
      en: "Create functional and beautiful kitchen spaces tailored to the way you live.",
      es: "Cocinas funcionales y hermosas, adaptadas a su forma de vivir.",
    },
    intro: [
      {
        en: "A kitchen remodel brings together layout, cabinetry, countertops, backsplash, lighting, appliances and flooring. Coordinating them through one team keeps every decision connected — and keeps the project moving.",
        es: "Una remodelación de cocina reúne distribución, gabinetes, cubiertas, salpicadero, iluminación, electrodomésticos y pisos. Coordinarlos con un solo equipo mantiene cada decisión conectada y el proyecto en marcha.",
      },
    ],
    highlights: [
      {
        title: { en: "Layout & Function", es: "Distribución y Función" },
        text: { en: "Plan storage, work zones and islands around how you cook and gather.", es: "Planifique almacenamiento, zonas de trabajo e islas según cómo cocina y convive." },
      },
      {
        title: { en: "Cabinetry & Surfaces", es: "Gabinetes y Superficies" },
        text: { en: "Coordinate cabinets, countertops and backsplash into one cohesive design.", es: "Coordine gabinetes, cubiertas y salpicadero en un diseño coherente." },
      },
      {
        title: { en: "Lighting & Finishes", es: "Iluminación y Acabados" },
        text: { en: "Finish details — lighting, hardware and flooring — that complete the space.", es: "Detalles finales —iluminación, herrajes y pisos— que completan el espacio." },
      },
    ],
    special: "remodel",
    cta: { en: "Plan Your Kitchen Remodel", es: "Planifique Su Cocina" },
    estimateType: "kitchen-remodeling",
    seo: {
      title: { en: "Kitchen Remodeling in Reno, NV", es: "Remodelación de Cocinas en Reno, NV" },
      description: {
        en: "Kitchen remodeling in Reno and Northern Nevada — cabinetry, countertops, lighting and flooring coordinated by High Sierra Innovation.",
        es: "Remodelación de cocinas en Reno y el norte de Nevada: gabinetes, cubiertas, iluminación y pisos coordinados por High Sierra Innovation.",
      },
    },
    related: ["home-remodeling", "flooring", "bathroom-remodeling"],
  },
  {
    slug: "bathroom-remodeling",
    number: "10",
    category: "remodeling",
    image: "/images/projects/bathroom-patterned-tile.webp",
    imageAlt: {
      en: "Bathroom with patterned encaustic-style floor tile, freestanding tub and double vanity",
      es: "Baño con loseta decorativa en el piso, tina independiente y doble lavabo",
    },
    title: { en: "Bathroom Remodeling", es: "Remodelación de Baños" },
    short: {
      en: "Transform bathrooms through coordinated renovation and finish improvements.",
      es: "Transforme sus baños con renovaciones coordinadas y mejores acabados.",
    },
    heroTitle: { en: "Retreats Built for Everyday Life.", es: "Refugios para la Vida Diaria." },
    heroSub: {
      en: "Coordinated bathroom renovation and finish improvements.",
      es: "Renovación coordinada de baños y mejora de acabados.",
    },
    intro: [
      {
        en: "Bathrooms pack tile, plumbing fixtures, vanities, lighting and ventilation into a small footprint. Our team coordinates each element so the finished room is both beautiful and practical.",
        es: "Los baños concentran loseta, accesorios de plomería, lavabos, iluminación y ventilación en un espacio reducido. Nuestro equipo coordina cada elemento para que el resultado sea hermoso y práctico.",
      },
    ],
    highlights: [
      {
        title: { en: "Tile & Surfaces", es: "Loseta y Superficies" },
        text: { en: "Floor and wall tile, stone and finish selections.", es: "Loseta de piso y pared, piedra y selección de acabados." },
      },
      {
        title: { en: "Vanities & Fixtures", es: "Lavabos y Accesorios" },
        text: { en: "Vanities, tubs, showers and fixtures planned around your routine.", es: "Lavabos, tinas, regaderas y accesorios según su rutina." },
      },
      {
        title: { en: "Finish Improvements", es: "Mejora de Acabados" },
        text: { en: "Refreshed finishes that modernize an existing bathroom.", es: "Acabados renovados que modernizan un baño existente." },
      },
    ],
    special: "remodel",
    cta: { en: "Plan Your Bathroom Remodel", es: "Planifique Su Baño" },
    estimateType: "bathroom-remodeling",
    seo: {
      title: { en: "Bathroom Remodeling in Reno, NV", es: "Remodelación de Baños en Reno, NV" },
      description: {
        en: "Bathroom remodeling in Reno and Northern Nevada — tile, vanities, fixtures and finishes coordinated by High Sierra Innovation.",
        es: "Remodelación de baños en Reno y el norte de Nevada: loseta, lavabos, accesorios y acabados coordinados por High Sierra Innovation.",
      },
    },
    related: ["home-remodeling", "kitchen-remodeling", "flooring"],
  },
  {
    slug: "gutters",
    number: "11",
    category: "exterior",
    illustration: "gutters",
    title: { en: "Gutters", es: "Canaletas" },
    short: {
      en: "Gutter installation, maintenance and drainage improvements around the property.",
      es: "Instalación y mantenimiento de canaletas y mejoras de drenaje alrededor de la propiedad.",
    },
    heroTitle: { en: "Water, Directed Away.", es: "El Agua, Lejos de Su Casa." },
    heroSub: {
      en: "Gutter installation, maintenance and drainage improvements.",
      es: "Instalación, mantenimiento de canaletas y mejoras de drenaje.",
    },
    intro: [
      {
        en: "Snowmelt and storm runoff need somewhere to go. Gutters and downspouts collect water from the roof and direct it away from the building, which helps protect siding, foundations and landscaping.",
        es: "El deshielo y el agua de tormenta necesitan un camino. Las canaletas y bajantes recogen el agua del techo y la alejan del edificio, lo que ayuda a proteger revestimientos, cimientos y jardines.",
      },
    ],
    groups: [
      {
        id: "gutters",
        title: { en: "Gutter Services", es: "Servicios de Canaletas" },
        items: [
          { en: "Gutter installation", es: "Instalación de canaletas" },
          { en: "Gutter maintenance", es: "Mantenimiento de canaletas" },
          { en: "Drainage improvements", es: "Mejoras de drenaje" },
          { en: "Water management around the property", es: "Manejo del agua alrededor de la propiedad" },
        ],
      },
    ],
    cta: { en: "Request a Gutter Estimate", es: "Solicite un Presupuesto de Canaletas" },
    estimateType: "gutters",
    seo: {
      title: { en: "Gutter Installation in Reno, NV", es: "Instalación de Canaletas en Reno, NV" },
      description: {
        en: "Gutter installation, maintenance and drainage improvements for Reno and Northern Nevada properties from High Sierra Innovation.",
        es: "Instalación, mantenimiento de canaletas y mejoras de drenaje en Reno y el norte de Nevada con High Sierra Innovation.",
      },
    },
    related: ["roofing", "siding", "windows"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

/** Mega menu structure — labels map to service pages and anchors. */
export const megaMenu: { group: ServiceCategory; items: { label: L; path: string }[] }[] = [
  {
    group: "construction",
    items: [
      { label: { en: "General Contracting", es: "Contratista General" }, path: "/services/general-contracting" },
      { label: { en: "New Construction", es: "Construcción Nueva" }, path: "/services/new-construction" },
      { label: { en: "Home Additions & ADUs", es: "Ampliaciones y ADU" }, path: "/services/home-additions-adu" },
      { label: { en: "Site Preparation & Framing", es: "Preparación del Sitio y Estructura" }, path: "/services/new-construction#site-prep" },
    ],
  },
  {
    group: "remodeling",
    items: [
      { label: { en: "Whole Home Remodeling", es: "Remodelación Completa" }, path: "/services/home-remodeling" },
      { label: { en: "Kitchen Remodeling", es: "Remodelación de Cocinas" }, path: "/services/kitchen-remodeling" },
      { label: { en: "Bathroom Remodeling", es: "Remodelación de Baños" }, path: "/services/bathroom-remodeling" },
      { label: { en: "Living Room Remodeling", es: "Remodelación de Salas" }, path: "/services/home-remodeling#living" },
      { label: { en: "Custom Spaces", es: "Espacios Personalizados" }, path: "/services/home-remodeling#custom" },
    ],
  },
  {
    group: "exterior",
    items: [
      { label: { en: "Residential Roofing", es: "Techos Residenciales" }, path: "/services/roofing#residential" },
      { label: { en: "Commercial Roofing", es: "Techos Comerciales" }, path: "/services/roofing#commercial" },
      { label: { en: "Roof Repairs", es: "Reparación de Techos" }, path: "/services/roofing#repairs" },
      { label: { en: "Gutters", es: "Canaletas" }, path: "/services/gutters" },
      { label: { en: "Siding", es: "Revestimientos" }, path: "/services/siding" },
      { label: { en: "Windows", es: "Ventanas" }, path: "/services/windows" },
    ],
  },
  {
    group: "flooring",
    items: [
      { label: { en: "Luxury Vinyl Plank", es: "Vinil de Lujo en Tablones" }, path: "/services/flooring#lvp" },
      { label: { en: "Luxury Vinyl Tile", es: "Vinil de Lujo en Losetas" }, path: "/services/flooring#lvp" },
      { label: { en: "Hardwood", es: "Madera" }, path: "/services/flooring#materials" },
      { label: { en: "Tile & Stone", es: "Loseta y Piedra" }, path: "/services/flooring#materials" },
      { label: { en: "Carpet", es: "Alfombra" }, path: "/services/flooring#materials" },
      { label: { en: "Flooring Removal & Installation", es: "Retiro e Instalación de Pisos" }, path: "/services/flooring#process" },
    ],
  },
];
