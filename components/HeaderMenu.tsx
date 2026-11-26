"use client";

import { useEffect, useId, useRef, useState } from "react";
import { navLinks } from "@/lib/content";

export function HeaderMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-label="Page menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full text-navy hover:bg-mist"
      >
        <span className="flex flex-col items-center gap-[3px]" aria-hidden="true">
          <span className="h-[3px] w-[3px] rounded-full bg-current" />
          <span className="h-[3px] w-[3px] rounded-full bg-current" />
          <span className="h-[3px] w-[3px] rounded-full bg-current" />
        </span>
      </button>
      {open ? (
        <nav
          id={menuId}
          aria-label="On this page"
          className="absolute end-0 top-12 z-50 min-w-44 rounded-2xl border border-line bg-white p-1.5 shadow-[0_18px_40px_-24px_rgba(29,29,31,0.55)]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-2.5 text-sm font-medium text-navy hover:bg-mist"
            >
              {link.label}
            </a>
          ))}
        </nav>
      ) : null}
    </div>
  );
}
