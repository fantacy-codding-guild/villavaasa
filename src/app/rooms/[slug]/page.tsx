import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PhotoGrid from "@/components/PhotoGrid";
import Reveal from "@/components/Reveal";
import TourFrame from "@/components/TourFrame";
import { Footer, Header } from "@/components/Shell";
import { Ornament } from "@/components/ui";
import { BREAKFAST, CHECK_IN, CHECK_OUT, EXTRA_BED, getRoom, inr, rooms, whatsAppEnquiry } from "@/data/resort";

export function generateStaticParams() {
  return rooms.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/rooms/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoom(slug);
  return room
    ? { title: `${room.name} | Villa Vaasa`, description: `${room.name}, ${room.type} room: ${room.desc}. ${room.guests} guests, ${room.beds}. ${BREAKFAST}. ${room.block}, Villa Vaasa, Chikkamagaluru.` }
    : {};
}

export default async function RoomPage({ params }: PageProps<"/rooms/[slug]">) {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) notFound();

  return (
    <>
      <Header />
      <main className="bg-ivory pt-28">
        <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-10">
          <Link href="/rooms" className="text-sm text-bronze hover:underline">← All rooms</Link>
          <Reveal className="mt-6 text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-bronze">{room.type} Room · {room.block}</p>
            <h1 className="mt-3 font-serif text-3xl tracking-wide text-sapphire sm:text-5xl">{room.name}</h1>
            <div className="mt-5"><Ornament /></div>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-sapphire/75">{room.desc}</p>
          </Reveal>

          {/* The room's own 360° tour, near the top so guests see it first. */}
          <div id="tour" className="mt-10 scroll-mt-24">
            <p className="mb-4 text-center font-serif text-2xl tracking-wide text-sapphire">{room.tourUrl ? `${room.name} in 360°` : "Villa Vaasa in 360°"}</p>
            <TourFrame url={room.tourUrl} poster={room.photos[0]} preload />
          </div>

          <div className="mt-10">
            <PhotoGrid featureFirst photos={room.photos.map((src, i) => ({ src, alt: `${room.name}, photo ${i + 1}` }))} />
            {room.photoNote && <p className="mt-4 text-center text-sm text-sapphire/75">{room.photoNote}</p>}
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-[1fr_320px]">
            <div className="text-sapphire/80">
              <h2 className="mb-3 font-serif text-3xl text-sapphire">About this room</h2>
              <p className="leading-8">{room.desc}.</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {[`${room.guests} guests`, room.beds, room.bath, BREAKFAST].map((fact) => (
                  <li key={fact} className="flex items-center gap-2"><span className="text-gold">✦</span>{fact}</li>
                ))}
              </ul>
              <p className="mt-4 leading-8">Every room can comfortably accommodate one extra bed at {inr(EXTRA_BED)} + GST.</p>
              <p className="mt-4 leading-8">
                Bright, spacious interiors feature contemporary furnishings, warm wooden accents, natural light,
                comfortable seating and views of the surrounding greenery or lake.
              </p>
            </div>
            <aside className="h-fit rounded-2xl border border-gold/50 bg-sapphire p-6 text-ivory">
              <p className="text-xs uppercase tracking-widest text-gold">Tariff</p>
              <p className="mt-2 font-serif text-4xl text-gold">{inr(room.price)}</p>
              <p className="text-sm text-ivory/70">+ GST · {BREAKFAST.toLowerCase()} · subject to availability</p>
              <p className="mt-3 text-sm text-ivory/85">Check-in from {CHECK_IN}<br />Check-out by {CHECK_OUT}</p>
              <Link href={`/book?room=${room.slug}`} className="mt-6 block rounded-full bg-gold py-3 text-center text-sm font-medium tracking-wider text-sapphire transition duration-500 hover:bg-ivory">
                Book this room
              </Link>
              <a href={whatsAppEnquiry(room.name)} target="_blank" rel="noopener noreferrer" className="mt-3 block rounded-full border border-gold py-3 text-center text-sm tracking-wider text-gold transition duration-500 hover:bg-ivory hover:text-sapphire">
                Enquire on WhatsApp
              </a>
            </aside>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
