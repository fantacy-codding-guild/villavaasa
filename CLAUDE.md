# CLAUDE.md: Villa Vaasa project brief

Read this file first. It explains what we are building, why, what is done, and what is left.
It deliberately contains no code. The code is in the repo.

## 1. The project in one paragraph

Villa Vaasa is a boutique resort in Chikkamagaluru (Chikmagalur), Karnataka, set in coffee estates
beside a private lake. The owner needs (1) a royal, fast public website with room pages, gallery and
360° tours, (2) online booking with payment, and (3) an owner dashboard. I (the developer) am building it
as a fixed-price, one-time job that the client fully owns. Tagline: "A beautiful Vaasa for you."
Brand line: "Hospitality with Heart." Staff greeting: "Namasthe, Shubh Vaasa".

## 2. Business context (matters for decisions)

- The client is also considering **Yanolja Cloud Solution India** (eZee Absolute PMS + booking engine +
  OTA channel manager, subscription priced by room count). We are competing against it.
- Our pitch: **one-time price, client owns code/design/data, no license fee to us, custom royal design,
  low-cost changes later.** Do not claim to match their real-time OTA channel manager.
- Agreed proposal: **₹1,25,000 one-time**, paid 50% / 50% (₹62,500 on Phase 2 completion, i.e. booking +
  payment live; ₹62,500 on Phase 3 completion plus staff training; no advance), excluding GST.
  **Target launch: first week of January 2027 (by about 7 Jan)**, assuming photos, room prices and
  payment-gateway approval (KYC) are ready by about 23 Dec. 30 days free bug fixing, 2 design revision
  rounds. **The developer personally trains the resort staff** (included in the price).
- Client pays separately, at cost: hosting, domain, payment gateway fees, WhatsApp message fees, email
  sending, and any future channel-manager subscription.
- Developer constraint: solo developer, limited budget, working with Claude Pro (usage limits apply).
  Prefer simple, low-maintenance solutions over clever ones.

## 3. Hard honesty rules (do not over-promise in code, copy or docs)

- **OTA sync (Booking.com, Airbnb, MakeMyTrip):** only certified connectivity partners get API access.
  Phase 3 delivers **iCal calendar sync** as a best-effort double-booking guard (polls on an interval,
  availability only, can still double-book in the gap). A certified channel manager is a separate add-on.
- **Form C (foreign guests):** the system only collects data and exports it. The property files it.
- **Guest ID documents are personal data.** Restrict access, follow India's DPDP Act principles, keep a
  privacy notice, collect consent. The booking form emails IDs to the resort and stores nothing.
- **Payments:** use Razorpay or Cashfree. Never handle card data. Verify payments server-side via webhooks.
- Do not state GST rates, legal or tax facts as certain. Mark them "confirm with CA".
- The current booking form is a **request**: it does not check availability or confirm rooms. Never
  word it as a confirmed booking.

## 4. Scope by phase

Schedule: 21-27 Dec Phase 1; 28 Dec-3 Jan Phase 2; 4-7 Jan Phase 3, testing, staff training, launch.
**If time runs short, protect in this order: website, booking + payment, basic dashboard (bookings,
blocking, prices). Reports, document folder and iCal sync can follow after launch.**

### Phase 1: Website, gallery and booking requests (CURRENT)
Home, room pages with 360° tour, policies, FAQ, gallery, contact with map, booking request form by email.

### Phase 2: Online booking and payment
Live availability per room; weekday / weekend / holiday rates; extra bed ₹4,500 + GST; GST at checkout;
UPI or card (advance or full); 10-15 min hold during payment; dates blocked after payment; WhatsApp and
email confirmation; cancellation and refund rules.

### Phase 3: Owner dashboard and sync
Bookings, calendar, guest list; manual blocking; price setting; simple reports; check-in form and ID
upload stored securely; Form C export; documents folder; staff roles; GST invoices; iCal sync; handover,
user guide and staff training.

## 5. Tech stack and project setup

