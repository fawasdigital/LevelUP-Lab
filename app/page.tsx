import { BrandLogos } from "@/components/BrandLogos";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Services } from "@/components/Services";
import { Spotlight } from "@/components/Spotlight";
import { WhoWeHelp } from "@/components/WhoWeHelp";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { getFaqs } from "@/lib/content";
import { businessJsonLd, faqJsonLd } from "@/lib/jsonld";

export default function Page() {
  const faqs = getFaqs();

  return (
    <>
      <JsonLd data={businessJsonLd()} />
      <JsonLd data={faqJsonLd(faqs)} />
      <main id="main">
        <Hero />
        <BrandLogos />
        <WhyChooseUs />
        <Spotlight />
        <WhoWeHelp />
        <Services />
        <CtaBand />
        <Faq items={faqs} />
      </main>
    </>
  );
}
