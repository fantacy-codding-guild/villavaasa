// All search text lives here: each page's title, description and keywords, plus the structured data (JSON-LD)
// that search engines and AI assistants read. Prices and facts come from resort.ts, so they never disagree with
// the pages. "Chikmagalur" is used next to the official "Chikkamagaluru" because guests search for both.
import type { Metadata } from "next";
import {
  about, BREAKFAST, dayOut, drone, facilities, faqs, inr, resortAddress, resortEmail, resortLocation, resortMapsUrl,
  resortPhone, rooms, siteUrl, type Room,
} from "@/data/resort";

type PageSeo = { name: string; title: string; description: string; keywords: string[]; image?: string };

const prices = rooms.map((r) => r.price);
export const fromPrice = Math.min(...prices);
const toPrice = Math.max(...prices);
const dayOutPrice = (i: 1 | 2) => dayOut.tariff.reduce((total, row) => total + row[i], 0); // + GST

// `name` is the page's label in the breadcrumb.
export const pages = {
  "/": {
    name: "Home",
    title: "Villa Vaasa | Boutique Resort in Chikkamagaluru (Chikmagalur)",
    description: `Boutique resort in Chikkamagaluru (Chikmagalur) among coffee estates and a private lake. ${rooms.length} rooms with breakfast, a pool, restaurant and 360° room tours.`,
    keywords: ["Villa Vaasa", "resort in Chikmagalur", "boutique resort Chikkamagaluru", "coffee estate resort Chikmagalur", "lake resort Chikmagalur", "resort with swimming pool Chikmagalur", "family resort Chikmagalur", "weekend getaway from Bangalore"],
  },
  "/rooms": {
    name: "Rooms",
    title: "Rooms & Tariffs in Chikmagalur | Villa Vaasa Resort",
    description: `${rooms.length} rooms at Villa Vaasa, Chikkamagaluru, from ${inr(fromPrice)} + GST with breakfast. Lake, pool and estate views for 2 or 4 guests, each with a 360° tour.`,
    keywords: ["rooms in Chikmagalur", "Villa Vaasa room price", "resort rooms Chikkamagaluru tariff", "lake view room Chikmagalur", "family room Chikmagalur", "rooms with balcony Chikmagalur"],
    image: "/img/rooms/peony/01.webp",
  },
  "/gallery": {
    name: "Gallery",
    title: "Photos of the Lake, Pool & Rooms | Villa Vaasa, Chikmagalur",
    description: "See Villa Vaasa in Chikkamagaluru: photos of the private lake, open-air pool, coffee estate, Savoury restaurant, play area, billiards room and all the rooms.",
    keywords: ["Villa Vaasa photos", "Chikmagalur resort photos", "lake resort images Chikkamagaluru", "coffee estate stay photos"],
    image: drone[1],
  },
  "/dining": {
    name: "Dining",
    title: "Savoury Restaurant & Menu | Villa Vaasa, Chikmagalur",
    description: "Full menu and prices at Savoury, the restaurant at Villa Vaasa, Chikkamagaluru: Indian, Chinese, Continental and Malnad dishes for breakfast, lunch and dinner.",
    keywords: ["Savoury restaurant Chikmagalur", "restaurant in Chikkamagaluru", "Malnad food Chikmagalur", "Villa Vaasa menu", "resort restaurant Chikmagalur"],
    image: "/img/resort/dsc04719.webp",
  },
  "/day-out": {
    name: "Day Out",
    title: "Day Out Package in Chikmagalur with Pool | Villa Vaasa",
    description: `Day Out at Villa Vaasa, Chikkamagaluru, 10 AM to 6 PM: pool, games, cycling, lake trail and a restaurant cover charge. ${inr(dayOutPrice(1))} per adult + GST.`,
    keywords: ["day out in Chikmagalur", "day outing resort Chikkamagaluru", "resort day package Chikmagalur", "swimming pool day visit Chikmagalur", "Villa Vaasa day out price"],
    image: "/img/resort/dsc04350.webp",
  },
  "/book": {
    name: "Book",
    title: "Book Your Stay in Chikmagalur | Villa Vaasa",
    description: "Send a booking request to Villa Vaasa, Chikkamagaluru. Choose your room and dates, and our team will check availability and contact you to confirm.",
    keywords: ["book Villa Vaasa", "Chikmagalur resort booking", "book resort in Chikkamagaluru", "Villa Vaasa contact number"],
  },
  "/faq": {
    name: "FAQ",
    title: "FAQ: Location, Rooms, Check-in & Food | Villa Vaasa",
    description: "Answers about Villa Vaasa, Chikkamagaluru: how to reach us from Bengaluru, room prices, breakfast, check-in times, ID, pets, children, the pool and day visits.",
    keywords: ["Villa Vaasa location", "Bangalore to Chikmagalur resort distance", "Villa Vaasa check-in time", "Villa Vaasa pets", "Villa Vaasa FAQ"],
  },
  "/policies": {
    name: "Guest Rules",
    title: "Guest Rules & Check-in Times | Villa Vaasa, Chikmagalur",
    description: "Check-in and check-out times, ID, pool, food, smoking, pet and visitor rules for guests staying at Villa Vaasa, Chikkamagaluru.",
    keywords: ["Villa Vaasa policies", "Villa Vaasa check-in check-out", "resort rules Chikmagalur"],
  },
  "/privacy": {
    name: "Privacy",
    title: "Privacy Notice | Villa Vaasa, Chikkamagaluru",
    description: "How Villa Vaasa uses and protects the details and identity document you send with a booking request, and how to ask for them to be corrected or deleted.",
    keywords: ["Villa Vaasa privacy notice"],
  },
} satisfies Record<string, PageSeo>;

