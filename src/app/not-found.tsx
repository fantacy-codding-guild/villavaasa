import Link from "next/link";
import { Footer, Header } from "@/components/Shell";
import { Title } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="px-5 pb-24 pt-40 text-center">
        <Title as="h1" eyebrow="Page not found" title="This path leads off the trail" />
        <Link href="/" className="inline-block rounded-full bg-sapphire px-8 py-3 text-sm tracking-wider text-ivory transition duration-500 hover:bg-bronze">
          Back to home
        </Link>
      </main>
      <Footer />
    </>
  );
}
