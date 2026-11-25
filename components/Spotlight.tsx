import Image from "next/image";
import { problems, steps } from "@/lib/content";
import { btnOnBrand, WhatsAppLink } from "@/components/ContactLinks";
import { WhatsAppIcon } from "@/components/Icons";

const faultImages: Record<string, { src: string; alt: string }> = {
  "No power": {
    src: "/faults/no-power-bench.jpg",
    alt: "A closed laptop on a repair bench with the charger connected and no power light",
  },
  "No display": {
    src: "/faults/no-display-bench.jpg",
    alt: "An open laptop with the keyboard lit and a completely black screen",
  },
  "Liquid damage": {
    src: "/faults/liquid-bench.jpg",
    alt: "An opened laptop with liquid on the board during inspection",
  },
  "Logic board fault": {
    src: "/faults/board-bench.jpg",
    alt: "A hot-air rework tool over a chip on a laptop logic board",
  },
  "Data recovery": {
    src: "/faults/data-bench.jpg",
    alt: "An SSD and an opened hard drive connected on a repair mat",
  },
  "Gaming PC or GPU": {
    src: "/faults/gpu-bench.jpg",
    alt: "A graphics card on a repair bench beside a closed gaming laptop",
  },
};

export function Spotlight() {
  return (
    <>
      <section className="bg-white" aria-labelledby="bench-title">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <h2
            id="bench-title"
            className="max-w-xl font-display text-4xl font-semibold tracking-[-0.04em] text-balance text-navy sm:text-6xl"
          >
            Chip-level repair for dead machines.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
            The workshop is in Dubai. Service is available across Dubai.
          </p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-3">
            {problems.map((problem, index) => {
              const photo = faultImages[problem.title];
              return (
                <li
                  key={problem.title}
                  className="overflow-hidden rounded-2xl bg-white shadow-[0_16px_36px_-28px_rgba(29,29,31,0.45)] ring-1 ring-black/5"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={1152}
                    height={768}
                    sizes="(min-width: 640px) 30vw, 100vw"
                    className="aspect-[16/9] h-auto w-full object-cover object-center"
                  />
                  <div className="px-4 py-3.5">
                    <span className="font-display text-[11px] font-semibold tracking-[0.16em] text-brand">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-1 font-display text-base font-semibold tracking-tight text-navy">
                      {problem.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{problem.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="process" aria-labelledby="process-title" className="bg-white">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h2
              id="process-title"
              className="font-display text-3xl font-semibold tracking-[-0.03em] text-navy sm:text-5xl"
            >
              From the first message to pick up.
            </h2>
            <ol className="mt-10">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand font-display text-sm font-semibold text-white">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {index < steps.length - 1 ? (
                      <span className="my-2 w-px flex-1 bg-line" aria-hidden="true" />
                    ) : null}
                  </div>
                  <div className={index < steps.length - 1 ? "pb-8" : ""}>
                    <h3 className="pt-2 font-semibold text-navy">{step.title}</h3>
                    <p className="mt-1 leading-relaxed text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <aside className="rounded-[2rem] bg-navy p-8 text-white sm:p-10 lg:sticky lg:top-28">
            <p className="text-xs font-semibold tracking-[0.16em] text-white/60 uppercase">
              Before any repair
            </p>
            <p className="mt-4 font-display text-5xl font-semibold tracking-[-0.04em]">Free</p>
            <p className="mt-2 text-lg text-white/80">diagnosis before any repair</p>
            <p className="mt-6 leading-relaxed text-white/75">
              We inspect the machine at the workshop and explain the fault before the work goes
              ahead.
            </p>
            <WhatsAppLink className={`${btnOnBrand} mt-8 w-full`}>
              <WhatsAppIcon />
              WhatsApp Now
            </WhatsAppLink>
          </aside>
        </div>
      </section>
    </>
  );
}
