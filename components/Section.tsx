import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  tone?: "white" | "mist" | "ink";
};

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  tone = "white",
}: SectionProps) {
  const ink = tone === "ink";

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={
        tone === "mist"
          ? "bg-mist"
          : tone === "ink"
            ? "bg-navy"
            : "bg-white"
      }
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <p
          className={`text-sm font-semibold uppercase tracking-[0.14em] ${
            ink ? "text-white/70" : "text-brand"
          }`}
        >
          {eyebrow}
        </p>
        <h2
          id={`${id}-title`}
          className={`mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl ${
            ink ? "text-white" : "text-navy"
          }`}
        >
          {title}
        </h2>
        {intro ? (
          <p
            className={`mt-4 max-w-2xl text-lg leading-relaxed text-pretty ${
              ink ? "text-white/75" : "text-muted"
            }`}
          >
            {intro}
          </p>
        ) : null}
        <div className="mt-10 sm:mt-12">{children}</div>
      </div>
    </section>
  );
}
