import { problems } from "@/lib/content";
import { Section } from "@/components/Section";

export function Problems() {
  return (
    <Section
      id="problems"
      eyebrow="Common faults"
      title="Tell us what the machine is doing"
      intro="Most machines that come in have one of these faults. If yours is different, send the symptoms anyway."
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {problems.map((problem) => (
          <li key={problem.title} className="rounded-2xl border border-line p-6">
            <h3 className="font-display text-xl font-semibold text-navy">{problem.title}</h3>
            <p className="mt-2 leading-relaxed text-pretty text-muted">{problem.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
