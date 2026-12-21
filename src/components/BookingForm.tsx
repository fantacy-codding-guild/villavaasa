"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode, type SubmitEvent } from "react";
import { CHECK_IN, CHECK_OUT, EXTRA_BED, inr, resortPhone, resortPhoneHref, resortWhatsAppUrl, rooms } from "@/data/resort";
import { ID_REQUIRED, ID_TYPES, MAX_ADULTS, MAX_CHILDREN, MAX_UPLOAD_BYTES, todayInIndia } from "@/lib/booking";

const input =
  "mt-1 block w-full rounded-lg border border-sapphire/30 bg-white px-4 py-3 text-base text-sapphire focus:border-emerald focus:outline-2 focus:outline-emerald";
const ID_FILES = "image/jpeg,image/png,application/pdf";

function Field({ label, hint, wide, children }: { label: string; hint?: string; wide?: boolean; children: ReactNode }) {
  return (
    <label className={`block min-w-0 text-sm text-sapphire ${wide ? "sm:col-span-2" : ""}`}>
      {label}
      {children}
      {hint && <span className="mt-1 block text-xs text-sapphire/70">{hint}</span>}
    </label>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0 rounded-2xl border border-gold/40 bg-white/60 p-5 sm:p-8">
      <legend className="px-2 font-serif text-2xl text-sapphire">{title}</legend>
      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

// Phone photos are often 5 MB or more. Shrink them in the browser to save data and fit the limit.
async function shrink(file: File) {
  if (!file.type.startsWith("image/") || file.size < 500_000) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", 0.85));
    return blob ? new File([blob], "id.jpg", { type: "image/jpeg" }) : file;
  } catch {
    return file; // the server still checks type and size
  }
}

export default function BookingForm() {
  const requested = useSearchParams().get("room");
  const [slug, setSlug] = useState(rooms.some((r) => r.slug === requested) ? requested! : "");
  const [children, setChildren] = useState(0);
  const [foreign, setForeign] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ ref: string; guestEmailed: boolean } | null>(null);
  const checkIn = useRef<HTMLInputElement>(null);
  const checkOut = useRef<HTMLInputElement>(null);
  const room = rooms.find((r) => r.slug === slug);

  // Set in the browser, so a cached page never carries an old date.
  useEffect(() => {
    if (checkIn.current) checkIn.current.min = todayInIndia();
  }, []);

  const onCheckIn = (value: string) => {
    if (!value || !checkOut.current) return;
    const next = new Date(`${value}T00:00:00Z`);
    next.setUTCDate(next.getUTCDate() + 1);
    const earliest = next.toJSON().slice(0, 10);
    checkOut.current.min = earliest;
    if (checkOut.current.value < earliest) checkOut.current.value = earliest;
  };

  async function submit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setError("");
    setSending(true);
    try {
      let total = 0;
      for (const field of ["idFront", "idBack"]) {
        const file = form.get(field);
        if (!(file instanceof File)) continue;
        const small = await shrink(file);
        total += small.size;
        form.set(field, small);
      }
      if (total > MAX_UPLOAD_BYTES) {
        setError("Your ID files are too large. Please keep them under 4 MB in total.");
      } else {
        const res = await fetch("/api/booking", { method: "POST", body: form });
        const result = await res.json();
        if (res.ok) setDone(result);
        else setError(result.error);
      }
    } catch {
      setError("We could not send your request. Check your connection and try again, or call us.");
    }
    setSending(false);
  }

  if (done) {
    return (
      <div role="status" className="rounded-2xl border border-gold/50 bg-sapphire px-6 py-12 text-center text-ivory">
        <h2 className="font-serif text-3xl text-gold">Request received</h2>
        <p className="mt-4">Your reference is <strong>{done.ref}</strong></p>
        <p className="mx-auto mt-4 max-w-md leading-7 text-ivory/85">
          Your room is not confirmed yet. Our team will check availability and contact you.
          {done.guestEmailed ? " We have emailed you a copy of your request." : " Please note down your reference number."}
        </p>
        <Link href="/" className="mt-8 inline-block rounded-full bg-gold px-8 py-3 text-sm font-medium tracking-wider text-sapphire transition duration-500 hover:bg-ivory">
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-8">
      <Section title="Your stay">
        <Field label="Room" wide hint={room ? `${room.desc}. ${inr(room.price)} + GST` : undefined}>
          <select name="room" required value={slug} onChange={(e) => setSlug(e.target.value)} className={input}>
            <option value="">Choose a room</option>
            {rooms.map((r) => (
              <option key={r.slug} value={r.slug}>{`${r.name} · ${r.block} · ${inr(r.price)} + GST`}</option>
            ))}
          </select>
        </Field>
        <Field label="Check-in" hint={`From ${CHECK_IN}`}>
          <input ref={checkIn} type="date" name="checkIn" required onChange={(e) => onCheckIn(e.target.value)} className={input} />
        </Field>
        <Field label="Check-out" hint={`By ${CHECK_OUT}`}>
          <input ref={checkOut} type="date" name="checkOut" required className={input} />
        </Field>
        <Field label="Adults">
          <select name="adults" defaultValue="2" className={input}>
            {Array.from({ length: MAX_ADULTS }, (_, i) => <option key={i}>{i + 1}</option>)}
          </select>
        </Field>
        <Field label="Children">
          <select name="children" value={children} onChange={(e) => setChildren(Number(e.target.value))} className={input}>
            {Array.from({ length: MAX_CHILDREN + 1 }, (_, i) => <option key={i}>{i}</option>)}
          </select>
        </Field>
        {children > 0 && (
          <Field label="Children's ages" wide hint="For example: 4, 9">
            <input name="childAges" required maxLength={60} className={input} />
          </Field>
        )}
        <label className="flex items-center gap-3 text-sm sm:col-span-2">
          <input type="checkbox" name="extraBed" value="yes" className="h-5 w-5 accent-peacock" />
          {`Add one extra bed (${inr(EXTRA_BED)} + GST)`}
        </label>
      </Section>

      <Section title="Your details">
        <Field label="Full name" hint="As shown on your ID">
          <input name="name" required minLength={2} maxLength={80} autoComplete="name" className={input} />
        </Field>
        <Field label="Phone or WhatsApp number">
          <input type="tel" name="phone" required maxLength={20} pattern="\+?[0-9\s\-]{8,20}" title="Digits only, with an optional + at the start" autoComplete="tel" className={input} />
        </Field>
        <Field label="Email">
          <input type="email" name="email" required maxLength={120} autoComplete="email" className={input} />
        </Field>
        <Field label="City (optional)">
          <input name="city" maxLength={80} autoComplete="address-level2" className={input} />
        </Field>
        <Field label="Special requests (optional)" wide>
          <textarea name="requests" rows={3} maxLength={1000} className={input} />
        </Field>
      </Section>

      <Section title="Identity document">
        <Field label="Nationality">
          <select name="nationality" onChange={(e) => setForeign(e.target.value !== "Indian")} className={input}>
            <option>Indian</option>
            <option>Foreign national</option>
          </select>
        </Field>
        <Field label="ID type">
          <select name="idType" className={input}>
            {(foreign ? ["Passport"] : ID_TYPES).map((type) => <option key={type}>{type}</option>)}
          </select>
        </Field>
        <Field label={foreign ? "Passport photo page" : "ID: front"} hint="JPG, PNG or PDF">
          <input type="file" name="idFront" required={ID_REQUIRED} accept={ID_FILES} className={input} />
        </Field>
        <Field label={foreign ? "Visa page (if available)" : "ID: back (if it has one)"} hint="JPG, PNG or PDF">
          <input type="file" name="idBack" accept={ID_FILES} className={input} />
        </Field>
        <p className="text-sm leading-6 text-sapphire/75 sm:col-span-2">
          Your ID is emailed to our reservations team and is not stored on this website.
          For Aadhaar, please send a masked copy showing only the last 4 digits.
        </p>
      </Section>

      {/* Hidden from people; only bots fill it in. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <label className="flex items-start gap-3 text-sm leading-6">
        <input type="checkbox" name="consent" value="yes" required className="mt-0.5 h-5 w-5 shrink-0 accent-peacock" />
        <span>
          I agree to Villa Vaasa using my details and ID to handle this booking request, as described in
          the <Link href="/privacy" target="_blank" className="underline">privacy notice</Link>, and I accept
          the <Link href="/policies" target="_blank" className="underline">guest rules</Link>.
        </span>
      </label>

      {error && <p role="alert" className="rounded-lg border border-red-700 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}

      <div className="text-center">
        <button disabled={sending} className="rounded-full bg-sapphire px-10 py-4 text-sm tracking-wider text-ivory transition duration-500 hover:bg-peacock disabled:opacity-60">
          {sending ? "Sending…" : "Send booking request"}
        </button>
        <p className="mt-4 text-sm text-sapphire/75">
          No payment is taken now. Prefer to talk?{" "}
          <a href={resortPhoneHref} className="underline">Call {resortPhone}</a> or{" "}
          <a href={resortWhatsAppUrl} target="_blank" rel="noopener noreferrer" className="underline">WhatsApp us</a>.
        </p>
      </div>
    </form>
  );
}