- Next.js 16.5.x (App Router), React 19, TypeScript, Tailwind CSS 4 (via `@tailwindcss/turbopack`), ESLint, npm.
- `src/` directory, import alias `@/*`.
- `next.config.ts` has `cacheComponents: true`, `partialPrefetching: true`, `reactCompiler: true`.
  **Cache Components is strict**: reading dynamic values (current date, request data, random) during
  render needs Suspense or client-side code. The booking form sets "today" in the browser for this reason.
- `AGENTS.md` asks agents to read `node_modules/next/dist/docs/`. Do that only for an API you are unsure
  about, and read only the one relevant guide. Do not scan `node_modules` or `.next`.
- Hosting is not decided yet (Vercel or a VPS). Decide before Phase 2 (database + webhooks). Accounts
  should be in the client's name.
  The booking spam limit reads the visitor IP from `x-real-ip` (Vercel sets it). On a VPS, nginx must send
  `proxy_set_header X-Real-IP $remote_addr;` or every visitor shares one limit.
- Environment variables are listed in `.env.example`. Secrets live in `.env.local` (never committed).
- Phase 2 will need: Postgres (Neon or Supabase), Razorpay or Cashfree, a WhatsApp provider. Email already
  uses Resend (domain `villavaasa.com` verified; mailbox is Microsoft 365). Tell the developer running
  costs before committing to a provider.

## 6. Design direction: "Peacock royal"

- Palette: Peacock Blue `#005F73`, Royal Sapphire `#0A2463`, Emerald Crest `#0A9396`,
  Bronze `#CA6702`, Gold `#D4AF37`, Soft Ivory `#F8F9FA`. Theme tokens in `globals.css`.
- Fonts (via `next/font`): Cinzel for headings and the header name (Roman capitals like the logo lettering; the logo's
  crossbar-less A is custom and no web font copies it), Jost for body text, Cormorant italic only for taglines
  (`font-accent`). Desktop nav shows from 1024px; below that the menu button.
- Client logo: header and footer use the full light logo (`logo-light.webp`), headings use the client's gold leaf divider.
  On dark backgrounds the brown lettering is swapped for ivory (client to approve).
- Feel: classic, royal, calm. Scroll-reveal, gold shimmer on the hero name, gentle hover lifts.
- Home page (client revisions, 22 Dec 2026): photo hero with only "Villa Vaasa" and the two buttons (no eyebrow,
  no tagline, no feathers), then the aerial 360° view on white titled "A view through Villa Vaasa". Footer tagline removed.
  The About section uses the client's official copy verbatim (`about` in `resort.ts`).
  Respect `prefers-reduced-motion`. Keep animations CSS-only where possible.

## 7. Performance rules (guests are often on slow mobile networks)

- **Never ship original camera JPGs.** Originals (1.6 GB) live in `../villavaasa-originals`, outside the
  project. `npm run images` turns them into ~1600px WebP files in `public/img/` and makes the logo files
  and site icons. It skips files that already exist.
- `next/image` with correct `sizes`, quality 60-75, `preload` only for the first photo on a page.
  Phones get a portrait crop of the hero drone photo.
- The 360° tour iframe loads **only after the visitor taps**. Keep it that way. On phones it then opens full
  screen (a fixed layer with a Close button); on bigger screens it plays in the page with a Full screen button.
- The Google map is lazy-loaded with an "Open in Google Maps" link below it.
- Home page first load is about 430 KB on mobile. Keep it under about 1 MB.

## 8. Where things live

- `src/data/menu.ts`: the Savoury menu. `src/data/resort.ts`: **single source of truth** for rooms, tariffs, photos, gallery, experiences,
  facilities, policies, FAQ, privacy text, contact details, check-in times. Change content here.
- `scripts/optimize-images.mjs`: which original photo folder belongs to which room, and photo order.
- `src/app/`: home, `rooms`, `rooms/[slug]`, `gallery`, `book`, `policies`, `faq`, `privacy`,
  `api/booking` (booking request endpoint), sitemap, robots, not-found.
- `src/data/seo.ts`: every page's search title, description and keywords, and the structured data (JSON-LD). A new page needs
  an entry in `pages` there (it joins the sitemap and `/llms.txt` by itself), `pageMeta()` and `<JsonLd>`.
