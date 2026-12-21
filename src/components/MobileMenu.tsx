"use client";

import Link from "next/link";
import { useRef } from "react";

// Opens without JavaScript; the script only closes it after a link is tapped.
export default function MobileMenu({ nav }: { nav: string[][] }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => menu.current?.removeAttribute("open");

  return (
    <details ref={menu} className="relative lg:hidden">
      <summary aria-label="Menu" className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-gold/60 text-gold">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </summary>
      <div className="absolute right-0 mt-3 w-44 rounded-xl border border-gold/40 bg-sapphire p-3 shadow-xl">
        {nav.map(([label, href]) => (
          <Link key={href} href={href} onClick={close} className="block rounded-lg px-3 py-2.5 text-sm hover:bg-peacock">
            {label}
          </Link>
        ))}
      </div>
    </details>
  );
}
