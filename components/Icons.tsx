import type { ServiceIconName } from "@/lib/content";

type IconProps = {
  className?: string;
};

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function PhoneIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M8 3.8H6.2A1.7 1.7 0 0 0 4.5 5.5v.4c0 7.4 6 13.4 13.4 13.4h.4a1.7 1.7 0 0 0 1.7-1.7V15.8l-3.1-1.3-1.5 1.5a11.2 11.2 0 0 1-5.6-5.6l1.5-1.5L8 3.8Z" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2Zm5.76 14.15c-.24.68-1.4 1.3-1.94 1.38-.5.07-1.12.1-1.81-.11-.42-.13-.95-.3-1.64-.59-2.88-1.24-4.76-4.14-4.9-4.33-.14-.2-1.16-1.54-1.16-2.94 0-1.4.73-2.09 1-2.37.26-.28.57-.35.76-.35h.55c.17 0 .4-.07.63.48.24.57.82 2 .89 2.14.07.15.12.32.02.51-.1.2-.14.32-.28.49-.14.17-.3.38-.42.51-.14.14-.28.3-.12.57.16.28.7 1.16 1.5 1.88 1.04.92 1.91 1.21 2.18 1.34.28.14.44.12.6-.07.16-.2.7-.81.88-1.09.18-.28.37-.23.62-.14.26.1 1.62.76 1.9.9.28.14.46.21.53.32.07.12.07.68-.17 1.36Z"
      />
    </svg>
  );
}

export function InstagramIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm0 1.8A3.2 3.2 0 0 0 4.8 8v8A3.2 3.2 0 0 0 8 19.2h8a3.2 3.2 0 0 0 3.2-3.2V8A3.2 3.2 0 0 0 16 4.8H8Zm8.35 1.55a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1ZM12 7.6A4.4 4.4 0 1 1 7.6 12 4.4 4.4 0 0 1 12 7.6Zm0 1.8A2.6 2.6 0 1 0 14.6 12 2.6 2.6 0 0 0 12 9.4Z"
      />
    </svg>
  );
}

export function ChevronIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function CheckIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="m5 12.5 4.2 4.2L19 7.5" />
    </svg>
  );
}

export function PinIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" />
      <circle cx="12" cy="11" r="2.2" />
    </svg>
  );
}

export function ClockIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4.5l3 2" />
    </svg>
  );
}

function ChipIcon() {
  return (
    <svg {...base} className="h-6 w-6">
      <rect x="7" y="7" width="10" height="10" rx="1.5" />
      <path d="M9 3.5v3.5M12 3.5v3.5M15 3.5v3.5M9 17v3.5M12 17v3.5M15 17v3.5M3.5 9H7M3.5 12H7M3.5 15H7M17 9h3.5M17 12h3.5M17 15h3.5" />
    </svg>
  );
}

function BoardIcon() {
  return (
    <svg {...base} className="h-6 w-6">
      <rect x="3.5" y="5" width="17" height="14" rx="2" />
      <path d="M7 9h4v3H7zM13 9h4M13 12.5h4M7 15.5h10" />
    </svg>
  );
}

function DropIcon() {
  return (
    <svg {...base} className="h-6 w-6">
      <path d="M12 3.5s5.5 6 5.5 9.4a5.5 5.5 0 0 1-11 0C6.5 9.5 12 3.5 12 3.5Z" />
    </svg>
  );
}

function DriveIcon() {
  return (
    <svg {...base} className="h-6 w-6">
      <rect x="4" y="6" width="16" height="12" rx="2" />
      <path d="M4 10h16M8 14h3" />
    </svg>
  );
}

function GpuIcon() {
  return (
    <svg {...base} className="h-6 w-6">
      <rect x="3" y="6" width="14" height="12" rx="2" />
      <path d="M17 9h2.5a1.5 1.5 0 0 1 1.5 1.5V14a1.5 1.5 0 0 1-1.5 1.5H17" />
      <circle cx="10" cy="12" r="2.4" />
    </svg>
  );
}

function PartsIcon() {
  return (
    <svg {...base} className="h-6 w-6">
      <rect x="4" y="4" width="16" height="11" rx="1.5" />
      <path d="M8 19h8M9 15.5v3.5M15 15.5v3.5" />
    </svg>
  );
}

const serviceIcons = {
  chip: ChipIcon,
  board: BoardIcon,
  drop: DropIcon,
  drive: DriveIcon,
  gpu: GpuIcon,
  parts: PartsIcon,
} as const;

export function ServiceIcon({ name }: { name: ServiceIconName }) {
  const Icon = serviceIcons[name];
  return <Icon />;
}