export type PagePath = keyof typeof pages;

export const roomSeo = (room: Room): PageSeo => ({
  name: room.name,
  title: `${room.name}, ${room.type} Room in Chikmagalur | Villa Vaasa`,
  // Price and guests come first: search results cut the end of a long description.
  description: `${room.name} at Villa Vaasa, Chikkamagaluru: ${room.guests} guests, ${room.beds}, ${inr(room.price)} + GST with breakfast. ${room.desc}. See it in 360°.`,
  keywords: [`${room.name} Villa Vaasa`, `${room.type} room Chikmagalur`, room.guests > 2 ? "family room Chikmagalur" : "couple room Chikmagalur", ...(/lake/i.test(room.desc) ? ["lake view room Chikmagalur"] : []), ...(/pool/i.test(room.desc) ? ["pool view room Chikmagalur"] : []), ...(/balcony/i.test(room.desc) ? ["room with balcony Chikmagalur"] : [])],
  image: room.photos[0],
});

// Title, description, keywords, canonical link and share preview for one page.
function toMetadata(path: string, seo: PageSeo): Metadata {
  const { title, description, keywords, image = drone[0] } = seo;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "Villa Vaasa", type: "website", locale: "en_IN", images: [{ url: image, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
export const pageMeta = (path: PagePath) => toMetadata(path, pages[path]);
export const roomMeta = (room: Room) => toMetadata(`/rooms/${room.slug}`, roomSeo(room));

// ---- Structured data (schema.org) -------------------------------------------
// Only facts shown on the site. No star ratings or reviews: there are none to quote, and invented ones break
// Google's rules. Prices are marked as excluding tax.
const abs = (path: string) => siteUrl + (path === "/" ? "" : path);
const resortId = `${siteUrl}/#resort`;
const price = (amount: number) => ({
  "@type": "UnitPriceSpecification", price: amount, priceCurrency: "INR", valueAddedTaxIncluded: false,
});

export const resortLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Resort",
      "@id": resortId,
      name: "Villa Vaasa",
      alternateName: "Villa Vaasa Homestay", // the name on the resort's Google Maps listing
      slogan: "A beautiful Vaasa for you",
      description: about.slice(0, 2).join(" "),
      url: siteUrl,
      logo: abs("/img/logo.png"),
      image: [drone[0], "/img/resort/dsc04350.webp", "/img/resort/dsc04719.webp", "/img/rooms/peony/01.webp"].map(abs),
      telephone: resortPhone,
      email: resortEmail,
      address: {
        "@type": "PostalAddress", streetAddress: "Jodhal", addressLocality: "Chikkamagaluru", addressRegion: "Karnataka", postalCode: "577130", addressCountry: "IN",
      },
      geo: { "@type": "GeoCoordinates", latitude: resortLocation.lat, longitude: resortLocation.lng },
      hasMap: resortMapsUrl,
      checkinTime: "14:00",
      checkoutTime: "12:00",
      numberOfRooms: rooms.length,
      priceRange: `${inr(fromPrice)} - ${inr(toPrice)} + GST`,
      currenciesAccepted: "INR",
      petsAllowed: false,
      amenityFeature: [BREAKFAST, ...facilities.flatMap((f) => f.items)].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    },
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: "Villa Vaasa", url: siteUrl, inLanguage: "en-IN", publisher: { "@id": resortId } },
  ],
};

