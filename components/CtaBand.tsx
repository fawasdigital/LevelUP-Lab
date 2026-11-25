import { btnOnBrand, WhatsAppLink } from "@/components/ContactLinks";

export function CtaBand() {
  return (
    <section className="bg-white" aria-labelledby="cta-title">
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="flex flex-col items-start gap-6 rounded-[2rem] bg-brand px-6 py-14 text-left shadow-[0_18px_40px_-28px_rgba(31,63,153,0.55)] sm:items-center sm:px-12 sm:py-20 sm:text-center">
          <div className="max-w-3xl">
            <h2
              id="cta-title"
              className="font-display text-4xl font-semibold tracking-[-0.03em] text-balance text-white sm:text-6xl"
            >
              Tell us the model and what the machine is doing.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-pretty text-white/85">
              WhatsApp us to start. Diagnosis is free, and we confirm the fault before any repair.
            </p>
          </div>
          <WhatsAppLink className={`${btnOnBrand} w-full sm:w-auto`}>
            Fix My Laptop
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
