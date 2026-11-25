import Image from "next/image";
import { whatsappMessages } from "@/lib/config";
import { btnPrimary, btnSecondary, WhatsAppLink } from "@/components/ContactLinks";
import { WhatsAppIcon } from "@/components/Icons";

const proof = [
  { value: "5 years", label: "in the UAE" },
  { value: "1000+", label: "laptops repaired" },
  { value: "Free", label: "diagnosis" },
] as const;

export function Hero() {
  return (
    <section className="bg-white" aria-labelledby="hero-title">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-8 pb-4 sm:px-6 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pt-16 lg:pb-6">
        <div>
          <p className="text-sm font-semibold tracking-[0.16em] text-brand uppercase">
            Chip-level repair in Dubai
          </p>
          <h1
            id="hero-title"
            className="mt-4 max-w-xl font-display text-4xl leading-[1.05] font-semibold tracking-[-0.04em] text-balance text-navy sm:text-6xl"
          >
            Laptop Dead? We Fix What Others Can't.
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-pretty text-muted sm:text-xl">
            Expert chip-level repair for MacBooks, Windows and gaming laptops. Fix motherboard
            issues, liquid damage and more with free diagnosis.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppLink
              className={`${btnPrimary} w-full sm:w-auto`}
              message={whatsappMessages.diagnosis}
            >
              Book a Free Diagnosis
            </WhatsAppLink>
            <WhatsAppLink className={`${btnSecondary} w-full sm:w-auto`}>
              <WhatsAppIcon />
              WhatsApp Us
            </WhatsAppLink>
          </div>
          <ul className="mt-8 grid max-w-lg grid-cols-3 gap-3 border-t border-line pt-6">
            {proof.map((item) => (
              <li key={item.value}>
                <p className="font-display text-xl font-semibold tracking-tight text-navy sm:text-2xl">
                  {item.value}
                </p>
                <p className="mt-1 text-xs text-muted sm:text-sm">{item.label}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <Image
            src="/hero-board.jpg"
            alt="Close-up of a laptop logic board under a hot-air rework tool, with tweezers on the bench"
            width={1152}
            height={864}
            sizes="(min-width: 1024px) 46vw, 100vw"
            loading="eager"
            className="aspect-[4/3] h-auto w-full rounded-[2rem] object-cover shadow-[0_40px_80px_-48px_rgba(29,29,31,0.85)] ring-1 ring-black/5"
          />
        </div>
      </div>
    </section>
  );
}
