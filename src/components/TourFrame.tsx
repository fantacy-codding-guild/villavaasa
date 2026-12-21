"use client";

import Image from "next/image";
import { useState } from "react";
import { TOUR_URL, drone } from "@/data/resort";

// Facade pattern: the heavy 360° tour loads ONLY after the visitor taps.
// This keeps pages fast on slow mobile networks.
export default function TourFrame({ url = TOUR_URL }: { url?: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-6xl overflow-hidden rounded-2xl border border-gold/50 bg-sapphire shadow-2xl shadow-sapphire/30 sm:aspect-video">
      {loaded ? (
        <iframe
          src={url}
          title="Villa Vaasa 360° virtual tour"
          allow="fullscreen; gyroscope; accelerometer; xr-spatial-tracking"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-sapphire via-peacock to-emerald text-ivory"
        >
          <Image src={drone[1]} alt="" fill quality={60} sizes="(min-width:1152px) 1152px, 100vw" className="object-cover opacity-40" />
          <span className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold bg-sapphire/40 transition duration-500 group-hover:scale-110 group-hover:bg-gold/20">
            <svg viewBox="0 0 24 24" className="ml-1 h-8 w-8 fill-gold" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          <span className="relative font-serif text-3xl sm:text-4xl">Enter the 360° Tour</span>
          <span className="relative text-sm tracking-wide text-ivory/90">Loads only when you tap, so it saves your data</span>
        </button>
      )}
    </div>
  );
}
