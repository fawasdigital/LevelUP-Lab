import Link from "next/link";
import { HeaderMenu } from "@/components/HeaderMenu";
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
          <HeaderMenu />
        </div>
      </header>
    </div>
  );
}
