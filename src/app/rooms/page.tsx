import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import RoomCard from "@/components/RoomCard";
import { Footer, Header } from "@/components/Shell";
import { Title } from "@/components/ui";
import { rooms } from "@/data/resort";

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
              <RoomCard room={room} heading="h2" />
            </Reveal>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
