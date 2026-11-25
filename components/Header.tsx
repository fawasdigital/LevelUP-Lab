import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { navLinks } from "@/lib/content";
import { InstagramIcon } from "@/components/Icons";
import { LogoMark } from "@/components/Logo";

export function Header() {
  return (
    <div className="sticky top-0 z-40 px-3 pt-3 sm:px-4">
      <header className="mx-auto flex min-h-14 max-w-6xl flex-wrap items-center gap-x-2 rounded-2xl border border-line bg-white/95 px-3 py-1 shadow-[0_10px_40px_-24px_rgba(0,0,0,0.45)] backdrop-blur sm:flex-nowrap sm:gap-3 sm:px-4 sm:py-0">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <LogoMark className="h-8 w-8 shrink-0" />
          <span className="font-display text-sm font-semibold tracking-tight text-navy">
            LevelUP Lab
          </span>
        </Link>

        <div className="ms-auto flex items-center">
          <nav className="flex items-center" aria-label="On this page">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex h-10 items-center rounded-full px-1.5 text-sm font-medium whitespace-nowrap text-navy hover:bg-mist sm:px-3"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow LevelUP Lab on Instagram"
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-sm font-semibold text-navy hover:bg-mist sm:px-3"
          >
            <InstagramIcon className="h-5 w-5" />
            <span className="hidden sm:inline">Follow</span>
          </a>
        </div>
      </header>
    </div>
  );
}
