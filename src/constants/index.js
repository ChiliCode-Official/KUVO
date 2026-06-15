const base = import.meta.env.BASE_URL;

// ============================================
//  KUVO COLLECTION — 4 piezas de autor
//  Reemplaza los "flavorlists" de Spylt
// ============================================
const collectionList = [
  {
    name: "Noir Perfume",
    category: "Fragancias",
    color: "black",       // usa los assets de Spylt temporalmente
    rotation: "md:rotate-[-8deg] rotate-0",
    price: "$185.000",
  },
  {
    name: "Seda Blossom",
    category: "Accesorios",
    color: "brown",
    rotation: "md:rotate-[8deg] rotate-0",
    price: "$145.000",
  },
  {
    name: "Aura Perla",
    category: "Joyería Fina",
    color: "blue",
    rotation: "md:rotate-[-8deg] rotate-0",
    price: "$380.000",
  },
  {
    name: "Cuero Onyx",
    category: "Marroquinería",
    color: "orange",
    rotation: "md:rotate-[8deg] rotate-0",
    price: "$95.000",
  },
];

// ============================================
//  KUVO CRAFT METRICS — Sección de artesanía
//  Reemplaza "nutrientLists" de Spylt
// ============================================
const craftMetrics = [
  { label: "Pureza",        amount: "100%",  sub: "Certificado" },
  { label: "Oro Rosa",      amount: "18K",   sub: "Certificado" },
  { label: "Hecho a Mano",  amount: "100%",  sub: "Artesanal"   },
  { label: "Ed. Limitada",  amount: "≤ 50",  sub: "Unidades"    },
  { label: "Años Calidad",  amount: "12+",   sub: "Experiencia" },
];

// ============================================
//  KUVO SHOWCASE CARDS — Videos de showcase
//  Reemplaza "cards" de Spylt
//  (usa los videos f1–f7 de Spylt por ahora)
// ============================================
const showcaseCards = [
  {
    src: `${base}videos/f1.mp4`,
    rotation: "rotate-z-[-10deg]",
    name: "Noir Perfume",
    translation: "translate-y-[-5%]",
  },
  {
    src: `${base}videos/f2.mp4`,
    rotation: "rotate-z-[4deg]",
    name: "Seda Blossom",
  },
  {
    src: `${base}videos/f3.mp4`,
    rotation: "rotate-z-[-4deg]",
    name: "Aura Perla",
    translation: "translate-y-[-5%]",
  },
  {
    src: `${base}videos/f4.mp4`,
    rotation: "rotate-z-[4deg]",
    name: "Cuero Onyx",
    translation: "translate-y-[5%]",
  },
  {
    src: `${base}videos/f5.mp4`,
    rotation: "rotate-z-[-10deg]",
    name: "Colección I",
  },
  {
    src: `${base}videos/f6.mp4`,
    rotation: "rotate-z-[4deg]",
    name: "Colección II",
    translation: "translate-y-[5%]",
  },
  {
    src: `${base}videos/f7.mp4`,
    rotation: "rotate-z-[-3deg]",
    name: "Atelier",
    translation: "translate-y-[10%]",
  },
];

// Named exports — backward-compat aliases for existing components
const flavorlists = collectionList;
const nutrientLists = craftMetrics;
const cards = showcaseCards;

export { flavorlists, nutrientLists, cards, collectionList, craftMetrics, showcaseCards };
