import Image from "next/image";
import Reveal from "./Reveal";

// The gold divider from the client's logo set.
export function Ornament() {
  return <Image src="/img/divider.webp" alt="" width={240} height={18} quality={75} className="mx-auto" />;
}

export function Title({ eyebrow, title, light = false, as: Heading = "h2" }: { eyebrow?: string; title: string; light?: boolean; as?: "h1" | "h2" }) {
  return (
    <Reveal className="mb-12 text-center">
      {eyebrow && <p className={`mb-3 text-xs uppercase tracking-[0.35em] ${light ? "text-gold" : "text-bronze"}`}>{eyebrow}</p>}
      <Heading className={`mb-5 font-serif text-3xl tracking-wide sm:text-[2.6rem] sm:leading-tight ${light ? "text-ivory" : "text-sapphire"}`}>{title}</Heading>
      <Ornament />
    </Reveal>
  );
}
