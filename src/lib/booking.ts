import { getRoom } from "@/data/resort";

// Rules shared by the booking form and the API route.

export const ID_REQUIRED = true; // false = guests may send their ID later
export const ID_TYPES = ["Aadhaar card", "Driving licence", "Voter ID", "Passport"];
export const MAX_ADULTS = 6; // TODO: per-room limits once the client confirms them
export const MAX_CHILDREN = 6;
// Vercel rejects requests over 4.5 MB, so keep all files together under this.
export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

export const todayInIndia = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

const text = (form: FormData, key: string, max: number) => {
  const value = form.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
};

const isDate = (value: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(value) && new Date(`${value}T00:00:00Z`).toJSON()?.slice(0, 10) === value;

const isCount = (value: number, min: number, max: number) => Number.isInteger(value) && value >= min && value <= max;

export function parseBooking(form: FormData) {
  const room = getRoom(text(form, "room", 40));
  const checkIn = text(form, "checkIn", 10);
  const checkOut = text(form, "checkOut", 10);
  const adults = Number(text(form, "adults", 2) || NaN);
  const children = Number(text(form, "children", 2) || NaN);
  const childAges = text(form, "childAges", 60);
  const name = text(form, "name", 80);
  const email = text(form, "email", 120);
  const phone = text(form, "phone", 20);
  const nationality = text(form, "nationality", 20);
  const idType = text(form, "idType", 20);

  if (!room) return { error: "Please choose a room." };
  if (!isDate(checkIn) || !isDate(checkOut)) return { error: "Please choose your check-in and check-out dates." };
  if (checkIn < todayInIndia()) return { error: "The check-in date has already passed." };
  if (checkOut <= checkIn) return { error: "Check-out must be after check-in." };
  const nights = Math.round((Date.parse(checkOut) - Date.parse(checkIn)) / 86_400_000);
  if (nights > 30) return { error: "For stays longer than 30 nights, please call us." };
  if (!isCount(adults, 1, MAX_ADULTS)) return { error: "Please choose the number of adults." };
  if (!isCount(children, 0, MAX_CHILDREN)) return { error: "Please choose the number of children." };
  if (children > 0 && !childAges) return { error: "Please enter the children's ages." };
  // The name appears in the email to the guest, so only letters, spaces, ' - and initials ("K. Ramesh") are allowed:
  // nothing that could read as a link ("site.com") or a phone number.
  if (name.length < 2 || !/^[\p{L}\p{M}' .-]+$/u.test(name) || /\.\S/.test(name)) return { error: "Please enter your full name (letters only)." };
  if (!/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(email)) return { error: "Please enter a valid email address." };
  if (!/^\+?[\d\s-]{8,20}$/.test(phone)) return { error: "Please enter a valid phone number." };
  if (nationality !== "Indian" && nationality !== "Foreign national") return { error: "Please choose your nationality." };
  if (!ID_TYPES.includes(idType)) return { error: "Please choose an ID type." };
  if (nationality === "Foreign national" && idType !== "Passport") {
    return { error: "Foreign nationals need to provide a passport." };
  }
  if (form.get("consent") !== "yes") return { error: "Please accept the privacy notice and guest rules." };

  return {
    booking: {
      room,
      checkIn,
      checkOut,
      nights,
      adults,
      children,
      childAges: children > 0 ? childAges : "",
      extraBed: form.get("extraBed") === "yes",
      name,
      email,
      phone,
      nationality,
      idType,
      city: text(form, "city", 80),
      requests: text(form, "requests", 1000),
    },
  };
}

export type Booking = NonNullable<ReturnType<typeof parseBooking>["booking"]>;
