/**
 * Site content. Every section component takes its copy and assets as props,
 * so this file is the single place where the words and image paths live.
 */
import type { SocialIconName } from "@/components/brand/SocialIcon/SocialIcon";
import { asset } from "@/lib/asset";

export interface NavItem {
  label: string;
  href: string;
}

export interface LanguageOption {
  code: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Café", href: "/cafe" },
  { label: "Catering", href: "/catering" },
  { label: "Donate", href: "/donate" },
];

export const LANGUAGES: LanguageOption[] = [
  { code: "en", label: "EN" },
  { code: "fr", label: "FR" },
  { code: "nl", label: "NL" },
  { code: "ua", label: "UA" },
];

export const LINKS = {
  cafe: "/cafe",
  catering: "/catering",
  donate: "/donate",
  privacy: "/privacy",
  legal: "/legal",
} as const;

/* --------------------------------------------------------- Placeholder */

export const COMING_SOON = {
  message: "The site is coming soon...",
};

/* ---------------------------------------------------------------- Home */

export const HOME_HERO = {
  eyebrow: "Ukrainian Solidarity Café ASBL · Brussels",
  title: "Welcome to the Solidarity Café",
  lead:
    "Every Saturday at Le Public, Place du Jeu de Balle. Ukrainian home cooking, cultural events and catering with the surplus going to Ukraine.",
  primaryCta: { label: "Visit the café", href: LINKS.cafe },
  secondaryCta: { label: "Book catering", href: LINKS.catering },
};

export type ProduceKind = "pepper" | "carrot" | "tomato" | "beetroot" | "radish" | "garlic";

export interface ProduceItem {
  kind: ProduceKind;
  src: string;
  width: number;
  height: number;
}

export const PRODUCE: ProduceItem[] = [
  { kind: "pepper", src: asset("/assets/produce/pepper.svg"), width: 185, height: 84 },
  { kind: "carrot", src: asset("/assets/produce/carrot.svg"), width: 191, height: 340 },
  { kind: "tomato", src: asset("/assets/produce/tomato.svg"), width: 129, height: 131 },
  { kind: "beetroot", src: asset("/assets/produce/beetroot.svg"), width: 370, height: 355 },
  { kind: "radish", src: asset("/assets/produce/radish.svg"), width: 118, height: 265 },
  { kind: "garlic", src: asset("/assets/produce/garlic.svg"), width: 92, height: 98 },
];

/* ---------------------------------------------------------------- Café */

export const CAFE_HERO = {
  eyebrow: "Every Saturday at Le Poste",
  title: "Lunch, company and the Marolles brocante outside the door",
  lead: "Place du Jeu de Balle 62, in the middle of the daily flea market. Come at noon, stay as long as you like.",
  primaryCta: { label: "Make a donation", href: LINKS.donate },
  secondaryCta: { label: "Book catering", href: LINKS.catering },
  image: {
    src: asset("/assets/photos/cafe-hero-illustration.png"),
    alt: "A plate of varenyky with fried onion and sour cream",
  },
};

export interface InfoItemContent {
  label: string;
  title: string;
  text: string;
}

export const VISIT_INFO = {
  badges: {
    open: "Open this Saturday",
    hours: "12:00-18:00",
  },
  items: [
    {
      label: "Where",
      title: "Le Poste, Place du Jeu de Balle 62, 1000 Brussels",
      text: "On the square with the everyday brocante, in the Marolles.",
    },
    {
      label: "When",
      title: "Saturdays 12:00-16:00",
      text: "Kitchen stops at 15:30. Catering runs all week.",
    },
    {
      label: "What",
      title: "Ukrainian home cooking, coffee and company",
      text: "Pay what it costs; the surplus goes to verified funds.",
    },
  ] satisfies InfoItemContent[],
  footnote:
    "No booking needed. Cash and card both work. The café is on the ground floor, step-free from the square.",
};

export interface ReasonContent {
  title: string;
  text: string;
  /** When true the description sits before the title. */
  reverse?: boolean;
}

