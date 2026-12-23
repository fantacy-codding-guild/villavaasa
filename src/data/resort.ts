// All resort content lives here. Edit this file to change text, prices or photos.
// Photo paths point to the web files made by `npm run images` (see scripts/optimize-images.mjs).

// The live address, used for canonical links, the sitemap and share previews. It must be the www one:
// villavaasa.com redirects there. NEXT_PUBLIC_SITE_URL can override it.
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.villavaasa.com";

export const EXTRA_BED = 4500; // + GST, any room
export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

// ---- Contact --------------------------------------------------------------
export const resortAddress = "Jodhal, Chikkamagaluru 577130 Karnataka";
export const resortPhone = "+91 88612 46496"; // calls and WhatsApp
export const resortPhoneHref = "tel:+918861246496";
export const resortWhatsAppUrl = "https://wa.me/918861246496";
export const resortEmail = "reservations@villavaasa.com";
export const CHECK_IN = "2:00 PM";
export const CHECK_OUT = "12:00 PM";
export const fromBengaluru = "About 246 km from Bengaluru, roughly 4½ hours by road via NH 75 (toll road)";
export const whatsAppMessage = (text: string) => `${resortWhatsAppUrl}?text=${encodeURIComponent(text)}`;
export const whatsAppEnquiry = (roomName: string) =>
  whatsAppMessage(`Hello Villa Vaasa, I would like to enquire about the ${roomName} room.\nCheck-in date:\nCheck-out date:\nAdults:\nChildren and ages:`);
export const resortMapsUrl =
  "https://www.google.com/maps/place/Villa+Vaasa+Homestay/@13.3210952,75.6977067,178m/data=!3m1!1e3!4m9!3m8!1s0x3bbb2700318ca8e9:0x434bd86fd58470ce!5m2!4m1!1i2!8m2!3d13.3212317!4d75.6981272";
export const resortLocation = { lat: 13.3212317, lng: 75.6981272 }; // the pin on Google Maps
export const resortMapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4000!2d75.6981272!3d13.3212317!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbb2700318ca8e9%3A0x434bd86fd58470ce!2sVilla%20Vaasa%20Homestay!5e1!3m2!1sen!2sin!4v1797776270535!5m2!1sen!2sin";

