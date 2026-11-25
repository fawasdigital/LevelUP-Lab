/**
 * LevelUP Lab site configuration.
 *
 * The phone number lives here only. Every call link and WhatsApp link
 * reads `phoneDisplay` / `phoneE164`. Change both together.
 *
 * Replace before launch:
 * - siteUrl, or set NEXT_PUBLIC_SITE_URL (Vercel production domain is used if unset)
 * - public/logo.png and components/Logo.tsx if the final logo differs
 * - public/workshop.jpg if you have a photo of the real bench
 */

function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (configured) return configured;

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel}`;

  return "https://example.com";
}

export const siteConfig = {
  name: "LevelUP Lab",
  title: "MacBook & Laptop Repair in Dubai | LevelUP Lab",
  description:
    "Chip-level MacBook and laptop repair across Dubai. Logic boards, water damage, data recovery, and PC repair at the LevelUP Lab workshop in Dubai.",
  siteUrl: resolveSiteUrl(),
  phoneDisplay: "+971 543443204",
  phoneE164: "971543443204",
  instagram: "https://www.instagram.com/levelup.lab_",
  area: "Dubai",
  city: "Dubai",
  country: "United Arab Emirates",
  countryCode: "AE",
  workshopImage: "/workshop.jpg",
  workshopImageAlt:
    "LevelUP Lab repair bench with a logic board, microscope, and soldering tools",
};

export const whatsappMessages = {
  default: "Hi LevelUP Lab, I need help with my laptop.",
  diagnosis: "Hi LevelUP Lab, I would like to book a free diagnosis.",
} as const;

export type WhatsAppMessage =
  (typeof whatsappMessages)[keyof typeof whatsappMessages];

export function telHref(): string {
  return `tel:+${siteConfig.phoneE164}`;
}

export function whatsappHref(message: string = whatsappMessages.default): string {
  return `https://wa.me/${siteConfig.phoneE164}?text=${encodeURIComponent(message)}`;
}

export function areaLabel(): string {
  const place = siteConfig.area === siteConfig.city ? siteConfig.city : `${siteConfig.area}, ${siteConfig.city}`;
  return `${place}, ${siteConfig.country}`;
}
