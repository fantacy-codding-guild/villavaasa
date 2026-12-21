import { ID_REQUIRED, MAX_UPLOAD_BYTES, parseBooking } from "@/lib/booking";
import { sendToGuest, sendToResort } from "@/lib/email";

const TOO_LARGE = "Your ID files are too large. Please keep them under 4 MB in total.";
const fail = (error: string, status = 400) => Response.json({ error }, { status });

// Simple spam brake: 5 requests an hour per visitor. The guest copy (the only email that goes to an address the
// visitor typed) stops after 30 an hour in all, so the form cannot mass-email strangers, while the resort still
// gets every request. Per server instance, so treat it as best effort.
const WINDOW = 60 * 60 * 1000;
const MAX_PER_IP = 5;
const MAX_GUEST_COPIES = 30;
const recent = new Map<string, number[]>();
let guestCopies: number[] = [];

function tooMany(ip: string) {
  const now = Date.now();
  for (const [key, times] of recent) {
    if (now - times[times.length - 1] > WINDOW) recent.delete(key);
  }
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (times.length >= MAX_PER_IP) return true;
  recent.set(ip, [...times, now]);
  return false;
}

function guestCopyAllowed() {
  const now = Date.now();
  guestCopies = guestCopies.filter((t) => now - t < WINDOW);
  if (guestCopies.length >= MAX_GUEST_COPIES) return false;
  guestCopies.push(now);
  return true;
}

// The visitor's IP as the host's proxy saw it. Vercel sets x-real-ip; on a VPS, nginx must set it
// (proxy_set_header X-Real-IP $remote_addr). Never trust the first x-forwarded-for entry: the visitor can write it.
function clientIp(headers: Headers) {
  return headers.get("x-real-ip")?.trim() || headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "unknown";
}

// Checks the file's real contents, not its name.
function extensionOf(bytes: Buffer) {
  if (bytes.subarray(0, 3).toString("hex") === "ffd8ff") return "jpg";
  if (bytes.subarray(0, 8).toString("hex") === "89504e470d0a1a0a") return "png";
  if (bytes.subarray(0, 5).toString("latin1") === "%PDF-") return "pdf";
  return null;
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return fail("Not allowed.", 403);
  // Browsers always send the size; without it the whole body would be read into memory before any check.
  const size = Number(request.headers.get("content-length"));
  if (!size) return fail("We could not read the form. Please try again.", 411);
  if (size > MAX_UPLOAD_BYTES + 100_000) return fail(TOO_LARGE, 413);

  const form = await request.formData().catch(() => null);
  if (!form) return fail("We could not read the form. Please try again.");
  // Hidden field: only bots fill it in. Pretend it worked so they move on.
  if (form.get("website")) return Response.json({ ref: "VV-RECEIVED", guestEmailed: false });

  const { booking, error } = parseBooking(form);
  if (!booking) return fail(error);

  const files = ["idFront", "idBack"].flatMap((field) => {
    const file = form.get(field);
    return file instanceof File && file.size > 0 ? [{ field, file }] : [];
  });
  if (ID_REQUIRED && !files.some((f) => f.field === "idFront")) return fail("Please upload your ID.");
  if (files.reduce((sum, f) => sum + f.file.size, 0) > MAX_UPLOAD_BYTES) return fail(TOO_LARGE, 413);

  const ref = `VV-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const attachments = [];
  for (const { field, file } of files) {
    const bytes = Buffer.from(await file.arrayBuffer());
    const extension = extensionOf(bytes);
    if (!extension) return fail("Please upload your ID as a JPG, PNG or PDF file.");
    attachments.push({ filename: `${ref}-${field}.${extension}`, content: bytes.toString("base64") });
  }

  if (!process.env.RESEND_API_KEY || !process.env.BOOKING_EMAIL_FROM || !process.env.BOOKING_EMAIL_TO) {
    console.error("Booking email is not configured. See .env.example.");
    return fail("Online requests are unavailable right now. Please call or WhatsApp us.", 503);
  }
  if (tooMany(clientIp(request.headers))) {
    return fail("Too many requests. Please call or WhatsApp us.", 429);
  }

  try {
    await sendToResort(ref, booking, attachments);
  } catch (e) {
    console.error(`Booking ${ref} was not sent:`, e instanceof Error ? e.message : "unknown error");
    return fail("We could not send your request. Please try again, or call or WhatsApp us.", 502);
  }

  // The resort has the request, so a failed guest copy must not look like a failed booking.
  let guestEmailed = guestCopyAllowed();
  if (!guestEmailed) console.error(`Guest copy for ${ref} skipped: hourly limit reached.`);
  else try {
    await sendToGuest(ref, booking);
  } catch (e) {
    guestEmailed = false;
    console.error(`Guest copy for ${ref} was not sent:`, e instanceof Error ? e.message : "unknown error");
  }
  return Response.json({ ref, guestEmailed });
}
