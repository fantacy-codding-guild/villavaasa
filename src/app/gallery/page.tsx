import PhotoGrid from "@/components/PhotoGrid";
import JsonLd from "@/components/JsonLd";
import { Footer, Header } from "@/components/Shell";
import { Title } from "@/components/ui";
import { galleryGroups } from "@/data/resort";
import { pageLd, pageMeta } from "@/data/seo";

export const metadata = pageMeta("/gallery");

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={pageLd("/gallery")} />
      <Header />
      <main className="px-5 pb-24 pt-36 sm:px-10">
        <Title as="h1" eyebrow="Gallery" title="Moments at Villa Vaasa" />
        <nav aria-label="Gallery sections" className="mx-auto flex max-w-4xl flex-wrap justify-center gap-3">
          {galleryGroups.map((group) => (
            <a key={group.id} href={`#${group.id}`} className="rounded-full border border-gold/60 px-5 py-2 text-sm tracking-wider transition duration-500 hover:bg-sapphire hover:text-ivory">
              {group.title}
            </a>
          ))}
        </nav>
        <div className="mx-auto max-w-6xl">
          {galleryGroups.map((group) => (
            <section key={group.id} id={group.id} className="scroll-mt-24 pt-16">
              <h2 className="mb-6 border-b border-gold/40 pb-3 font-serif text-3xl">{group.title}</h2>
              <PhotoGrid photos={group.photos} />
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
