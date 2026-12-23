import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import { resortLocation, siteUrl } from "@/data/resort";
import { pageMeta, resortLd } from "@/data/seo";

// Headings: Cinzel, Roman inscription capitals like the lettering in the client's logo.
const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

// Taglines only (Cinzel has no italic).
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
});

// Defaults; each page sets its own through pageMeta() in src/data/seo.ts.
const { title, description, openGraph } = pageMeta("/");
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Villa Vaasa",
  title,
  description,
  openGraph,
  // Google Search Console. A "Domain" property needs the same code as a DNS TXT record instead (Squarespace).
  verification: { google: "ekk6G0ybguWn10O5op-vo83Bxf2M2yOi7Ljn8APT3qU" },
  other: {
    "geo.region": "IN-KA",
    "geo.placename": "Chikkamagaluru, Karnataka",
    "geo.position": `${resortLocation.lat};${resortLocation.lng}`,
    ICBM: `${resortLocation.lat}, ${resortLocation.lng}`,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cinzel.variable} ${cormorant.variable} ${jost.variable} antialiased`}>
      <body className="min-h-screen">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <JsonLd data={resortLd} />
        {children}
      </body>
    </html>
  );
}
