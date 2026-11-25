import type { FaqItem } from "@/lib/content";
import { ChevronIcon } from "@/components/Icons";
import { Section } from "@/components/Section";

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title="Questions before you bring a machine in"
      intro="What we repair, where the workshop is, and what happens at diagnosis."
    >
      <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white">
        {items.map((item) => (
          <details key={item.question} className="group px-5 sm:px-6">
            <summary className="flex cursor-pointer items-center justify-between gap-4 py-1">
              <h3 className="py-4 font-display text-base font-semibold text-navy sm:text-lg">
                {item.question}
              </h3>
              <ChevronIcon className="chevron h-5 w-5 shrink-0 text-brand" />
            </summary>
            <p className="max-w-3xl pb-5 leading-relaxed text-pretty text-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