export const REASONS = {
  eyebrow: "What to expect",
  title: "Five reasons people come back",
  image: {
    src: asset("/assets/photos/reasons-center-illustration.png"),
    alt: "Cheburek with salad and pepper relish on a plate",
  },
  left: [
    {
      title: "Taste Ukraine",
      text: "Traditional Ukrainian comfort food, cooked that morning by volunteers.",
    },
    {
      title: "Eat & Discover",
      text: "Something to learn: a workshop, a reading or a conversation in Ukrainian.",
      reverse: true,
    },
  ] satisfies ReasonContent[],
  ornament: { src: asset("/assets/produce/vegys.png"), width: 742, height: 768 },
  right: [
    {
      title: "Support Through Food",
      text: "A place to donate directly, in cash or by transfer.",
      reverse: true,
    },
    {
      title: "Cook & Help",
      text: "A shift to sign up for if you want to help next Saturday.",
    },
  ] satisfies ReasonContent[],
};

export const SUNFLOWER_BANNER = {
  src: asset("/assets/banner/illustration.svg"),
  /** Spin direction and duration per flower, left to right. */
  spins: [
    { direction: "cw", seconds: 34 },
    { direction: "cw", seconds: 34 },
    { direction: "ccw", seconds: 22 },
    { direction: "ccw", seconds: 30 },
    { direction: "cw", seconds: 26 },
    { direction: "ccw", seconds: 40 },
  ] as { direction: "cw" | "ccw"; seconds: number }[],
};

export type GalleryTint = "sand" | "clay" | "wheat";
export type GallerySize = "tall" | "short";

export interface GalleryTileContent {
  src: string;
  alt: string;
  size: GallerySize;
  tint: GalleryTint;
}

export type GalleryColumnContent = [GalleryTileContent, GalleryTileContent];

const photo = (file: string, alt: string, size: GallerySize, tint: GalleryTint): GalleryTileContent => ({
  src: asset(`/assets/photos/${file}`),
  alt,
  size,
  tint,
});

export const GALLERY = {
  eyebrow: "Community gallery",
  title: "Recent Saturdays",
  columns: [
    [photo("queue-at-noon-sm.jpg", "The queue at noon", "tall", "sand"), photo("g-img_3660.jpg", "Guests at the café", "short", "clay")],
    [photo("stretching-dough-sm.jpg", "Stretching dough", "short", "wheat"), photo("g-img_0022.jpg", "A table of guests", "tall", "sand")],
    [photo("folding-varenyky-sm.jpg", "Folding varenyky", "tall", "clay"), photo("g-img_2415.jpg", "Volunteers in the kitchen", "short", "wheat")],
    [photo("tea-coffee-station-sm.jpg", "The tea and coffee station", "short", "sand"), photo("g-img_3769.jpg", "Lunch being served", "tall", "clay")],
    [photo("long-table-sm.jpg", "The long table", "tall", "wheat"), photo("g-img_0119.jpg", "Guests chatting", "short", "sand")],
    [photo("chess-outside-sm.jpg", "Chess outside", "short", "clay"), photo("g-img_3616.jpg", "The square outside", "tall", "wheat")],
    [photo("g-img_4446.jpg", "Plates ready to go", "tall", "sand"), photo("g-img_1628.jpg", "Volunteers together", "short", "clay")],
  ] satisfies GalleryColumnContent[],
};

/* -------------------------------------------------------------- Footer */

export interface FooterColumnContent {
  heading: string;
  lines: string[];
}

export interface SocialLink {
  name: SocialIconName;
  label: string;
  href: string;
}

export const FOOTER = {
  brand: "Solidarity Café",
  statement:
    "Every Saturday at Le Public, Place du Jeu de Balle. Ukrainian home cooking, cultural events and catering with the surplus going to Ukraine.",
  cta: { label: "Book catering", href: LINKS.catering },
  columns: [
    { heading: "Find us", lines: ["Le Poste", "Place du Jeu de Balle 62", "1000 Brussels"] },
    { heading: "Hours", lines: ["Saturdays 12:00–16:00", "Catering: all week"] },
  ] satisfies FooterColumnContent[],
  legal: [
    { label: "Privacy Policy", href: LINKS.privacy },
    { label: "Legal Notice", href: LINKS.legal },
  ],
  copyright: "©2026 Solidarity cafè",
  social: [
    { name: "instagram", label: "Instagram", href: "https://instagram.com" },
    { name: "facebook", label: "Facebook", href: "https://facebook.com" },
    { name: "website", label: "Website", href: "/" },
  ] satisfies SocialLink[],
};
