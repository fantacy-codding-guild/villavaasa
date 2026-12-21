import type { Metadata } from "next";
import { Suspense } from "react";
import BookingForm from "@/components/BookingForm";
import { Footer, Header } from "@/components/Shell";
import { Title } from "@/components/ui";

export const metadata: Metadata = {
  title: "Book Your Stay | Villa Vaasa",
  description: "Choose your room and dates and send a booking request to Villa Vaasa, Chikkamagaluru.",
};

export default function BookPage() {
  return (
    <>
      <Header />
      <main className="px-5 pb-24 pt-36 sm:px-10">
        <Title as="h1" eyebrow="Reserve" title="Book your stay" />
        <div className="mx-auto max-w-3xl">
          <p className="mb-10 text-center leading-7 text-sapphire/75">
            Choose your room and dates. Our team will check availability and contact you to confirm.
          </p>
          {/* The chosen room comes from the address (?room=...), which is only known in the browser. */}
          <Suspense fallback={<p className="min-h-screen text-center">Loading the form…</p>}>
            <BookingForm />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}
