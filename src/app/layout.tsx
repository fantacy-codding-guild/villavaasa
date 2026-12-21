import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { drone, siteUrl } from "@/data/resort";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  openGraph: { siteName: "Villa Vaasa", type: "website", locale: "en_IN", images: [drone[0]] },
  title: "Villa Vaasa | Boutique Resort in Chikkamagaluru",
  description:
    "A boutique resort amid coffee estates and a private lake in Chikkamagaluru, Karnataka. A beautiful Vaasa for you.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable} antialiased`}>
      <body className="min-h-screen">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}.draw,.fade-in{opacity:1!important;stroke-dashoffset:0!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
