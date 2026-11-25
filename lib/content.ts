import { areaLabel } from "@/lib/config";

export const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "How it works" },
] as const;

export type ServiceIconName =
  | "chip"
  | "board"
  | "drop"
  | "drive"
  | "gpu"
  | "parts";

export type Service = {
  title: string;
  body: string;
  icon: ServiceIconName;
};

export const services: Service[] = [
  {
    title: "MacBook logic board / chip-level repair",
    body: "Chip-level MacBook repair in Dubai for logic boards with no power, no image, or a fault after liquid or a drop.",
    icon: "chip",
  },
  {
    title: "Laptop motherboard repair (no power, no display)",
    body: "Laptop motherboard repair across Dubai when a machine does not turn on or does not show a picture. We diagnose the board at the Dubai workshop.",
    icon: "board",
  },
  {
    title: "Water damage and liquid recovery",
    body: "Water damage laptop repair in Dubai. We open the machine, check for corrosion, and tell you what can still be saved.",
    icon: "drop",
  },
  {
    title: "Data recovery, SSD/HDD and upgrades",
    body: "Data recovery in Dubai from SSDs and hard drives, plus storage and memory upgrades when the laptop is worth keeping.",
    icon: "drive",
  },
  {
    title: "PC / gaming rig repair and GPU reballing",
    body: "Desktop and gaming PC repair, including GPU reballing when the graphics card is the failed part.",
    icon: "gpu",
  },
  {
    title: "Screen, battery and keyboard replacement",
    body: "Screens, batteries, and keyboards for MacBooks and laptops when the part itself has failed.",
    icon: "parts",
  },
];

export const problems = [
  {
    title: "No power",
    body: "The machine does not turn on, charge, or show any sign of life.",
  },
  {
    title: "No display",
    body: "It seems to start, but the screen stays black.",
  },
  {
    title: "Liquid damage",
    body: "A spill or a wash. We open it and tell you what can still be saved.",
  },
  {
    title: "Logic board fault",
    body: "A MacBook or laptop board that needs chip-level repair.",
  },
  {
    title: "Data recovery",
    body: "Files on an SSD or hard drive you still need, even if the laptop will not boot.",
  },
  {
    title: "Gaming PC or GPU",
    body: "A desktop or graphics card that has failed, including GPU reballing.",
  },
] as const;

export const steps: {
  title: string;
  body: string;
}[] = [
  {
    title: "Message us on WhatsApp",
    body: "Send the model and what the machine is doing: no power, no display, liquid, or something else.",
  },
  {
    title: "Free diagnosis",
    body: "We inspect the machine at the workshop and explain the fault before any repair.",
  },
  {
    title: "Repair",
    body: "We do the work we agreed, including chip-level repair when the board is the problem.",
  },
  {
    title: "Pick up",
    body: "Collect the machine from the workshop in Dubai.",
  },
];

export const reasons = [
  {
    title: "Chip-level board repair",
    body: "MacBook and laptop faults often sit on the logic board. LevelUP Lab repairs those boards at chip level, which is the work this bench is built for.",
  },
  {
    title: "Five years in the UAE",
    body: "Five years repairing machines in the UAE, and more than 1,000 laptops brought back to life.",
  },
  {
    title: "A clear diagnosis",
    body: "We explain the fault we found and the work we recommend before the repair goes ahead.",
  },
];

export const audiences: {
  title: string;
  body: string;
}[] = [
  {
    title: "Individuals",
    body: "Personal MacBooks and laptops that have died and are still worth saving.",
  },
  {
    title: "Gamers and PC builders",
    body: "Gaming rigs and custom PCs, including GPU faults that need reballing.",
  },
  {
    title: "Businesses and offices",
    body: "Office laptops that staff can no longer use. We diagnose and repair them at the workshop.",
  },
];

export const reviews: {
  name: string;
  quote: string;
  photo: string;
}[] = [
  {
    name: "RD the Filmer",
    photo: "/reviews/rd.jpg",
    quote:
      "My MacBook died in the middle of a project. LevelUP Lab found the fault, explained it clearly, and brought the machine back.",
  },
  {
    name: "Koya Rahi",
    photo: "/reviews/koya-m.jpg",
    quote:
      "The laptop would not turn on. Diagnosis was free, they repaired the board, and they told me what was wrong before the work started.",
  },
  {
    name: "Sufail CR",
    photo: "/reviews/sufail.jpg",
    quote:
      "The screen stayed black. They showed me the fault first, then repaired it. The laptop is working again.",
  },
  {
    name: "Saali",
    photo: "/reviews/saali-m.jpg",
    quote:
      "Liquid got into the laptop. They opened it, told me what could still be saved, and only repaired it after I agreed.",
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

export function getFaqs(): FaqItem[] {
  const where = `The workshop is in ${areaLabel()}. Service is available across Dubai.`;

  return [
    {
      question: "Do you repair MacBook logic boards at chip level in Dubai?",
      answer:
        "Yes. LevelUP Lab does chip-level MacBook repair at the workshop in Dubai. That includes logic boards with no power, no display, or damage after a spill.",
    },
    {
      question: "Can you repair a laptop motherboard with no power or no display?",
      answer:
        "Yes. Laptop motherboard repair in Dubai is everyday work here. We confirm the fault during diagnosis and explain it before any repair.",
    },
    {
      question: "Can you repair a laptop after water damage?",
      answer:
        "We take liquid-damaged MacBooks and laptops for water damage laptop repair in Dubai. What can be saved depends on the liquid and how long it was left. We will tell you after we inspect the machine.",
    },
    {
      question: "Do you offer data recovery in Dubai?",
      answer:
        "Yes. We do data recovery in Dubai from SSDs and hard drives, and we can upgrade storage or memory when you are keeping the machine. Whether the files come back depends on the condition of the drive.",
    },
    {
      question: "Where is the workshop, and how do I start?",
      answer: `${where} WhatsApp us to start. Diagnosis is free.`,
    },
    {
      question: "How long does a repair take?",
      answer:
        "Repair time depends on the fault. We confirm it after diagnosis, because a board repair and a screen replacement take different amounts of work.",
    },
  ];
}
