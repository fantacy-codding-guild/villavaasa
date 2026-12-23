import JsonLd from "@/components/JsonLd";
import { Footer, Header } from "@/components/Shell";
import { Title } from "@/components/ui";
import { privacySections } from "@/data/resort";
import { pageLd, pageMeta } from "@/data/seo";

export const metadata = pageMeta("/privacy");

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={pageLd("/privacy")} />
      <Header />
      <main className="px-5 pb-24 pt-36 sm:px-10">
        <Title as="h1" eyebrow="Your information" title="Privacy Notice" />
        <div className="mx-auto max-w-3xl space-y-8">
          {privacySections.map(([heading, body]) => (
            <section key={heading}>
              <h2 className="mb-2 font-serif text-2xl text-sapphire">{heading}</h2>
              <p className="leading-8 text-sapphire/80">{body}</p>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
