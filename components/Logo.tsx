type LogoMarkProps = {
  className?: string;
};

/** Compact mark for the header and footer. The full badge is public/logo.png. */
export function LogoMark({ className = "h-9 w-9" }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={`text-brand ${className}`}
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="16" fill="currentColor" />
      <rect
        x="7.2"
        y="6.4"
        width="17.6"
        height="11.4"
        rx="1.6"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.6"
      />
      <path
        d="M16 14.6V9.2M13.5 11.6 16 9l2.5 2.6"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="5.6"
        y="19.4"
        width="20.8"
        height="4.4"
        rx="1.4"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.6"
      />
    </svg>
  );
}
