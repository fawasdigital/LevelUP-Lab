import type { ReactNode } from "react";
import { whatsappHref, whatsappMessages } from "@/lib/config";
import { WhatsAppIcon } from "@/components/Icons";

type LinkProps = {
  className?: string;
  children: ReactNode;
  label?: string;
};

export function WhatsAppLink({
  className,
  children,
  label,
  message = whatsappMessages.default,
}: LinkProps & { message?: string }) {
  return (
    <a
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={label}
    >
      {children}
      {label ? null : <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

export const btnPrimary =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-5 text-base font-semibold text-white shadow-[0_12px_28px_-14px_rgba(31,63,153,0.55)] transition-colors hover:bg-brand-dark";

export const btnSecondary =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line bg-white px-5 text-base font-semibold text-navy transition-colors hover:border-brand hover:text-brand";

export const btnOnBrand =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-5 text-base font-semibold text-brand transition-colors hover:bg-mist";

export const textLink =
  "inline-flex min-h-11 items-center font-semibold text-brand hover:underline";

export function ActionButtons({
  className = "",
  whatsappLabel = "WhatsApp Now",
}: {
  className?: string;
  whatsappLabel?: string;
}) {
  return (
    <div className={className}>
      <WhatsAppLink className={`${btnPrimary} w-full sm:w-auto`}>
        <WhatsAppIcon />
        {whatsappLabel}
      </WhatsAppLink>
    </div>
  );
}
