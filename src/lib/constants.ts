export const BRAND = {
  name: "CACAO NEGRO",
  location: "Santa Marta, Colombia",
  email: "hello@cacaonegro.com",
  tagline: "Colombia. Single Origin. Nothing Else.",
  oneSentence: "The mountain already finished it. We just didn't ruin it.",
} as const;

export const BARS = [
  {
    name: "78%",
    origin: "San Pedro, Sierra Nevada",
    notes: ["Red fruit", "Tobacco", "Long finish"] as readonly string[],
    slug: "78-percent",
  },
  {
    name: "85%",
    origin: "Minca, Sierra Nevada",
    notes: ["Earth", "Dried fig", "Cedar"] as readonly string[],
    slug: "85-percent",
  },
  {
    name: "72%",
    origin: "Palmor, Sierra Nevada",
    notes: ["Honey", "Stone fruit", "Floral"] as readonly string[],
    slug: "72-percent",
  },
  {
    name: "92%",
    origin: "Aracataca, Sierra Nevada",
    notes: ["Char", "Black tea", "Bitter almond"] as readonly string[],
    slug: "92-percent",
    limited: "Once per harvest.",
  },
] as const;

export const PROCESS_STEPS = [
  { num: "01", title: "Roast", time: "22 minutes at 118°C", body: "The shell loosens. The acid rounds." },
  { num: "02", title: "Winnow", time: "One gust of air", body: "Husk lifted. Nib remains. Truth remains." },
  { num: "03", title: "Temper", time: "31.5°C, stone to steel", body: "The crystal lattice aligns. The snap is born." },
] as const;

export const NAV_LINKS = [
  { label: "Origin", href: "#origin" },
  { label: "Process", href: "#process" },
  { label: "Tasting", href: "#tasting" },
  { label: "Craft", href: "#craft" },
  { label: "Shop", href: "#cta" },
] as const;

export const EASINGS = {
  easeOutQuad: [0.25, 0.46, 0.45, 0.94] as const,
  easeInCubic: [0.55, 0.085, 0.68, 0.53] as const,
  easeInOutCubic: [0.645, 0.045, 0.355, 1.0] as const,
  easeOutBack: [0.34, 1.56, 0.64, 1] as const,
};

export const TEMPERING_STOPS = [
  "#0F0A07", // 0%: absolute black
  "#1A100C", // 15%: cáscara
  "#231710", // 35%: fermento
  "#2D1E14", // 55%: tueste
  "#3E2B1F", // 75%: tierra viva
  "#6B4E31", // 90%: warm earth
  "#C8A45C", // 100%: oro mate
] as const;

export const TEMPERING_POSITIONS = [0, 0.15, 0.35, 0.55, 0.75, 0.9, 1.0] as const;
