import {
  about, BREAKFAST, CHECK_IN, CHECK_OUT, facilities, faqs, fromBengaluru, inr, resortAddress, resortEmail, resortMapsUrl, resortPhone,
  rooms, siteUrl,
} from "@/data/resort";
import { pages } from "@/data/seo";

// A plain-text summary of the resort for AI assistants (llmstxt.org), built from the same data as the pages.
export function GET() {
  const text = `# Villa Vaasa

> ${about[0]}

${about[1]}

- Address: ${resortAddress}, India (Chikkamagaluru is also spelt Chikmagalur)
- Map: ${resortMapsUrl}
- Getting here: ${fromBengaluru}
- Phone and WhatsApp: ${resortPhone}
- Email: ${resortEmail}
- Check-in from ${CHECK_IN}, check-out by ${CHECK_OUT}
- Booking: guests send a request at ${siteUrl}/book; the team checks availability and confirms

## Rooms
Tariffs exclude GST and depend on availability. ${BREAKFAST}.

${rooms.map((r) => `- [${r.name}](${siteUrl}/rooms/${r.slug}): ${r.type} room, ${r.desc}. ${r.guests} guests, ${r.beds}, ${r.bath.toLowerCase()}. ${inr(r.price)} + GST`).join("\n")}

## Facilities
${facilities.map((f) => `- ${f.title}: ${f.items.join(", ")}`).join("\n")}

## Pages
${Object.entries(pages).map(([path, p]) => `- [${p.name}](${siteUrl}${path === "/" ? "" : path}): ${p.description}`).join("\n")}

## Questions and answers
${faqs.map(([q, a]) => `### ${q}\n${a}`).join("\n\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
