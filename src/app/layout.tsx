import type { Metadata } from "next";
import {
  Playfair_Display,
  Cormorant_Garamond,
  Inter,
  DM_Sans,
} from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/providers/StoreProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { QuickViewModal } from "@/components/product/QuickViewModal";
import { BackToTop } from "@/components/layout/BackToTop";
import { getSiteUrl } from "@/lib/site-url";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "LUXEAURIC Atelier | Luxury Haute Parfumerie & Extraits de Parfum",
    template: "%s | LUXEAURIC Atelier",
  },
  description:
    "Discover LUXEAURIC Atelier — slow-macerated Extraits de Parfum crafted between Grasse and India. Explore Oud, Floral, Woody, Citrus, and Bespoke Gift Coffrets.",
  keywords: [
    "luxury perfume",
    "extrait de parfum",
    "oud perfume India",
    "niche fragrances",
    "LUXEAURIC Atelier",
    "long lasting luxury perfume",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "LUXEAURIC Atelier",
    title: "LUXEAURIC Atelier | Your Scent. Your Signature.",
    description:
      "Discover fragrances that define your personality and leave a lasting impression.",
    images: [{ url: "/images/luxeauric-logo.png", width: 1200, height: 800, alt: "LUXEAURIC Atelier" }],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "LUXEAURIC Atelier",
    url: siteUrl,
    logo: `${siteUrl}/images/luxeauric-logo.png`,
    sameAs: ["https://instagram.com", "https://facebook.com"],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-22-4890-1920",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: "English",
    },
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${inter.variable} ${dmSans.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-ivory text-charcoal antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <StoreProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <QuickViewModal />
          <BackToTop />
        </StoreProvider>
      </body>
    </html>
  );
}
