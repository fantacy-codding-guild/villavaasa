import Reveal from "@/components/Reveal";
import RoomCard from "@/components/RoomCard";
import JsonLd from "@/components/JsonLd";
import { Footer, Header } from "@/components/Shell";
import { Title } from "@/components/ui";
import { BREAKFAST, rooms, roomTypes } from "@/data/resort";
import { pageLd, pageMeta, roomListLd } from "@/data/seo";

export const metadata = pageMeta("/rooms");

export default function RoomsPage() {
  return (
    <>
      <JsonLd data={pageLd("/rooms", roomListLd)} />
      <Header />
      <main className="bg-gradient-to-b from-ivory to-peacock/10 px-5 pb-24 pt-36 sm:px-10">
        <Title as="h1" eyebrow="Stay" title="Rooms & Villas" />
        <p className="mx-auto max-w-2xl text-center text-sapphire/75">
          Explore all {rooms.length} rooms across the RR Block, STR Block, Sai Kuteera and Sai Sundara.
          {" "}{BREAKFAST} with every stay. All tariffs exclude applicable GST.
        </p>

        {roomTypes.map(({ type, note }) => (
          <section key={type} className="mx-auto mt-16 max-w-6xl">
            <h2 className="text-center font-serif text-3xl tracking-wide text-sapphire">{type} Rooms</h2>
            <p className="mt-2 text-center text-sapphire/70">{note}</p>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {rooms.filter((room) => room.type === type).map((room, index) => (
                <Reveal key={room.slug} delay={(index % 3) * 120}>
                  <RoomCard room={room} heading="h3" />
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