- `src/components/`: `Shell` (header, footer), `MobileMenu`, `ui` (Title, Ornament), `Reveal`, `RoomCard`,
  `TourFrame`, `PhotoGrid` (grid + full-screen viewer), `BookingForm`.
- `src/lib/booking.ts` (form rules shared by browser and server), `src/lib/email.ts` (Resend emails).

## 9. Resort facts

13 rooms; every room takes **one extra bed at ₹4,500 + GST**. Tariffs (+ GST, **breakfast included**) from the client's
Rooms & Tariffs brochure of 23 Dec 2026 (marked final; original in `../villavaasa-originals/`):
Deluxe: Begonia 15,000 (4 guests, 2 queen beds, 1 bathroom). Superior: Peony, Iris 20,000 (4 guests, 2 king beds,
2 bathrooms, lake and estate balcony); Magnolia, Oleander, Cosmos, Lavender, Sweet Pea 12,000 (2 guests, 1 king bed).
Premium: Forget-Me-Not, Buttercup, Primrose, Gardenia, Bluebell 14,000 (2 guests, 1 king bed).
Blocks: Magnolia, Cosmos, Peony, Oleander, Iris (STR Block); Forget-Me-Not, Buttercup, Lavender, Sweet Pea (RR Block);
Primrose, Gardenia (Sai Kuteera); Begonia, Bluebell (Sai Sundara, client 23 Dec 2026, although the 360° tour lists
them under Sai Kuteera). `npm run tour` copies the prices from `resort.ts` into the tour's room pop-ups.
Check-in 2:00 PM, check-out 12:00 PM. Phone and WhatsApp +91 88612 46496 (changed 22 Dec 2026). Address: Jodhal, Chikkamagaluru 577130 Karnataka. Email reservations@villavaasa.com.
About 246 km from Bengaluru (about 4½ hours via NH 75). The staff code of conduct is never for the public site.

## 10. Photos

- Originals: `Building 1/Room 1-5` (STR Block), `Building 2/Room 6-9` (RR Block), `Building 3` (18, mixed),
  `Reception` (3), two drone shots, 12 loose resort photos, and the client's logo files.
- **Folder numbers do not match room names.** Matched from door nameplates (20 Dec 2026): Room 5 = Magnolia,
  Room 4 = Peony, Room 6 = Buttercup; Room 1 = Iris by elimination (two beds, two bathrooms). The mapping is
  in `scripts/optimize-images.mjs`. Unconfirmed matches are in section 12.

## 11. Status

