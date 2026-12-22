import Image from "next/image";
import Link from "next/link";
import { BREAKFAST, inr, type Room } from "@/data/resort";

// One room card, used on the home page and /rooms. The room page opens with the room's 360° tour.
export default function RoomCard({ room, heading: Heading = "h3" }: { room: Room; heading?: "h2" | "h3" }) {
  return (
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
        {room.tourUrl && (
          <span className="absolute left-3 top-3 rounded-full bg-sapphire/85 px-3 py-1 text-xs tracking-wider text-gold backdrop-blur-sm">
            360° Tour
          </span>
        )}
      </div>
      <div className="p-6">
        <p className="text-xs uppercase tracking-widest text-bronze">{room.type} · {room.block}</p>
        <Heading className="mt-1 font-serif text-2xl text-sapphire">{room.name}</Heading>
        <p className="mt-2 min-h-12 text-sm text-sapphire/70">{room.desc}</p>
        <p className="mt-2 text-sm text-sapphire/70">{room.guests} guests · {room.beds}</p>
        <p className="mt-3 font-serif text-xl text-peacock">
          {inr(room.price)} <span className="font-sans text-xs text-sapphire/60">+ GST · {BREAKFAST.toLowerCase()}</span>
        </p>
        <span className="mt-4 inline-block border-b border-bronze pb-0.5 text-sm tracking-wider text-bronze transition group-hover:tracking-[0.2em]">
          {room.tourUrl ? "View room & 360° tour →" : "View room →"}
        </span>
      </div>
    </Link>
  );
}
