import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, DM_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import MobileCTABar from "@/components/MobileCTABar";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "JM Electrical & Testing Ltd | NICEIC Electrician Oxfordshire & Buckinghamshire",
    template: "%s | JM Electrical & Testing Ltd",
  },
  description:
    "JM Electrical & Testing Ltd — NICEIC registered electrician with 12+ years experience. Domestic & commercial electrical services across Oxfordshire and Buckinghamshire. Free quotes. Call 07852 720840.",
  keywords: [
    "electrician Oxfordshire",
    "electrician Buckinghamshire",
    "NICEIC electrician Oxford",
    "EICR Oxfordshire",
    "EV charger installation Oxfordshire",
    "consumer unit upgrade Oxford",
    "kitchen electrical Bicester",
    "commercial electrician Aylesbury",
    "electrical testing Didcot",
    "smart home electrician Banbury",
  ],
  openGraph: {
    title: "JM Electrical & Testing Ltd | NICEIC Electrician Oxfordshire & Buckinghamshire",
    description:
      "NICEIC registered electrician. 12+ years experience. Domestic & commercial. Free no-obligation quotes across Oxfordshire & Buckinghamshire.",
    type: "website",
    locale: "en_GB",
    url: "https://www.jmelectricalandtesting.co.uk",
    siteName: "JM Electrical & Testing Ltd",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "JM Electrical & Testing Ltd" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "JM Electrical & Testing Ltd | NICEIC Electrician",
    description: "12+ years experience. NICEIC registered. Serving Oxfordshire & Buckinghamshire.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${plusJakarta.variable} ${inter.variable} ${dmMono.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#0D1B2A" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Electrician",
              name: "JM Electrical & Testing Ltd",
              url: "https://www.jmelectricalandtesting.co.uk",
              telephone: "+447852720840",
              email: "jamie@jmelectricalandtesting.co.uk",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Arncott",
                addressRegion: "Oxfordshire",
                addressCountry: "GB",
              },
              areaServed: [
                { "@type": "City", name: "Oxford" },
                { "@type": "City", name: "Didcot" },
                { "@type": "City", name: "Bicester" },
                { "@type": "City", name: "Banbury" },
                { "@type": "City", name: "Aylesbury" },
                { "@type": "City", name: "High Wycombe" },
                { "@type": "City", name: "Thame" },
                { "@type": "City", name: "Wallingford" },
              ],
              hasCredential: {
                "@type": "EducationalOccupationalCredential",
                name: "NICEIC Registered",
              },
              priceRange: "££",
              sameAs: [],
            }),
          }}
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingCTA />
        <MobileCTABar />
      </body>
    </html>
  );
}
