"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Photo } from "@/data/resort";

// Photo grid with a full-screen viewer. Uses the native <dialog>, which handles
// focus, Escape to close and the backdrop without a lightbox package.
export default function PhotoGrid({ photos, featureFirst = false }: { photos: Photo[]; featureFirst?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : photos[index];

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = (by: number) => setIndex((i) => (i === null ? i : (i + by + photos.length) % photos.length));

  const control = "flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-sapphire/70 text-2xl text-gold transition hover:bg-gold hover:text-sapphire";

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {photos.map((photo, i) => {
          const featured = featureFirst && i === 0;
          return (
            <button
              key={photo.src}
              type="button"
              onClick={() => open(i)}
              aria-label={`View larger: ${photo.alt}`}
              className={`group relative cursor-zoom-in overflow-hidden rounded-xl border border-gold/40 ${featured ? "col-span-full aspect-[4/3] sm:aspect-[2/1]" : "aspect-[4/3]"}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                preload={featured}
                quality={featured ? 70 : 60}
                sizes={featured ? "(min-width:1152px) 1072px, 100vw" : "(min-width:1152px) 350px, (min-width:640px) 33vw, 50vw"}
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </button>
          );
        })}
      </div>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClose={() => setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-sapphire/95 text-ivory backdrop:bg-sapphire/80"
      >
        {current && index !== null && (
          <div className="flex h-full flex-col p-4">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-ivory/80">{index + 1} / {photos.length}</p>
              <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className={control}>×</button>
            </div>
            <div className="relative my-4 min-h-0 flex-1">
              <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw" quality={75} className="object-contain" />
            </div>
            <div className="flex items-center justify-between gap-4">
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={control}>‹</button>
              <p className="text-center text-sm">{current.alt}</p>
              <button type="button" onClick={() => step(1)} aria-label="Next photo" className={control}>›</button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
