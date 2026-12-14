import type { L } from "./i18n";

export type ProjectCategory =
  | "new-construction"
  | "remodeling"
  | "kitchens"
  | "bathrooms"
  | "roofing"
  | "siding"
  | "flooring"
  | "custom-spaces"
  | "exterior";

export const projectCategories: { id: "all" | ProjectCategory; label: L }[] = [
  { id: "all", label: { en: "All Projects", es: "Todos" } },
  { id: "new-construction", label: { en: "New Construction", es: "Construcción Nueva" } },
  { id: "remodeling", label: { en: "Remodeling", es: "Remodelación" } },
  { id: "kitchens", label: { en: "Kitchens", es: "Cocinas" } },
  { id: "bathrooms", label: { en: "Bathrooms", es: "Baños" } },
  { id: "roofing", label: { en: "Roofing", es: "Techos" } },
  { id: "siding", label: { en: "Siding", es: "Revestimientos" } },
  { id: "flooring", label: { en: "Flooring", es: "Pisos" } },
  { id: "custom-spaces", label: { en: "Custom Spaces", es: "Espacios Personalizados" } },
  { id: "exterior", label: { en: "Exterior Improvements", es: "Mejoras Exteriores" } },
];

export type ProjectImage = { src: string; w: number; h: number; alt: L };

export type Project = {
  slug: string;
  /** Descriptive working title based on the photographs — replace with the company's preferred name. */
  title: L;
  categories: ProjectCategory[];
  /** Only add once authorized by the company. */
  location?: L;
  /** Only add once confirmed by the company. */
  completed?: string;
  description: L;
  /** Elements visible in the photographs — not a confirmed contract scope. */
  scope: L[];
  images: ProjectImage[];
  beforeAfter?: { before: string; after: string; alt: L }[];
  featured?: boolean;
  detailsConfirmed: boolean;
};

const k = (n: number, w: number, h: number, en: string, es: string): ProjectImage => ({
  src: `/images/projects/kitchen-herringbone-${String(n).padStart(2, "0")}.webp`,
  w,
  h,
  alt: { en, es },
});

