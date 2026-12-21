import { CHECK_IN, CHECK_OUT, EXTRA_BED, inr, resortPhone } from "@/data/resort";
import type { Booking } from "./booking";

type Attachment = { filename: string; content: string }; // content is base64

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { dateStyle: "full", timeZone: "UTC" });

const stayRows = (b: Booking) => [
  ["Room", `${b.room.name} (${b.room.block})`],
  ["Check-in", `${longDate(b.checkIn)}, from ${CHECK_IN}`],
  ["Check-out", `${longDate(b.checkOut)}, by ${CHECK_OUT}`],
  ["Nights", String(b.nights)],
  ["Adults", String(b.adults)],
  ["Children", b.children ? `${b.children} (ages: ${b.childAges})` : "None"],
  ["Extra bed", b.extraBed ? `Yes (${inr(EXTRA_BED)} + GST)` : "No"],
  ["Listed room tariff", `${inr(b.room.price)} + GST`],
];

const row = ([label, value]: string[]) => `
      <tr>
        <td style="padding:8px;border-bottom:1px solid #ddd;width:38%;color:#005F73">${escapeHtml(label)}</td>
        <td style="padding:8px;border-bottom:1px solid #ddd;white-space:pre-line">${escapeHtml(value)}</td>
      </tr>`;

const layout = (heading: string, intro: string, rows: string[][], outro: string) => `
<div style="max-width:600px;margin:auto;font-family:Arial,sans-serif;color:#0A2463">
  <div style="background:#0A2463;color:#D4AF37;padding:20px;text-align:center;font:26px Georgia,serif">Villa Vaasa</div>
  <div style="padding:20px">
    <h1 style="font:22px Georgia,serif">${escapeHtml(heading)}</h1>
    <p>${escapeHtml(intro)}</p>
    <table style="width:100%;border-collapse:collapse">${rows.map(row).join("")}</table>
    <p>${escapeHtml(outro)}</p>
  </div>
</div>`;

async function send(key: string, message: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
      "Idempotency-Key": key,
    },
    body: JSON.stringify({ from: process.env.BOOKING_EMAIL_FROM, ...message }),
    signal: AbortSignal.timeout(25_000),
  });
  if (!res.ok) {
    const { name = "unknown" } = await res.json().catch(() => ({}));
    throw new Error(`Resend ${res.status} ${name}`); // never include guest details in logs
  }
}

export const sendToResort = (ref: string, b: Booking, attachments: Attachment[]) =>
  send(`${ref}-resort`, {
    to: process.env.BOOKING_EMAIL_TO,
    reply_to: b.email,
    subject: `Booking request ${ref}: ${b.room.name}, ${b.checkIn} to ${b.checkOut}`,
    attachments,
    html: layout(
      `New booking request ${ref}`,
      "Check availability, then reply to this email to reach the guest.",
      [
        ...stayRows(b),
        ["Guest name", b.name],
        ["Phone", b.phone],
        ["Email", b.email],
        ["City", b.city || "Not given"],
        ["Nationality", b.nationality],
        ["ID document", `${b.idType} (${attachments.length ? `${attachments.length} file(s) attached` : "not uploaded"})`],
        ["Special requests", b.requests || "None"],
      ],
      "Attached ID is personal data: do not forward it, and delete it when it is no longer needed.",
    ),
  });

// No ID files, free text or phone number here, in case the address was mistyped.
export const sendToGuest = (ref: string, b: Booking) =>
  send(`${ref}-guest`, {
    to: b.email,
    reply_to: process.env.BOOKING_EMAIL_TO,
    subject: `We received your booking request ${ref} | Villa Vaasa`,
    html: layout(
      `Namasthe ${b.name}`,
      `Thank you for choosing Villa Vaasa. We received your request ${ref}. Your room is not confirmed yet: our team will check availability and contact you.`,
      stayRows({ ...b, childAges: b.childAges.replace(/[^\d,\s]/g, "") }),
      `Questions? Reply to this email or call ${resortPhone}.`,
    ),
  });
