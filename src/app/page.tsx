import Image, { getImageProps } from "next/image";
import Link from "next/link";
import Feather from "@/components/Feather";
import Reveal from "@/components/Reveal";
import TourFrame from "@/components/TourFrame";
import { Footer, Header } from "@/components/Shell";
import { Ornament, Title } from "@/components/ui";
import {
  CHECK_IN,
  CHECK_OUT,
  dayOut,
  drone,
  experiences,
  facilities,
  fromBengaluru,
  heroMobile,
  homeGallery,
  inr,
  reception,
  resortMapEmbedUrl,
  resortMapsUrl,
  resortPhone,
  resortPhoneHref,
  resortWhatsAppUrl,
  rooms,
} from "@/data/resort";

// Phones get a portrait crop; the wide drone photo would be blurry when stretched to fit.
const heroAlt = "Aerial view of Villa Vaasa resort and lake";
const hero = { alt: heroAlt, fill: true, quality: 60, sizes: "100vw", loading: "eager", fetchPriority: "high" } as const;
const { props: heroWide } = getImageProps({ ...hero, src: drone[0] });
const { props: heroPortrait } = getImageProps({ ...hero, src: heroMobile });

const tile = (i: number) => (i === 0 ? "sm:col-span-2 sm:row-span-2" : "");
const outlineButton = "inline-block rounded-full border border-sapphire px-8 py-3 text-sm tracking-wider text-sapphire transition duration-500 hover:bg-sapphire hover:text-ivory";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* HERO */}
        <section id="top" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-sapphire text-center text-ivory">
          <picture>
            <source media="(orientation: portrait)" srcSet={heroPortrait.srcSet} sizes="100vw" />
            <img {...heroWide} alt={heroAlt} className="object-cover" />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-sapphire/80 via-peacock/55 to-sapphire/85" />
          <Feather className="absolute -left-10 bottom-0 h-[70vh] opacity-30 sm:left-[6%]" />
          <Feather className="absolute -right-10 bottom-0 h-[70vh] -scale-x-100 opacity-30 sm:right-[6%]" delay={0.4} />
          <div className="relative z-10 px-6">
            <p className="mb-5 text-xs uppercase tracking-[0.4em] text-gold">Boutique Resort · Chikkamagaluru</p>
            <h1 className="shimmer font-serif text-[2.6rem] leading-tight tracking-[0.1em] sm:text-7xl lg:text-8xl">Villa Vaasa</h1>
            <p className="mx-auto mt-4 max-w-xl font-accent text-2xl italic text-ivory/90 sm:text-3xl">A beautiful Vaasa for you</p>
            <div className="mt-6 brightness-175"><Ornament /></div>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a href="#tour" className="rounded-full bg-gold px-8 py-3 text-sm font-medium tracking-wider text-sapphire transition duration-500 hover:bg-ivory">Take the Virtual Tour</a>
              <Link href="/rooms" className="rounded-full border border-ivory/60 px-8 py-3 text-sm tracking-wider transition duration-500 hover:border-gold hover:text-gold">Explore Rooms</Link>
            </div>
          </div>
          <a href="#tour" aria-label="Scroll down" className="bob absolute bottom-6 left-1/2 -translate-x-1/2 text-gold">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
          </a>
        </section>

        {/* VIRTUAL TOUR */}
        <section id="tour" className="scroll-mt-16 bg-gradient-to-b from-[#003a47] via-peacock to-[#003a47] px-5 py-24 sm:px-10">
          <Title light eyebrow="Step inside" title="Walk through Villa Vaasa" />
          <Reveal delay={150}><TourFrame /></Reveal>
        </section>

        {/* STORY */}
        <section id="story" className="mx-auto grid max-w-6xl scroll-mt-16 items-center gap-12 px-5 py-24 sm:px-10 md:grid-cols-2">
          <Reveal>
            <p className="mb-3 text-xs uppercase tracking-[0.35em] text-bronze">Our story</p>
            <h2 className="mb-6 font-serif text-4xl text-sapphire sm:text-5xl">Hospitality with Heart</h2>
            <p className="mb-4 leading-8 text-sapphire/80">
              Villa Vaasa is nestled amidst scenic coffee estates in the picturesque landscape of
              Chikkamagaluru. Surrounded by lush greenery and a private lake, the resort brings together
              thoughtful architecture, good food and warm hospitality.
            </p>
            <p className="leading-8 text-sapphire/80">
              More than a destination, it is an invitation to slow down, reconnect and savour the simple
              pleasures of life through personal, authentic and effortlessly elegant experiences.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-gold/50">
              <Image src={reception[0]} alt="Villa Vaasa guest lounge" fill sizes="(min-width:768px) 40vw, 100vw" quality={65} className="object-cover" />
            </div>
          </Reveal>
        </section>

        {/* ROOMS */}
        <section id="rooms" className="bg-gradient-to-b from-ivory to-peacock/10 px-5 py-24 sm:px-10">
          <Title eyebrow="Stay" title="Rooms & Villas" />
          <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {rooms.slice(0, 3).map((r, i) => (
              <Reveal key={r.slug} delay={(i % 3) * 120}>
                <Link href={`/rooms/${r.slug}`} className="group block overflow-hidden rounded-2xl border border-gold/40 bg-white shadow-lg shadow-peacock/10 transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={r.photos[0]} alt={`${r.name} room at Villa Vaasa`} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" quality={60} className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <p className="text-xs uppercase tracking-widest text-bronze">{r.block}</p>
                    <h3 className="mt-1 font-serif text-2xl text-sapphire">{r.name}</h3>
                    <p className="mt-2 min-h-12 text-sm text-sapphire/70">{r.desc}</p>
                    <p className="mt-3 font-serif text-xl text-peacock">{inr(r.price)} <span className="font-sans text-xs text-sapphire/60">+ GST</span></p>
                    <span className="mt-4 inline-block border-b border-bronze pb-0.5 text-sm tracking-wider text-bronze transition group-hover:tracking-[0.2em]">View room →</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/rooms" className={outlineButton}>View all rooms →</Link>
          </div>
        </section>

        {/* EXPERIENCES */}
        <section className="bg-sapphire px-5 py-24 text-ivory sm:px-10">
          <Title light eyebrow="Experiences" title="Life at Villa Vaasa" />
          <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {experiences.map((e, i) => (
              <Reveal key={e.name} delay={(i % 4) * 100}>
                <div className="h-full rounded-xl border border-gold/40 bg-peacock/30 p-6 transition duration-500 hover:border-gold hover:bg-peacock/60">
                  <h3 className="font-serif text-xl text-gold">{e.name}</h3>
                  <p className="mt-2 text-sm text-ivory/80">{e.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mx-auto mt-14 grid max-w-6xl gap-8 text-center sm:grid-cols-3">
            {facilities.map(({ title, items }) => (
              <Reveal key={title}>
                <h3 className="font-serif text-2xl text-gold">{title}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-ivory/85">
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
        </section>

        {/* DINING & DAY OUT */}
        <section className="mx-auto grid max-w-6xl gap-6 px-5 pt-24 sm:px-10 md:grid-cols-2">
          {[
            ["/dining", "Savoury", "Dine with us", "Breakfast, lunch and dinner with North Indian, South Indian, Chinese, Continental and Malnad dishes.", "See the menu →"],
            ["/day-out", "Day Out", "Spend a day at Vaasa", `Pool, games, lake trail and lunch at Savoury, ${dayOut.hours}. From ${inr(dayOut.tariff.reduce((sum, [, adult]) => sum + adult, 0))} + GST per adult.`, "Day Out details →"],
          ].map(([href, eyebrow, title, text, cta], i) => (
            <Reveal key={href} delay={i * 120}>
              <Link href={href} className="group block h-full rounded-2xl border border-gold/50 bg-white p-8 shadow-lg shadow-peacock/10 transition duration-500 hover:-translate-y-1 hover:shadow-2xl">
                <p className="text-xs uppercase tracking-[0.35em] text-bronze">{eyebrow}</p>
                <h2 className="mt-2 font-serif text-3xl text-sapphire">{title}</h2>
                <p className="mt-3 leading-7 text-sapphire/75">{text}</p>
                <span className="mt-5 inline-block border-b border-bronze pb-0.5 text-sm tracking-wider text-bronze transition group-hover:tracking-[0.2em]">{cta}</span>
              </Link>
            </Reveal>
          ))}
        </section>

        {/* GALLERY */}
        <section id="gallery" className="mx-auto max-w-6xl px-5 py-24 sm:px-10">
          <Title eyebrow="Gallery" title="Moments at Vaasa" />
          <div className="grid auto-rows-[160px] gap-3 sm:auto-rows-[200px] sm:grid-cols-4">
            {homeGallery.map(({ src, alt }, i) => (
              <Reveal key={src} delay={(i % 4) * 80} className={`h-full ${tile(i)}`}>
                <div className="relative h-full overflow-hidden rounded-xl border border-gold/30">
                  <Image src={src} alt={alt} fill sizes={i === 0 ? "(min-width:640px) 50vw, 100vw" : "(min-width:640px) 25vw, 100vw"} quality={60} className="object-cover transition duration-700 hover:scale-105" />
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/gallery" className={outlineButton}>View full gallery →</Link>
          </div>
        </section>

        {/* LOCATION */}
        <section id="location" className="scroll-mt-16 bg-peacock px-5 py-24 text-ivory sm:px-10">
          <Title light eyebrow="Find us" title="Chikkamagaluru, Karnataka" />
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
            <Reveal>
              <div className="space-y-3 text-ivory/85">
                <p>Joldal Post, Channagondanahalli</p>
                <p>Joladalu, Chikkamagaluru, Karnataka 577130</p>
                <p>{fromBengaluru}.</p>
                <p>Check-in from {CHECK_IN} · Check-out by {CHECK_OUT}</p>
                <p>Call or WhatsApp us for directions.</p>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <iframe
                src={resortMapEmbedUrl}
                title="Villa Vaasa on Google Maps"
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="aspect-[4/3] w-full rounded-xl border border-gold/50 sm:aspect-video"
              />
              <a href={resortMapsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 block text-center text-sm text-gold underline underline-offset-4">
                Open in Google Maps →
              </a>
            </Reveal>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="px-5 py-24 text-center sm:px-10">
          <Title eyebrow="Reserve" title="Plan your stay" />
          <Reveal>
            <p className="mx-auto mb-3 max-w-lg text-sapphire/75">Send us a booking request with:</p>
            <p className="mx-auto mb-8 max-w-lg text-sm text-sapphire/65">
              Check-in and check-out dates · Number of adults · Number of children and their ages · Preferred room category
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/book" className="inline-block rounded-full bg-gold px-8 py-3 text-sm font-medium tracking-wider text-sapphire transition duration-500 hover:bg-bronze hover:text-ivory">
                Book your stay
              </Link>
              <a href={resortWhatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-sapphire px-8 py-3 text-sm tracking-wider text-ivory transition duration-500 hover:bg-bronze">
                WhatsApp: {resortPhone}
              </a>
              <a href={resortPhoneHref} className={outlineButton}>Call: {resortPhone}</a>
            </div>
            <p className="mt-6 text-xs text-sapphire/55">All tariffs are exclusive of applicable GST and subject to availability.</p>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
