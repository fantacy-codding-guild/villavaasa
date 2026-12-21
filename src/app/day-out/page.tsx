import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Footer, Header } from "@/components/Shell";
import { Title } from "@/components/ui";
import { dayOut, inr, resortPhone, resortPhoneHref, whatsAppMessage } from "@/data/resort";

export const metadata: Metadata = {
  title: "Day Out Package | Villa Vaasa",
  description: "Spend a day at Villa Vaasa, Chikkamagaluru: pool, games, lake trail and dining at Savoury, 10 AM to 6 PM.",
};

const sum = (i: 1 | 2) => dayOut.tariff.reduce((total, row) => total + row[i], 0);
const adult = sum(1), child = sum(2);
const gst = (n: number) => Math.round(n * dayOut.gstRate);
const enquiry = whatsAppMessage("Hello Villa Vaasa, I would like to book the Day Out package.\nDate:\nAdults:\nChildren and ages:");

export default function DayOutPage() {
  const cell = "px-4 py-3 text-right";
  return (
    <>
      <Header />
      <main className="px-5 pb-24 pt-36 sm:px-10">
        <Title as="h1" eyebrow="Day Out" title="A day at Villa Vaasa" />
        <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold/50">
            <Image src="/img/resort/dsc04350.webp" alt="Open-air swimming pool with sun loungers" fill preload quality={65} sizes="(min-width:768px) 480px, 100vw" className="object-cover" />
          </div>
          <div className="text-center md:text-left">
            <p className="leading-7 text-sapphire/80">
              Enjoy recreational activities, poolside leisure, scenic lakeside walks and delightful dining at Savoury.
              Accommodation is not included.
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-4 text-center">
              <div className="rounded-xl bg-sapphire p-4 text-ivory">
                <dt className="text-xs uppercase tracking-widest text-ivory/80">Day Out</dt>
                <dd className="mt-1 font-serif text-xl text-gold">{dayOut.hours}</dd>
              </div>
              <div className="rounded-xl bg-sapphire p-4 text-ivory">
                <dt className="text-xs uppercase tracking-widest text-ivory/80">Swimming pool</dt>
                <dd className="mt-1 font-serif text-xl text-gold">{dayOut.poolHours}</dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
              <a href={enquiry} target="_blank" rel="noopener noreferrer" className="rounded-full bg-gold px-6 py-3 text-sm font-medium tracking-wider text-sapphire transition duration-500 hover:bg-bronze hover:text-ivory">
                Book on WhatsApp
              </a>
              <a href={resortPhoneHref} className="rounded-full border border-sapphire px-6 py-3 text-sm tracking-wider text-sapphire transition duration-500 hover:bg-sapphire hover:text-ivory">
                Call {resortPhone}
              </a>
            </div>
          </div>
        </div>

        <section className="mx-auto max-w-3xl pt-20">
          <h2 className="mb-6 text-center font-serif text-4xl text-sapphire">Package tariff</h2>
          <div className="overflow-x-auto rounded-2xl border border-gold/50 bg-white">
            <table className="w-full min-w-[420px] text-sm">
              <thead className="bg-sapphire text-ivory">
                <tr>
                  <th scope="col" className="px-4 py-3 text-left font-normal">Particulars</th>
                  <th scope="col" className={`${cell} font-normal`}>Adult</th>
                  <th scope="col" className={`${cell} font-normal`}>Child (5–12 years)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/30">
                {dayOut.tariff.map(([label, a, c]) => (
                  <tr key={label}>
                    <th scope="row" className="px-4 py-3 text-left font-normal">{label}</th>
                    <td className={cell}>{inr(a)}</td>
                    <td className={cell}>{inr(c)}</td>
                  </tr>
                ))}
                <tr className="font-medium">
                  <th scope="row" className="px-4 py-3 text-left">Package tariff</th>
                  <td className={cell}>{inr(adult)}</td>
                  <td className={cell}>{inr(child)}</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 text-left font-normal">GST @ {dayOut.gstRate * 100}%</th>
                  <td className={cell}>{inr(gst(adult))}</td>
                  <td className={cell}>{inr(gst(child))}</td>
                </tr>
                <tr className="bg-ivory font-serif text-xl text-peacock">
                  <th scope="row" className="px-4 py-3 text-left font-normal">Total payable</th>
                  <td className={cell}>{inr(adult + gst(adult))}</td>
                  <td className={cell}>{inr(child + gst(child))}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul className="mt-4 space-y-1 text-center text-sm text-sapphire/75">
            {dayOut.children.map((line) => <li key={line}>{line}</li>)}
          </ul>
        </section>

        <section className="mx-auto max-w-5xl pt-20">
          <h2 className="mb-8 text-center font-serif text-4xl text-sapphire">What&apos;s included</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {dayOut.activities.map(({ title, items }) => (
              <Reveal key={title} className="rounded-2xl border border-gold/40 bg-white p-6 text-center shadow-sm">
                <h3 className="font-serif text-2xl text-peacock">{title}</h3>
                <ul className="mt-3 space-y-1.5 text-sapphire/80">
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center leading-7 text-sapphire/80">
            <strong className="font-medium text-sapphire">Dining at Savoury:</strong> {dayOut.dining}{" "}
            <Link href="/dining" className="text-bronze underline">See the menu</Link>
          </p>
        </section>

        <section className="mx-auto max-w-5xl pt-20">
          <h2 className="mb-8 text-center font-serif text-4xl text-sapphire">Guest guidelines</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {[["Please do", dayOut.dos, "✓", "text-emerald"], ["Please don't", dayOut.donts, "✕", "text-bronze"]].map(([title, items, mark, color]) => (
              <Reveal key={title as string} className="rounded-2xl border border-gold/40 bg-white p-6 shadow-sm">
                <h3 className="font-serif text-2xl text-sapphire">{title as string}</h3>
                <ul className="mt-4 space-y-2 text-sapphire/80">
                  {(items as string[]).map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className={color as string} aria-hidden="true">{mark as string}</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-3xl pt-20">
          <h2 className="mb-6 text-center font-serif text-3xl text-sapphire">Terms & conditions</h2>
          <ul className="list-disc space-y-2 pl-5 leading-7 text-sapphire/80">
            {dayOut.terms.map((term) => <li key={term}>{term}</li>)}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
