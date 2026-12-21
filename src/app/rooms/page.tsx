import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Footer, Header } from "@/components/Shell";
import { Title } from "@/components/ui";
import { inr, rooms } from "@/data/resort";

export const metadata: Metadata = {
  title: "Rooms & Villas | Villa Vaasa",
  description: "Explore all rooms and villas at Villa Vaasa, Chikkamagaluru.",
};

export default function RoomsPage() {
  return (
    <>
      <Header />
      <main className="bg-gradient-to-b from-ivory to-peacock/10 px-5 pb-24 pt-36 sm:px-10">
        <Title as="h1" eyebrow="Stay" title="Rooms & Villas" />
        <p className="mx-auto max-w-2xl text-center text-sapphire/75">
          Explore all {rooms.length} rooms across the RR Block, STR Block, Sai Kuteera and Sai Sundara.
        </p>

        <div className="mx-auto mt-12 grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room, index) => (
            <Reveal key={room.slug} delay={(index % 3) * 120}>
              <Link
                href={`/rooms/${room.slug}`}
                className="group block h-full overflow-hidden rounded-2xl border border-gold/40 bg-white shadow-lg shadow-peacock/10 transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={room.photos[0]}
                    alt={`${room.name} room at Villa Vaasa`}
                    fill
                    sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                    quality={60}
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-widest text-bronze">{room.block}</p>
                  <h2 className="mt-1 font-serif text-2xl text-sapphire">{room.name}</h2>
                  <p className="mt-2 min-h-12 text-sm text-sapphire/70">{room.desc}</p>
                  <p className="mt-3 font-serif text-xl text-peacock">
                    {inr(room.price)} <span className="font-sans text-xs text-sapphire/60">+ GST</span>
                  </p>
                  <span className="mt-4 inline-block border-b border-bronze pb-0.5 text-sm tracking-wider text-bronze transition group-hover:tracking-[0.2em]">
                    View room →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
