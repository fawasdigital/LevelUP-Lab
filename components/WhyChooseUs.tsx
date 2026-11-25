import { reasons } from "@/lib/content";

export function WhyChooseUs() {
  return (
    <section id="why" aria-labelledby="why-title" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <h2
          id="why-title"
          className="max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] text-navy sm:text-5xl"
        >
          Why machines come to LevelUP Lab
        </h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {reasons.map((reason, index) => (
            <li
              key={reason.title}
              className="rounded-3xl border border-line bg-white p-6 shadow-[0_18px_40px_-32px_rgba(29,29,31,0.45)] sm:p-8"
            >
              <span className="font-display text-sm font-semibold tracking-[0.14em] text-brand">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-navy">{reason.title}</h3>
              <p className="mt-3 leading-relaxed text-pretty text-muted">{reason.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