export const projects: Project[] = [
  {
    slug: "kitchen-great-room-herringbone",
    title: { en: "Kitchen & Great Room Remodel", es: "Remodelación de Cocina y Estancia" },
    categories: ["remodeling", "kitchens", "flooring", "custom-spaces"],
    description: {
      en: "An open kitchen and great room featuring light oak flooring laid in a herringbone pattern, flat-panel cabinetry with illuminated glass-front uppers, stone countertops with a full-height backsplash and a large working island.",
      es: "Una cocina abierta y estancia con piso de roble claro en patrón de espiga, gabinetes de panel plano con puertas de vidrio iluminadas, cubiertas de piedra con salpicadero completo y una gran isla de trabajo.",
    },
    scope: [
      { en: "Herringbone wood flooring", es: "Piso de madera en espiga" },
      { en: "Custom cabinetry with lit display uppers", es: "Gabinetes con vitrinas iluminadas" },
      { en: "Stone countertops & full-height backsplash", es: "Cubiertas de piedra y salpicadero completo" },
      { en: "Island with undermount workstation sink", es: "Isla con fregadero de trabajo bajo cubierta" },
      { en: "Wood-lined skylight wells", es: "Tragaluces revestidos de madera" },
      { en: "Built-in window bench & storage", es: "Banca y almacenamiento empotrados" },
    ],
    images: [
      k(1, 2000, 858, "Panoramic view of the open kitchen with herringbone floor and island", "Vista panorámica de la cocina abierta con piso en espiga e isla"),
      k(4, 2000, 858, "Kitchen island with stone countertop, dishwasher and brass pulls", "Isla de cocina con cubierta de piedra, lavavajillas y jaladeras de latón"),
      k(12, 858, 2000, "Island, range and lit glass cabinets beneath a skylight well", "Isla, estufa y vitrinas iluminadas bajo un tragaluz"),
      k(2, 2000, 858, "Stainless range hood between illuminated glass-front cabinets", "Campana de acero entre gabinetes de vidrio iluminados"),
      k(6, 858, 2000, "Island with glass pendant lights looking toward the living area", "Isla con lámparas colgantes de vidrio hacia la sala"),
      k(8, 858, 2000, "Island side view with dishwasher and stone countertop", "Vista lateral de la isla con lavavajillas y cubierta de piedra"),
      k(9, 858, 2000, "Workstation sink with drying rack and filtered water faucet", "Fregadero de trabajo con escurridor y grifo de agua filtrada"),
      k(11, 858, 2000, "Island sink with the range and stone backsplash behind", "Fregadero de la isla con la estufa y el salpicadero de piedra"),
      k(3, 858, 2000, "Close-up of the polished stone island countertop", "Detalle de la cubierta de piedra pulida de la isla"),
      k(7, 858, 2000, "Herringbone floor leading to the kitchen and wall ovens", "Piso en espiga hacia la cocina y los hornos empotrados"),
      k(5, 858, 2000, "Skylight well and modern wood door above herringbone flooring", "Tragaluz y puerta moderna de madera sobre piso en espiga"),
      k(10, 858, 2000, "Herringbone white oak flooring in the living area", "Piso de roble blanco en espiga en la sala"),
    ],
    featured: true,
    detailsConfirmed: false,
  },
  {
    slug: "bathroom-patterned-tile",
    title: { en: "Bathroom with Patterned Tile", es: "Baño con Loseta Decorativa" },
    categories: ["remodeling", "bathrooms"],
    description: {
      en: "A bright bathroom with patterned floor tile, a freestanding soaking tub, mosaic accent wall, double vanity and heated towel rack.",
      es: "Un baño luminoso con loseta decorativa en el piso, tina independiente, muro de mosaico, doble lavabo y toallero térmico.",
    },
    scope: [
      { en: "Patterned floor tile", es: "Loseta decorativa en piso" },
      { en: "Freestanding tub", es: "Tina independiente" },
      { en: "Mosaic accent wall & double vanity", es: "Muro de mosaico y doble lavabo" },
    ],
    images: [
      {
        src: "/images/projects/bathroom-patterned-tile.webp",
        w: 580,
        h: 1352,
        alt: {
          en: "Bathroom with patterned tile floor, freestanding tub and double vanity",
          es: "Baño con piso de loseta decorativa, tina independiente y doble lavabo",
        },
      },
    ],
    featured: true,
    detailsConfirmed: false,
  },
  {
    slug: "copper-cupola-slate-roof",
    title: { en: "Copper Cupola & Slate Roof", es: "Cúpula de Cobre y Techo de Pizarra" },
    categories: ["roofing", "exterior", "custom-spaces"],
    description: {
      en: "A handcrafted wood cupola with a standing copper cap, set atop a slate-shingled roof among tall pines.",
      es: "Una cúpula de madera artesanal con remate de cobre, sobre un techo de tejas de pizarra entre altos pinos.",
    },
    scope: [
      { en: "Copper cupola cap", es: "Remate de cobre" },
      { en: "Wood cupola with arched windows", es: "Cúpula de madera con ventanas en arco" },
      { en: "Slate roofing", es: "Techo de pizarra" },
    ],
    images: [
      {
        src: "/images/projects/copper-cupola-slate-roof.webp",
        w: 553,
        h: 1418,
        alt: {
          en: "Copper-capped wood cupola on a slate roof surrounded by pine trees",
          es: "Cúpula de madera con remate de cobre sobre techo de pizarra rodeado de pinos",
        },
      },
    ],
    featured: true,
    detailsConfirmed: false,
  },
  {
    slug: "white-shaker-kitchen",
    title: { en: "White Shaker Kitchen", es: "Cocina Blanca Estilo Shaker" },
    categories: ["remodeling", "kitchens"],
    description: {
      en: "A clean, bright kitchen with white shaker cabinetry, subway tile backsplash, a marble-look island and stainless appliances over dark wood-look flooring.",
      es: "Una cocina limpia y luminosa con gabinetes blancos estilo shaker, salpicadero de azulejo tipo metro, isla con acabado tipo mármol y electrodomésticos de acero sobre piso oscuro.",
    },
    scope: [
      { en: "White shaker cabinetry", es: "Gabinetes blancos estilo shaker" },
      { en: "Subway tile backsplash", es: "Salpicadero de azulejo tipo metro" },
      { en: "Island with marble-look top", es: "Isla con cubierta tipo mármol" },
    ],
    images: [
      {
        src: "/images/projects/kitchen-white-shaker.webp",
        w: 1024,
        h: 768,
        alt: {
          en: "White shaker kitchen with subway tile, stainless range hood and island",
          es: "Cocina blanca shaker con azulejo tipo metro, campana de acero e isla",
        },
      },
    ],
    featured: true,
    detailsConfirmed: false,
  },
  {
    slug: "great-room-plank-flooring",
    title: { en: "Open Kitchen & Plank Flooring", es: "Cocina Abierta y Piso de Tablones" },
    categories: ["flooring", "kitchens", "remodeling"],
    description: {
      en: "A spacious open-plan kitchen and great room finished with gray wood-look plank flooring, white cabinetry and a central island.",
      es: "Una amplia cocina abierta y estancia con piso de tablones gris tipo madera, gabinetes blancos y una isla central.",
    },
    scope: [
      { en: "Wood-look plank flooring", es: "Piso de tablones tipo madera" },
      { en: "White cabinetry & open shelving", es: "Gabinetes blancos y repisas abiertas" },
      { en: "Central island", es: "Isla central" },
    ],
    images: [
      {
        src: "/images/projects/great-room-gray-plank-flooring.webp",
        w: 1024,
        h: 768,
        alt: {
          en: "Open kitchen and great room with gray plank flooring and white cabinets",
          es: "Cocina abierta y estancia con piso de tablones gris y gabinetes blancos",
        },
      },
    ],
    featured: true,
    detailsConfirmed: false,
  },
  {
    slug: "kitchen-granite-island",
    title: { en: "Kitchen with Granite Island", es: "Cocina con Isla de Granito" },
    categories: ["kitchens", "remodeling"],
    description: {
      en: "A warm kitchen with raised-panel wood cabinetry, granite countertops, a center island and built-in wall oven and microwave.",
      es: "Una cocina cálida con gabinetes de madera de panel elevado, cubiertas de granito, isla central y horno y microondas empotrados.",
    },
    scope: [
      { en: "Wood cabinetry", es: "Gabinetes de madera" },
      { en: "Granite countertops & island", es: "Cubiertas e isla de granito" },
      { en: "Built-in oven & microwave tower", es: "Torre de horno y microondas empotrados" },
    ],
    images: [
      {
        src: "/images/projects/kitchen-granite-island.webp",
        w: 768,
        h: 1024,
        alt: {
          en: "Kitchen with wood cabinets, granite island and built-in wall oven",
          es: "Cocina con gabinetes de madera, isla de granito y horno empotrado",
        },
      },
    ],
    detailsConfirmed: false,
  },
  {
    slug: "two-story-framing",
    title: { en: "Two-Story New Construction Framing", es: "Estructura de Construcción Nueva de Dos Pisos" },
    categories: ["new-construction"],
    description: {
      en: "Structural wood framing for a two-story residential new construction project, with roof trusses in place.",
      es: "Estructura de madera para una vivienda nueva de dos pisos, con armaduras de techo colocadas.",
    },
    scope: [
      { en: "Wall framing", es: "Estructura de muros" },
      { en: "Roof trusses", es: "Armaduras de techo" },
    ],
    images: [
      {
        src: "/images/projects/new-construction-framing.webp",
        w: 532,
        h: 413,
        alt: {
          en: "Two-story wood-framed house under construction with roof trusses",
          es: "Casa de dos pisos con estructura de madera en construcción y armaduras de techo",
        },
      },
    ],
    featured: true,
    detailsConfirmed: false,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
