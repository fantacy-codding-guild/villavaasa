import Image from "next/image";
import Link from "next/link";
import MobileMenu from "./MobileMenu";
import { resortAddress, resortEmail, resortPhone, resortPhoneHref } from "@/data/resort";

const nav = [
  ["Rooms", "/rooms"],
  ["Dining", "/dining"],
  ["Day Out", "/day-out"],
  ["Gallery", "/gallery"],
  ["Location", "/#location"],
  ["Policies", "/policies"],
  ["FAQ", "/faq"],
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/30 bg-sapphire/95 px-4 py-2 text-ivory sm:px-10">
      <div className="flex items-center justify-between gap-3">
        <Link href="/" className="shrink-0">
          <Image src="/img/logo-light.webp" alt="Villa Vaasa" width={92} height={64} quality={80} loading="eager" className="h-14 w-auto lg:h-16" />
        </Link>
        <nav className="hidden gap-6 whitespace-nowrap text-sm tracking-wider lg:flex xl:gap-7">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className="transition-colors hover:text-gold">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <Link href="/book" className="whitespace-nowrap rounded-full border border-gold px-3 py-2 text-sm transition duration-500 hover:bg-gold hover:text-sapphire sm:px-5 sm:tracking-wider">
            Book Now
          </Link>
          <MobileMenu nav={nav} />
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-sapphire px-5 py-10 text-center text-sm text-ivory/70">
      <Image src="/img/logo-light.webp" alt="Villa Vaasa" width={220} height={153} quality={75} className="mx-auto mb-5" />
      <p className="mb-1">{resortAddress}</p>
      <p className="mb-4">
        <a href={resortPhoneHref} className="hover:text-gold">{resortPhone}</a> ·{" "}
        <a href={`mailto:${resortEmail}`} className="hover:text-gold">{resortEmail}</a>
      </p>
      <p className="mb-3 flex flex-wrap justify-center gap-x-5 gap-y-2">
        <Link href="/policies" className="hover:text-gold">Guest Rules</Link>
        <Link href="/privacy" className="hover:text-gold">Privacy</Link>
        <Link href="/rooms" className="hover:text-gold">Rooms</Link>
        <Link href="/dining" className="hover:text-gold">Dining</Link>
        <Link href="/day-out" className="hover:text-gold">Day Out</Link>
        <Link href="/gallery" className="hover:text-gold">Gallery</Link>
        <Link href="/faq" className="hover:text-gold">FAQ</Link>
        <Link href="/#contact" className="hover:text-gold">Contact</Link>
      </p>
      <p>© Villa Vaasa, Chikkamagaluru</p>
    </footer>
  );
}