const trail = (steps: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: steps.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});
const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });
export const pageLd = (path: PagePath, ...extra: object[]) => graph(trail([["Home", "/"], [pages[path].name, path]]), ...extra);

export const roomLd = (room: Room) => {
  const url = abs(`/rooms/${room.slug}`);
  return graph(trail([["Home", "/"], ["Rooms", "/rooms"], [room.name, `/rooms/${room.slug}`]]), {
    "@type": "Offer",
    url,
    offeredBy: { "@id": resortId },
    price: room.price,
    priceCurrency: "INR",
    priceSpecification: price(room.price),
    itemOffered: {
      "@type": "HotelRoom",
      "@id": `${url}#room`,
      name: `${room.name}, ${room.type} Room`,
      description: `${room.desc}. ${BREAKFAST}.`,
      url,
      image: room.photos.slice(0, 5).map(abs),
      containedInPlace: { "@id": resortId },
      occupancy: { "@type": "QuantitativeValue", maxValue: room.guests, unitText: "guests" },
      bed: { "@type": "BedDetails", numberOfBeds: parseInt(room.beds), typeOfBed: room.beds.replace(/^\d+ |s$/g, "") },
      numberOfBathroomsTotal: parseInt(room.bath) || 1, // "Attached bathroom" = 1
    },
  });
};

export const roomListLd = {
  "@type": "ItemList",
  name: "Rooms at Villa Vaasa",
  numberOfItems: rooms.length,
  itemListElement: rooms.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.name, url: abs(`/rooms/${r.slug}`) })),
};

const daily = (opens: string, closes: string) => ({
  "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens, closes,
});
export const restaurantLd = {
  "@type": "Restaurant",
  "@id": `${siteUrl}/dining#restaurant`,
  name: "Savoury at Villa Vaasa",
  url: abs("/dining"),
  image: abs("/img/resort/dsc04719.webp"),
  telephone: resortPhone,
  address: resortAddress,
  containedInPlace: { "@id": resortId },
  servesCuisine: ["North Indian", "South Indian", "Malnad", "Chinese", "Continental"],
  hasMenu: abs("/dining"),
  // Same hours as in menu.ts.
  openingHoursSpecification: [daily("08:00", "10:00"), daily("12:30", "15:00"), daily("19:00", "22:15")],
};

export const dayOutLd = {
  "@type": "Service",
  name: "Villa Vaasa Day Out",
  description: pages["/day-out"].description,
  url: abs("/day-out"),
  provider: { "@id": resortId },
  areaServed: "Chikkamagaluru",
  offers: ([["Adult", 1], ["Child, 5 to 12 years", 2]] as const).map(([name, i]) => ({
    "@type": "Offer", name, price: dayOutPrice(i), priceCurrency: "INR", priceSpecification: price(dayOutPrice(i)),
  })),
};

export const faqLd = {
  "@type": "FAQPage",
  mainEntity: faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
};