The project folder was lost on 21 Dec 2026 and rebuilt the same day from this brief and the originals.
Done (Phase 1):
- Home (hero, 360° tour, story, rooms, experiences, facilities, gallery, map, contact), 13 room pages,
  `/rooms`, `/gallery` with photo viewer, policies (client's full policy list), FAQ, privacy notice, 404.
- Booking request form (`/book`): room, dates, guests, contact, ID upload; emails the resort with the ID
  attached and the guest a copy without it. Tested with a fake Resend only; **no real email sent yet**.
- Logo, site icons, sitemap (22 pages with photos), robots, share previews.
- Search setup (23 Dec 2026): canonical links, titles and descriptions with both spellings (Chikkamagaluru, Chikmagalur),
  JSON-LD (Resort, HotelRoom offers, Restaurant, Day Out, FAQ, breadcrumbs), `/llms.txt` for AI assistants. The live address is
  `https://www.villavaasa.com` (the bare domain redirects to it); `siteUrl` defaults to it. No ratings or reviews in the
  structured data unless they are real. `/tour/` is marked noindex.
- `/dining` (Savoury menu, 166 dishes, data in `src/data/menu.ts`) and `/day-out` (Day Out package, data in `resort.ts`).
- 360° tour: each room page shows its own tour right under the title (`#nodeN` links, all 13 rooms); room
  cards carry a "360° Tour" badge.
  The client's final Turiya files (21 Dec 2026) have the same tour as Turiya's hosted copy; kept as a backup
  in `../villavaasa-originals/360-tour/` (about 380 MB, 18,000 files, too big for the repo).
- Branded tour (22 Dec 2026): `npm run tour` writes the changed tour files (~2 MB) to `public/tour/`: peacock
  palette, Villa Vaasa logos and links (the start screen's bottom logo is the navbar logo), the tour's white-label switch on (no tour-maker logo or link anywhere a
  visitor can see), no tour-maker analytics, and no second start screen inside the site. The site serves
  `/tour/index.html`; the photo tiles still come from Turiya's server through the `/tour` fallback rewrite in
  `next.config.ts` (proxied by Vercel, so it counts toward Vercel bandwidth). `--full` also writes a complete
  standalone copy (13,504 files) for a static host if Turiya's hosting ever ends. Kept on purpose: the
  "License: Turiya Avastha" comment in `pano2vr_player.js` (the Pano2VR licence notice).

## 12. Open items / questions for the developer or client

1. Sai Kuteera photos (22 Dec 2026): Building 3 = Primrose (room + bathroom) and Gardenia's bathroom, matched against
   the tour. Gardenia, Begonia and Bluebell use stills taken from their own panoramas (the page says so); only the two
   Sai Kuteera rooms also show Sai Kuteera's shared spaces. Real photos
   of those three rooms would be better. The Billiards & Cards room (tour node19) is in experiences and the gallery.
2. Photos to confirm: Room 7 (used for Forget-Me-Not) has a "Blue Bell" nameplate; Room 8 (used for Lavender)
   has "Daisy"; Cosmos and Oleander (Rooms 2 and 3) may be swapped.
3. Tariff unit ("per night"?) and GST treatment. Breakfast is included and guests per room are 2 or 4 (brochure), but the
   booking form still allows up to 6 adults: confirm whether the extra bed allows one more guest.
4. The client's policy text named "Vismita County Resort" and "The Kalyani Bar". The site uses Villa Vaasa and
   Spiritz Bar. Client must confirm all of it. Left out: "cottages are designed for double occupancy with one
   King-size bed" (conflicts with the family rooms). "Not liable" wording should be checked by a lawyer.
5. Privacy notice approval; how long emailed IDs are kept; who can open the reservations inbox.
6. Facilities for each room (AC, TV, Wi-Fi, hot water).
7. Food photos and a short video reel.
8. The tour's photo tiles are still served by Turiya (proxied through the site). If that hosting ends, upload the
   `--full` copy to a static host (e.g. Cloudflare Pages, free, 20,000-file limit) and set `NEXT_PUBLIC_TOUR_URL`.
   The client should check their Turiya agreement allows removing the "Created by Turiya" credit. Turiya's tour also has panoramas titled "Daisy"
   and "Blue Bell", which supports question 2.
8a. Menu and Day Out prices state GST at 18%, as the client gave them: confirm with their CA. Day Out pool hours
   (10 AM - 5 PM) differ from the stay guests' outdoor activity timings (9-12, 4-7): confirm both.
9. Approve ivory logo lettering on dark backgrounds.
10. Hosting: `villavaasa.com` now runs on Vercel (seen 23 Dec 2026). Check it is in the client's account and that the email
    variables are set there. Add the domain to Google Search Console and submit the sitemap. The Google Maps listing is
    named "Villa Vaasa Homestay": the client should check its name, new phone number and website link. Add the resort's
    Instagram address to the structured data (`sameAs`) once known.
11. What share of bookings come from OTAs today? (iCal versus a paid channel manager.)
12. Is the developer registered for GST?

## 13. Working agreements for Claude Code

- Solo freelancer, budget-conscious. Explain trade-offs briefly. Flag costs.
- Be direct. If a request will not work, or contradicts the honesty rules, say so before building.
- Keep changes small and reviewable. Update **Status** and **Open items** when they change.
- Content changes go in `src/data/resort.ts`. Do not hard-code room data in components.
- Do not read `node_modules/` or `.next/`. Do not commit original photos or `.env` files.
- **Commit and push regularly.** The project was lost once; work not in git is not safe.
- Before any Phase 2 work, agree the database, payment gateway and hosting with the developer.
- Test the booking flow thoroughly (double booking, failed payment, cancelled payment, expired hold).
