import { siteConfig } from "@/lib/config";
import type { FaqItem } from "@/lib/content";

export function businessJsonLd(): Record<string, unknown> {
  const address: Record<string, string> = {
    "@type": "PostalAddress",
    addressLocality: siteConfig.area,
    addressRegion: siteConfig.city,
    addressCountry: siteConfig.countryCode,
  };

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ComputerRepair",
    "@id": `${siteConfig.siteUrl}/#business`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    telephone: `+${siteConfig.phoneE164}`,
    sameAs: [siteConfig.instagram],
    image: `${siteConfig.siteUrl}/workshop.jpg`,
    logo: `${siteConfig.siteUrl}/logo.png`,
    address,
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
  };

  return data;
}

export function faqJsonLd(faqs: FaqItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
