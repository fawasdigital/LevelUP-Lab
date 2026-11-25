import Link from "next/link";
import { areaLabel, siteConfig } from "@/lib/config";
import { navLinks } from "@/lib/content";
import { WhatsAppLink } from "@/components/ContactLinks";
import { InstagramIcon } from "@/components/Icons";
import { LogoMark } from "@/components/Logo";

const footerLink = "inline-flex min-h-11 items-center text-navy hover:underline";

export function Footer() {
  return (
    <footer className="bg-white text-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <Link href="/" className="inline-flex items-center gap-2 text-navy">
            <LogoMark className="h-7 w-7" />
            <span className="font-display text-sm font-medium tracking-tight">LevelUP Lab</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Chip-level MacBook, laptop, and PC repair. Workshop in Dubai, service across Dubai.
          </p>
        </div>

        <div>
          <p className="text-xs text-muted">On this page</p>
          <ul className="mt-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={footerLink}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#faq" className={footerLink}>
                FAQ
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs text-muted">Contact</p>
          <ul className="mt-2">
            <li>
              <WhatsAppLink className={footerLink}>WhatsApp Now</WhatsAppLink>
            </li>
            <li>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={`${footerLink} gap-2`}
              >
                <InstagramIcon className="h-4 w-4" />
                Instagram
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs text-muted">Visit</p>
          <p className="mt-4 text-sm leading-relaxed text-navy">{areaLabel()}</p>
          <p className="mt-1 text-sm leading-relaxed">Service available across Dubai.</p>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 pt-5 pb-28 text-xs sm:px-6 md:pb-24">
          © 2026 LevelUP Lab. Dubai, UAE.
        </p>
      </div>
    </footer>
  );
}