// ---- Photos ---------------------------------------------------------------
const webp = (folder: string, nums: number[]) => nums.map((n) => `/img/${folder}/dsc${String(n).padStart(5, "0")}.webp`);
const roomPhotos = (slug: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/img/rooms/${slug}/${String(i + 1).padStart(2, "0")}.webp`);

// Building 3 = Sai Kuteera. The split by room is under "Sai Kuteera" below.
const building3 = webp("building-3", [4582, 4594, 4597, 4603, 4606, 4609, 4612, 4627, 4633, 4639, 4645, 4651, 4669, 4675, 4678, 4684, 4687, 4690]);

export const drone = ["/img/resort/dji_20261210183403_0015_d.webp", "/img/resort/dji_20261210183747_0019_d.webp"];
export const heroMobile = "/img/hero-mobile.webp"; // portrait crop of drone[0]
export const reception = webp("reception", [4304, 4310, 4320]);

// ---- About (the client's official copy, verbatim, 22 Dec 2026) -------------------
export const about = [
  "Villa Vaasa is a boutique resort nestled amidst the scenic coffee estates in the picturesque landscape of Chikkamagaluru, Karnataka.",
  "Offering a refined escape from the pace of everyday life. Surrounded by lush greenery and a private lake, the property brings together nature, thoughtful architecture, good food and warm hospitality.",
  "More than just a destination, Villa Vaasa is an invitation to slow down, reconnect and savour the simple pleasures of life. With an emphasis on tranquillity, comfort and meaningful experiences, the brand aspires to redefine leisure through a hospitality experience that feels personal, authentic and effortlessly elegant.",
  "Whether it’s a weekend getaway, a gathering with friends or a holiday with family, the experience is designed around good company, great surroundings and the joy of being somewhere beautiful.",
];
export const aboutClosing = "“A BEAUTIFUL VAASA FOR YOU”.";

// ---- 360° tour ------------------------------------------------------------
// Our branded tour: public/tour (npm run tour) plus Turiya's photo tiles through the /tour rewrite in next.config.ts.
// NEXT_PUBLIC_TOUR_URL can point elsewhere (e.g. a full standalone copy). "#nodeN" opens one panorama.
export const TOUR_URL = process.env.NEXT_PUBLIC_TOUR_URL || "/tour/index.html";
export const roomTour = (node: number) => `${TOUR_URL}#node${node}`;

// ---- Rooms ----------------------------------------------------------------
export type RoomType = "Deluxe" | "Superior" | "Premium";
export type Room = {
  slug: string;
  name: string;
  type: RoomType; // as in the client's Rooms & Tariffs brochure (23 Dec 2026)
  block: string;
  desc: string; // the room's view or highlight, from the brochure
  guests: number;
  beds: string;
  bath: string;
  price: number; // + GST, breakfast included
  photos: string[];
  photoNote?: string; // shown under the photos, e.g. where some of them come from
  tourUrl?: string; // opens the 360° tour at this room's panorama
};

// ---- Sai Kuteera and Sai Sundara (the 360° tour files all four rooms under Sai Kuteera; the client says Begonia and Bluebell are Sai Sundara) ----
// Building 3 photos matched to rooms by comparing them with the tour's panoramas: 4582-4603 = Primrose
// (bathroom 4606-4612), 4633 = Gardenia's bathroom. 4627 (Primrose or Gardenia) is left out. Gardenia,
// Bluebell and Begonia have no ordinary photos, so their pictures are stills taken from their own panoramas
// (img/rooms/<slug>/tour-N.webp). The villa's shared spaces close Primrose's and Gardenia's photos.
// Begonia and Bluebell are in Sai Sundara (client, 23 Dec 2026), so they show only their own room.
const b3 = (n: number) => `/img/building-3/dsc0${n}.webp`;
const tourStills = (slug: string, count: number) => Array.from({ length: count }, (_, i) => `/img/rooms/${slug}/tour-${i + 1}.webp`);
export const billiards = ["/img/sai-kuteera/billiards-1.webp", "/img/sai-kuteera/billiards-2.webp"];
// 7 shared photos: with a large first photo and two per row, every room's grid ends on a full row.
const saiShared = [b3(4645), b3(4651), b3(4639), b3(4675), b3(4669), billiards[0], b3(4687)];
const saiNote = "The last photos show the spaces Sai Kuteera's guests share: living room, dining, kitchen, billiards & cards room and lawn.";
const fromTourNote = `Room photos are taken from this room's 360° tour. ${saiNote}`;
const ownTourNote = "These photos are taken from this room's 360° tour.";

// Which photo folder belongs to which room is set in scripts/optimize-images.mjs.
export const rooms: Room[] = [
  { slug: "magnolia", name: "Magnolia", type: "Superior", block: "STR Block · Ground Floor", desc: "Balcony with lake and estate views", guests: 2, beds: "1 king-size bed", bath: "Attached bathroom", price: 12000, photos: roomPhotos("magnolia", 4), tourUrl: roomTour(58) },
  { slug: "cosmos", name: "Cosmos", type: "Superior", block: "STR Block · First Floor", desc: "Balcony with lake view", guests: 2, beds: "1 king-size bed", bath: "Attached bathroom", price: 12000, photos: roomPhotos("cosmos", 6), tourUrl: roomTour(55) },
  { slug: "peony", name: "Peony", type: "Superior", block: "STR Block · First Floor", desc: "Balcony with lake and estate views", guests: 4, beds: "2 king-size beds", bath: "2 bathrooms", price: 20000, photos: roomPhotos("peony", 7), tourUrl: roomTour(56) },
  { slug: "oleander", name: "Oleander", type: "Superior", block: "STR Block · Second Floor", desc: "Balcony with lake and estate views", guests: 2, beds: "1 king-size bed", bath: "Attached bathroom", price: 12000, photos: roomPhotos("oleander", 7), tourUrl: roomTour(29) },
  { slug: "iris", name: "Iris", type: "Superior", block: "STR Block · Second Floor", desc: "Balcony with lake and estate views", guests: 4, beds: "2 king-size beds", bath: "2 bathrooms", price: 20000, photos: roomPhotos("iris", 10), tourUrl: roomTour(32) },
  { slug: "forget-me-not", name: "Forget-Me-Not", type: "Premium", block: "RR Block", desc: "Private balcony with lake view", guests: 2, beds: "1 king-size bed", bath: "Attached bathroom", price: 14000, photos: roomPhotos("forget-me-not", 7), tourUrl: roomTour(45) },
  { slug: "buttercup", name: "Buttercup", type: "Premium", block: "RR Block", desc: "Private balcony with lake view", guests: 2, beds: "1 king-size bed", bath: "Attached bathroom", price: 14000, photos: roomPhotos("buttercup", 8), tourUrl: roomTour(41) },
  { slug: "lavender", name: "Lavender", type: "Superior", block: "RR Block", desc: "Swimming pool view", guests: 2, beds: "1 king-size bed", bath: "Attached bathroom", price: 12000, photos: roomPhotos("lavender", 6), tourUrl: roomTour(48) },
  { slug: "sweet-pea", name: "Sweet Pea", type: "Superior", block: "RR Block", desc: "Estate view", guests: 2, beds: "1 king-size bed", bath: "Attached bathroom", price: 12000, photos: roomPhotos("sweet-pea", 7), tourUrl: roomTour(49) },
  { slug: "primrose", name: "Primrose", type: "Premium", block: "Sai Kuteera", desc: "Living and dining area with estate view", guests: 2, beds: "1 king-size bed", bath: "Attached bathroom", price: 14000, photos: [b3(4582), b3(4597), b3(4594), b3(4603), b3(4609), b3(4606), ...saiShared], photoNote: saiNote, tourUrl: roomTour(17) },
  { slug: "gardenia", name: "Gardenia", type: "Premium", block: "Sai Kuteera", desc: "Living and dining area with garden view", guests: 2, beds: "1 king-size bed", bath: "Attached bathroom", price: 14000, photos: [...tourStills("gardenia", 3), b3(4633), ...saiShared], photoNote: fromTourNote, tourUrl: roomTour(14) },
  { slug: "begonia", name: "Begonia", type: "Deluxe", block: "Sai Sundara · Ground Floor", desc: "Family room with coffee estate views", guests: 4, beds: "2 queen-size beds", bath: "1 bathroom", price: 15000, photos: tourStills("begonia", 5), photoNote: ownTourNote, tourUrl: roomTour(22) },
  { slug: "bluebell", name: "Bluebell", type: "Premium", block: "Sai Sundara · First Floor", desc: "Living and dining area and a private balcony facing the courtyard", guests: 2, beds: "1 king-size bed", bath: "Attached bathroom", price: 14000, photos: tourStills("bluebell", 5), photoNote: ownTourNote, tourUrl: roomTour(20) },
];

export const getRoom = (slug: string) => rooms.find((r) => r.slug === slug);
export const BREAKFAST = "Breakfast included";
// The brochure's room types, in its order, with its line for each.
export const roomTypes: { type: RoomType; note: string }[] = [
  { type: "Deluxe", note: "Accommodation for four guests." },
  { type: "Superior", note: "Spacious rooms for four guests, and rooms for two with lake, pool or estate views." },
  { type: "Premium", note: "Accommodation for two guests, with private balconies or a shared living and dining area." },
];

// ---- Gallery --------------------------------------------------------------
export type Photo = { src: string; alt: string };

const resort = (n: number, alt: string): Photo => ({ src: webp("resort", [n])[0], alt });

const aerialDusk = { src: drone[0], alt: "Villa Vaasa beside its private lake at dusk" };
const aerialNight = { src: drone[1], alt: "The lit trail around the lake, seen from above at night" };
const lakeBalcony = { src: "/img/rooms/buttercup/02.webp", alt: "Lake view from a room balcony" };
const trailBalcony = { src: "/img/rooms/iris/05.webp", alt: "Balcony overlooking the lake and walking trail" };
const pool = resort(4350, "Open-air swimming pool with sun loungers");
const sculpture = resort(4702, "Garden sculpture among tropical plants");
const savoury = resort(4719, "Savoury restaurant beside the pool");
const lounge = { src: reception[1], alt: "Guest lounge and reception" };
const play = resort(4380, "Little Vaasa children's play area");

export const galleryGroups: { id: string; title: string; photos: Photo[] }[] = [
  { id: "lake", title: "Lake & Aerial Views", photos: [aerialDusk, aerialNight, lakeBalcony, trailBalcony] },
  {
    id: "pool",
    title: "Pool & Garden",
    photos: [
      pool,
      resort(4332, "Loungers and umbrellas on the pool deck"),
      resort(4341, "Swimming pool between the resort buildings"),
      resort(4347, "Pool with the restaurant behind"),
      resort(4353, "Pool deck facing the estate"),
      resort(4338, "Poolside loungers under red umbrellas"),
      resort(4365, "Pool with an open-air pavilion behind"),
      sculpture,
    ],
  },
  { id: "dining", title: "Dining & Lounge", photos: [savoury, lounge, { src: reception[0], alt: "Guest lounge with wide estate views" }] },
  { id: "play", title: "Little Vaasa", photos: [play, resort(4383, "Swings and slides at Little Vaasa")] },
  {
    id: "games",
    title: "Billiards & Cards Room",
    photos: [
      { src: billiards[0], alt: "Billiards table, card table and darts under a timber ceiling at Sai Kuteera" },
      { src: billiards[1], alt: "Billiards & cards room with a carved mirror and lounge chairs" },
    ],
  },
  {
    id: "estate",
    title: "Estate & Buildings",
    photos: [
      { src: reception[2], alt: "Villa Vaasa reception building" },
      { src: building3[17], alt: "Villa with lawn and stone path" },
      { src: building3[16], alt: "Villa lawn beside the estate trees" },
      { src: "/img/rooms/cosmos/05.webp", alt: "Guest rooms beside the garden path in the evening" },
      resort(4395, "Estate harvest drying in the sun"),
    ],
  },
  {
    id: "rooms",
    title: "Rooms",
    photos: rooms.map((r) => ({ src: r.photos[0], alt: `${r.name}, ${r.block}` })),
  },
];

// Home page picks: the first is shown large.
export const homeGallery = [aerialDusk, pool, lounge, savoury, lakeBalcony, play, sculpture, trailBalcony, aerialNight];

// ---- Day Out package --------------------------------------------------------
// From the client's Day Out sheet (21 Dec 2026). GST rate is as the client gave it: confirm with their CA.
export const dayOut = {
  hours: "10:00 AM – 6:00 PM",
  poolHours: "10:00 AM – 5:00 PM",
  // [particulars, adult, child 5-12]
  tariff: [
    ["Activities & Facilities", 1500, 1000],
    ["Restaurant Cover Charge", 1000, 500],
  ] as [string, number, number][],
  gstRate: 0.18,
  children: ["Children below 5 years: complimentary admission.", "Children above 12 years: full adult tariff."],
  activities: [
    { title: "Indoor Games", items: ["Chess", "Carrom", "Snooker", "Mini soccer"] },
    { title: "Outdoor Games", items: ["Badminton", "Basketball"] },
    { title: "Other Facilities", items: ["Swimming pool", "Bicycle rides", "Vaasa Lake & walking trail", "Vaasa Pavilion", "Little Vaasa"] },
  ],
  dining: "Choose from the Savoury à la carte menu against your restaurant cover charge. Orders above the cover charge are billed separately.",
  dos: [
    "Register at reception upon arrival.",
    "Wear appropriate swimming attire.",
    "Supervise children at all times.",
    "Keep the property clean.",
    "Respect the privacy of resident guests.",
    "Handle recreational equipment responsibly.",
    "Follow safety instructions from staff.",
    "Keep to the Day Out timings.",
  ],
  donts: [
    "No outside food, beverages or alcohol.",
    "No swimming or fishing in Vaasa Lake.",
    "No loud music or portable speakers.",
    "No feeding or disturbing aquatic life.",
    "No access to guest rooms or restricted areas.",
    "No food, beverages or glassware inside the pool.",
    "No smoking outside designated areas.",
    "No damage to property or landscaping.",
  ],
  terms: [
    "Admission is subject to resort occupancy and facility capacity.",
    "Reservations are recommended on weekends and public holidays.",
    "Common changing rooms are available.",
    "Towels may be provided free or against a refundable deposit.",
    "Activities depend on weather and operating conditions.",
    "Any damage to resort property or equipment is chargeable.",
    "Accommodation is not included in the package.",
    "Management may end access for misconduct or breaking the guest guidelines.",
    "Tariffs are exclusive of GST and subject to availability and seasonal changes.",
  ],
};

// ---- Experiences ----------------------------------------------------------
export const experiences: { name: string; note: string; tourNode?: number }[] = [
  { name: "Reception & Guest Lounge", note: "Rich wooden finishes and lake-facing spaces for an unhurried welcome" },
  { name: "Open-air Swimming Pool", note: "An expansive pool with sun loungers, umbrellas and a spacious deck" },
  { name: "Savoury", note: "A bright, open restaurant serving fusion flavours beside pool and lake views" },
  { name: "Spiritz Bar", note: "An open-air poolside and lakeside bar made for golden-hour conversations" },
  { name: "Vaasa Lake & Pavilion", note: "Natural lakeside life and a peaceful pavilion overlooking the water" },
  { name: "The Vaasa Trail", note: "An illuminated walking trail through vegetation around the private lake" },
  { name: "Little Vaasa", note: "Swings, slides, seesaws and a trampoline for young adventurers" },
  { name: "Billiards & Cards Room", note: "A billiards (snooker) table, card table and darts under a timber ceiling at Sai Kuteera", tourNode: 19 },
  { name: "Rooms & Accommodation", note: "Bright, spacious interiors with warm wooden accents and comfortable seating" },
];

// ---- Facilities -----------------------------------------------------------
export const facilities = [
  { title: "Indoor Games", items: ["Billiards & snooker room", "Cards & darts", "Chess", "Carrom", "Table tennis", "Mini soccer"] },
  { title: "Outdoor Games", items: ["Shuttle badminton", "Basketball"] },
  { title: "More to Enjoy", items: ["Swimming pool", "Bicycles", "Little Vaasa play area", "Bonfire (weather permitting)", "Savoury restaurant", "Spiritz Bar"] },
];

// ---- Guest rules ----------------------------------------------------------
// From the client's policy text (20 Dec 2026). It named another resort, so the client must confirm it.
export const policyGroups = [
  {
    title: "Arrival & Departure",
    rules: [
      ["Photo ID", "A valid government-issued photo ID is mandatory for all guests at check-in."],
      ["Early Check-in & Late Check-out", "Both are subject to availability. Guaranteed early check-in may require pre-registration and advance payment."],
      ["Special Requests", "Special room requests are subject to availability and cannot be guaranteed."],
      ["Bills", "Digital bills are provided. Please ask if you would like a printed copy."],
      ["Visitors", "Visitors must register at the front desk on arrival and may use only public areas such as the reception, restaurant and Spiritz Bar. Resort amenities are exclusively for registered guests."],
      ["Drivers", "For drivers, only food and restroom facilities are available."],
    ],
  },
  {
    title: "Conduct & Safety",
    rules: [
      ["No Smoking", "Smoking is strictly prohibited in all indoor areas and guest rooms. Please use only designated smoking areas, if available."],
      ["Children's Safety", "Children must not be left unattended at any time. They must remain under the supervision of a parent, guardian, or responsible adult."],
      ["Outside Food & Beverages", "Outside food, beverages and alcohol are strictly prohibited. Please enjoy the food and drinks from our in-house outlets."],
      ["Cooking in Rooms", "Cooking inside guest rooms is strictly prohibited. Only the kettle and refrigerator provided by the resort may be used."],
      ["Fireworks", "Fireworks and inflammable items are strictly prohibited."],
      ["Pets", "Pets are not allowed."],
      ["Damage or Loss", "Charges apply for any missing or damaged room amenities."],
    ],
  },
  {
    title: "Dining & Outlets",
    rules: [
      ["Buffet Food in Guest Rooms", "Buffet food is not permitted to be carried to or consumed in guest rooms. Please enjoy buffet meals in the designated dining area."],
      ["Outlet Operating Hours", "Food and beverage service is available only during each outlet's operating hours. Orders cannot be taken after the official closing time."],
      ["Spiritz Bar Tables", "Table reservations are subject to availability. We recommend reserving in advance."],
    ],
  },
  {
    title: "Pool, Lake & Activities",
    rules: [
      ["Outdoor Activity Timings", "Morning: 9:00 AM to 12:00 PM. Evening: 4:00 PM to 7:00 PM."],
      ["Swimming Pool Attire", "The pool may be used only by guests wearing appropriate swimming costumes. Regular clothing is not permitted in the pool."],
      ["Lake-Side Cycling Safety", "Children are not permitted to ride bicycles along the lake-side area without the direct supervision of a parent, guardian, or designated adult guide."],
      ["Use of Facilities", "Please follow all resort safety guidelines. The swimming pool, sports facilities, estate walk, cycling and other recreational activities are used entirely at the guest's own risk. Villa Vaasa shall not be liable for any loss, damage, injury or accident arising from their use."],
    ],
  },
];

export const natureAdvisory =
  "Our resort is nestled amidst nature. You may occasionally encounter birds, frogs, insects, small rodents or other harmless wildlife. Please do not be alarmed. Respect the environment, avoid disturbing wildlife, and tell our team immediately if you need any help.";

// Draft wording: have the client (and their adviser) review it before launch.
export const privacySections = [
  ["What we collect", "When you send a booking request, we collect your name, phone number, email, city, nationality, stay details, children's ages, any special requests and a copy of your identity document."],
  ["Why we collect it", "We use these details to check availability, contact you, prepare your stay and identify our guests. We do not sell your details or use them for advertising."],
  ["How it is handled", "Your request and ID are sent by email to our reservations team. This website does not store them. Our email service providers process the message for us and may keep a copy."],
  ["Who can see it", "Only resort staff who handle reservations and check-in. We share details with the authorities only where the law requires it."],
  ["How long we keep it", "Only as long as needed for your request, your stay and any records the law requires us to keep."],
  ["Your choices", `You can ask to see, correct or delete your details, or withdraw your consent, by writing to ${resortEmail} or calling ${resortPhone}. If you prefer not to upload your ID online, call us to book instead.`],
];

export const faqs = [
  ["Where is Villa Vaasa located?", `Villa Vaasa is a boutique resort among coffee estates, beside a private lake, at ${resortAddress}. Chikkamagaluru is also spelt Chikmagalur.`],
  ["How far is Villa Vaasa from Bengaluru?", `${fromBengaluru}. Travel time varies with traffic and road works.`],
  ["How many rooms does Villa Vaasa have, and what do they cost?", `Villa Vaasa has ${rooms.length} rooms. Tariffs range from ${inr(Math.min(...rooms.map((r) => r.price)))} to ${inr(Math.max(...rooms.map((r) => r.price)))} plus GST, depending on the room. Most rooms are for two guests; ${rooms.filter((r) => r.guests === 4).map((r) => r.name).join(", ").replace(/, ([^,]+)$/, " and $1")} are for four.`],
  ["Is breakfast included?", "Yes. Breakfast is included in every room tariff."],
  ["Can I see the rooms before I book?", "Yes. Every room page has photos and a 360° tour of that room."],
  ["What is there to do at Villa Vaasa?", "Guests can swim in the open-air pool, walk the Vaasa Trail around the private lake, ride bicycles, and play billiards, snooker, table tennis, carrom, chess, badminton and basketball. Children have the Little Vaasa play area. Bonfires depend on the weather."],
  ["How do I book a room?", "Use the Book Now page to choose your room and dates and send a booking request. Our team will check availability and contact you to confirm. You can also call or WhatsApp us."],
  ["What are the check-in and check-out times?", `Check-in is from ${CHECK_IN} and check-out is by ${CHECK_OUT}. Early check-in and late check-out depend on availability.`],
  ["What ID do I need?", "Every guest must show a valid government-issued photo ID at check-in."],
  ["Are pets allowed?", "No, pets are not allowed at the resort."],
  ["Which mobile networks work at the resort?", "Airtel and Jio mobile networks are available."],
  ["When is the Savoury restaurant open?", "Breakfast 8:00 AM to 10:00 AM, lunch 12:30 PM to 3:00 PM and dinner 7:00 PM to 10:15 PM. See the full menu on our Dining page."],
  ["Can I visit for the day without staying?", "Yes. Our Day Out package (10:00 AM to 6:00 PM) includes activities, the pool and a restaurant cover charge. See the Day Out page for prices."],
  ["Can I stay with children?", "Yes. Children are welcome, but they must remain under the direct supervision of a parent, guardian, or responsible adult."],
  ["Is extra bedding available?", `Yes. Every room can accommodate one extra bed at ${inr(EXTRA_BED)} plus GST, subject to room suitability and availability.`],
  ["Are outside food and alcohol allowed?", "Outside food and outside alcoholic beverages are not permitted. Please use the resort's in-house dining and beverage outlets."],
  ["What are the pool rules?", "Guests may use the pool only while wearing appropriate swimming costumes."],
];
