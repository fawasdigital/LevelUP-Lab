import Image from "next/image";
import { ActionButtons } from "@/components/ContactLinks";
import { audiences } from "@/lib/content";

const audienceMarks = [
  {
    icon: "person",
    tile: "bg-brand text-white",
    image: "/audience-individuals.jpg",
    alt: "A silver laptop open on a desk beside repair tools",
    width: 920,
    height: 590,
  },
  {
    icon: "chip",
    tile: "bg-navy text-white",
    image: "/audience-gamers.jpg",
    alt: "A gaming desk with a monitor, RGB keyboard, and a lit PC tower",
    width: 1024,
    height: 682,
  },
  {
    icon: "office",
    tile: "bg-mist text-brand",
    image: "/audience-offices.jpg",
    alt: "Three closed laptops on a white office desk",
    width: 1024,
    height: 576,
  },
] as const;

export function WhoWeHelp() {
  return (
    <section id="who" aria-labelledby="who-title" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-16 sm:px-6 sm:pt-16 sm:pb-24">
        <h2
          id="who-title"
          className="max-w-xl font-display text-3xl font-semibold tracking-[-0.03em] text-navy sm:text-5xl"
        >
          Repair for the way you use the machine
        </h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {audiences.map((audience, index) => {
            const mark = audienceMarks[index];
            return (
              <li
                key={audience.title}
                className="overflow-hidden rounded-[2rem] bg-white shadow-[0_18px_40px_-32px_rgba(29,29,31,0.4)] ring-1 ring-black/5"
              >
                <Image
                  src={mark.image}
                  alt={mark.alt}
                  width={mark.width}
                  height={mark.height}
                  className="aspect-[3/2] h-auto w-full object-cover"
                />
                <div className="p-8">
                <div className="flex items-center justify-between">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${mark.tile}`}>
                    <AudienceIcon name={mark.icon} />
                  </span>
                  <span className="font-display text-sm font-semibold tracking-[0.16em] text-brand">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-8 font-display text-2xl font-semibold text-navy">{audience.title}</h3>
                <p className="mt-3 leading-relaxed text-pretty text-muted">{audience.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-10 rounded-[2rem] bg-white p-6 shadow-[0_18px_40px_-32px_rgba(29,29,31,0.4)] ring-1 ring-black/5 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-8">
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight text-navy">
              Not sure which repair it is?
            </p>
            <p className="mt-2 max-w-xl text-muted">
              Send the model and what the machine is doing. Diagnosis is free.
            </p>
          </div>
          <ActionButtons className="mt-5 sm:mt-0 sm:shrink-0" />
        </div>
      </div>
    </section>
  );
}

function AudienceIcon({ name }: { name: (typeof audienceMarks)[number]["icon"] }) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-6 w-6",
    "aria-hidden": true as const,
  };

  if (name === "person") {
    return (
      <svg {...props}>
        <circle cx="12" cy="8" r="3.2" />
        <path d="M5.5 19.2c.8-3 3.2-4.5 6.5-4.5s5.7 1.5 6.5 4.5" />
      </svg>
    );
  }

  if (name === "chip") {
    return (
      <svg {...props}>
        <path d="M7.2 9.5h9.6a2.7 2.7 0 0 1 2.7 2.9 3 3 0 0 1-1.9 2.8l-.5 1.3a1.4 1.4 0 0 1-1.3.9H8.2a1.4 1.4 0 0 1-1.3-.9l-.5-1.3a3 3 0 0 1-1.9-2.8 2.7 2.7 0 0 1 2.7-2.9Z" />
        <path d="M8.4 13h2.4M9.6 11.8v2.4M15.2 12.4h.01M16.5 13.7h.01" />
      </svg>
    );
  }

  return (
    <svg {...props}>
      <path d="M4 20.5V6.5A1.5 1.5 0 0 1 5.5 5h8A1.5 1.5 0 0 1 15 6.5V20.5" />
      <path d="M15 10.5h3.5A1.5 1.5 0 0 1 20 12v8.5" />
      <path d="M7.5 8.5h4M7.5 12h4M7.5 15.5h4" />
    </svg>
  );
}
