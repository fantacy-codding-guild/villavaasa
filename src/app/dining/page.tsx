import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { Footer, Header } from "@/components/Shell";
import { Title } from "@/components/ui";
import { menuNote, menus } from "@/data/menu";
import { whatsAppMessage } from "@/data/resort";

export const metadata: Metadata = {
  title: "Savoury Restaurant Menu | Villa Vaasa",
  description: "The Savoury restaurant menu at Villa Vaasa, Chikkamagaluru: breakfast, lunch and dinner with Indian, Chinese, Continental and Malnad dishes.",
};

export default function DiningPage() {
  return (
    <>
      <Header />
      <main className="px-5 pb-24 pt-36 sm:px-10">
        <Title as="h1" eyebrow="Dining" title="Savoury" />
        <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold/50">
            <Image src="/img/resort/dsc04719.webp" alt="Savoury restaurant beside the pool" fill preload quality={65} sizes="(min-width:768px) 480px, 100vw" className="object-cover" />
          </div>
          <div className="text-center md:text-left">
            <p className="font-accent text-2xl italic text-peacock">Bon Appétit with Nature</p>
            <p className="mt-3 leading-7 text-sapphire/80">
              Our signature restaurant serves a fusion of flavours in a bright, open setting overlooking the pool, lake and greenery.
            </p>
            <p className="mt-3 text-sm text-sapphire/70">{menuNote}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
              {menus.map((menu) => (
                <a key={menu.id} href={`#${menu.id}`} className="rounded-full border border-gold/60 px-5 py-2 text-sm tracking-wider transition duration-500 hover:bg-sapphire hover:text-ivory">
                  {menu.title}
                </a>
              ))}
              <a href={whatsAppMessage("Hello Villa Vaasa, I would like to reserve a table at Savoury.\nDate:\nTime:\nNumber of guests:")} target="_blank" rel="noopener noreferrer" className="rounded-full bg-sapphire px-5 py-2 text-sm tracking-wider text-ivory transition duration-500 hover:bg-peacock">
                Reserve on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {menus.map((menu) => (
          <section key={menu.id} id={menu.id} className="mx-auto max-w-6xl scroll-mt-24 pt-20">
            <div className="mb-8 border-b border-gold/50 pb-4 text-center">
              <h2 className="font-serif text-4xl text-sapphire">{menu.title}</h2>
              <p className="mt-2 text-sm tracking-wider text-bronze">{menu.hours}</p>
            </div>
            <div className="gap-8 md:columns-2">
              {menu.sections.map((section) => (
                <Reveal key={section.title} className="mb-8 break-inside-avoid">
                  <div className="rounded-2xl border border-gold/40 bg-white p-6 shadow-sm">
                    <h3 className="mb-4 font-serif text-2xl text-peacock">{section.title}</h3>
                    <ul className="space-y-4">
                      {section.items.map(([name, description, price]) => (
                        <li key={name}>
                          <div className="flex items-baseline gap-3">
                            <span className="font-medium text-sapphire">{name}</span>
                            <span className="flex-1 border-b border-dotted border-sapphire/25" aria-hidden="true" />
                            <span className="whitespace-nowrap font-serif text-lg text-bronze">₹{price}</span>
                          </div>
                          {description && <p className="mt-0.5 text-sm leading-6 text-sapphire/70">{description}</p>}
                        </li>
                      ))}
                    </ul>
                  </div>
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
