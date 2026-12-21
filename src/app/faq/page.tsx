import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { Footer, Header } from "@/components/Shell";
import { Title } from "@/components/ui";
import { faqs } from "@/data/resort";

export const metadata: Metadata = {
  title: "FAQ | Villa Vaasa",
  description: "Frequently asked questions about stays, rooms and guest facilities at Villa Vaasa.",
};

export default function FAQPage() {
  return (
    <>
      <Header />
      <main className="bg-ivory px-5 pb-24 pt-36 sm:px-10">
        <Title as="h1" eyebrow="Helpful answers" title="Frequently Asked Questions" />
        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map(([question, answer]) => (
            <Reveal key={question}>
              <details className="group rounded-xl border border-gold/40 bg-white px-6 py-5 shadow-sm">
                <summary className="cursor-pointer list-none font-serif text-xl text-sapphire marker:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {question}
                    <span className="text-gold transition-transform group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-3 leading-7 text-sapphire/75">{answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
