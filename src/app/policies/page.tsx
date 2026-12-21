import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { Footer, Header } from "@/components/Shell";
import { Title } from "@/components/ui";
import { CHECK_IN, CHECK_OUT, natureAdvisory, policyGroups } from "@/data/resort";

export const metadata: Metadata = {
  title: "Guest Rules | Villa Vaasa",
  description: "Check-in times, guest rules and resort policies for a comfortable, safe and pleasant stay at Villa Vaasa.",
};

export default function Policies() {
  return (
    <>
      <Header />
      <main className="bg-ivory px-5 pb-24 pt-36 sm:px-10">
        <Title as="h1" eyebrow="Guest information" title="Policies & Guest Rules" />
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <p className="mx-auto mb-12 max-w-2xl text-center leading-8 text-sapphire/75">
              These guidelines help ensure a comfortable, safe and pleasant stay for every guest at Villa Vaasa.
            </p>
          </Reveal>

          <dl className="mb-12 grid grid-cols-2 rounded-2xl border border-gold/50 bg-sapphire py-6 text-center text-ivory">
            <div className="border-r border-gold/40">
              <dt className="text-xs uppercase tracking-widest text-ivory/80">Check-in</dt>
              <dd className="mt-1 font-serif text-3xl text-gold">{CHECK_IN}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-widest text-ivory/80">Check-out</dt>
              <dd className="mt-1 font-serif text-3xl text-gold">{CHECK_OUT}</dd>
            </div>
          </dl>

          <div className="space-y-12">
            {policyGroups.map((group, groupIndex) => (
              <Reveal key={group.title} delay={groupIndex * 100}>
                <section>
                  <h2 className="mb-5 border-b border-gold/40 pb-3 font-serif text-3xl text-sapphire">{group.title}</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {group.rules.map(([title, description]) => (
                      <article key={title} className="rounded-xl border border-gold/40 bg-white p-6 shadow-sm">
                        <h3 className="font-serif text-xl text-sapphire">{title}</h3>
                        <p className="mt-2 leading-7 text-sapphire/75">{description}</p>
                      </article>
                    ))}
                  </div>
                </section>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-12 rounded-2xl border border-gold/50 bg-sapphire px-6 py-8 text-center text-ivory">
              <h2 className="font-serif text-2xl text-gold">Nature advisory</h2>
              <p className="mx-auto mt-2 max-w-2xl leading-7 text-ivory/85">{natureAdvisory}</p>
              <h2 className="mt-8 font-serif text-2xl text-gold">Thank you</h2>
              <p className="mt-2 text-ivory/85">
                Your cooperation helps us preserve the natural surroundings and provide warm hospitality to every guest.
              </p>
            </div>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
