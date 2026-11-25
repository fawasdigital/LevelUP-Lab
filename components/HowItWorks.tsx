import { steps } from "@/lib/content";
import { Section } from "@/components/Section";

export function HowItWorks() {
  return (
    <Section
      id="process"
      eyebrow="How it works"
      title="From the first message to pick up"
      intro="Message us, get a free diagnosis, then collect the machine from the workshop when the repair is done."
      tone="mist"
    >
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.title} className="rounded-2xl bg-white p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand font-display text-base font-semibold text-white">
              {index + 1}
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold text-navy">{step.title}</h3>
            <p className="mt-2 leading-relaxed text-pretty text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
