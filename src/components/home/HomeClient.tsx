"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Star,
  CheckCircle2,
  Truck,
  ShieldCheck,
  Gem,
  RotateCcw,
} from "lucide-react";
import type { ProductDTO } from "@/types/store";
import { ProductCard } from "@/components/product/ProductCard";

interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  image: string;
}

interface CollectionItem {
  id: string;
  name: string;
  slug: string;
  subtitle?: string | null;
  description?: string | null;
  bannerImage: string;
}

interface ReviewItem {
  id: string;
  customerName: string;
  rating: number;
  title: string;
  comment: string;
  product: { name: string; slug: string };
}

interface HomeClientProps {
  categories: CategoryItem[];
  collections: CollectionItem[];
  bestSellers: ProductDTO[];
  newArrivals: ProductDTO[];
  allProductsForDiscovery: ProductDTO[];
  reviews: ReviewItem[];
  heroHeadline: string;
  heroSubheadline: string;
  storyHeadline: string;
  storyBody: string;
}

const TRUST_STRIP = [
  {
    icon: Truck,
    title: "FREE SHIPPING",
    sub: "on orders above ₹1,999",
  },
  {
    icon: ShieldCheck,
    title: "100% AUTHENTIC",
    sub: "Extrait creations",
  },
  {
    icon: Gem,
    title: "PREMIUM QUALITY",
    sub: "long-lasting fragrances",
  },
  {
    icon: RotateCcw,
    title: "EASY RETURNS",
    sub: "within 14 days",
  },
];

const NOTE_FAMILIES = [
  {
    key: "OUD",
    label: "Oud",
    notes: "Wild Assam Agarwood · Kashmiri Saffron · Smoked Leather",
    mood: "Opulent liquid gold with a regal 16-hour trail.",
  },
  {
    key: "WOODY",
    label: "Woody",
    notes: "Sandalwood Mysore · Charred Cedar · Dry Vetiver",
    mood: "Warm architectural woods for timeless signature poise.",
  },
  {
    key: "FLORAL",
    label: "Floral",
    notes: "Centifolia Rose · Madurai Jasmine · Orris Butter",
    mood: "Luminous dawn petals wrapped in cashmere veil.",
  },
  {
    key: "CITRUS",
    label: "Citrus",
    notes: "Calabrian Bergamot · Tunisian Neroli · Amalfi Zest",
    mood: "Sunlit Mediterranean brightness with crystalline clarity.",
  },
  {
    key: "FRESH",
    label: "Fresh",
    notes: "Sea Salt Accord · White Musk · Alpine Cedar",
    mood: "Crisp mineral freshness balanced for all-day elegance.",
  },
  {
    key: "ORIENTAL",
    label: "Oriental",
    notes: "Benzoin Siam · Madagascar Vanilla · Omani Myrrh",
    mood: "Velvet spice and nocturnal amber seduction.",
  },
  {
    key: "GOURMAND",
    label: "Gourmand",
    notes: "Roasted Hazelnut · Dark Cacao · Salted Caramel",
    mood: "Dry, indulgent warmth crafted for intimate evenings.",
  },
];

function SectionHeading({
  title,
  eyebrow,
}: {
  title: string;
  eyebrow?: string;
}) {
  return (
    <div className="text-center">
      {eyebrow && (
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#89546F]">
          {eyebrow}
        </p>
      )}
      <div className="flex items-center justify-center gap-6">
        <span className="h-px flex-1 max-w-[180px] bg-[#210D1D]/15" />
        <h2 className="font-serif-display text-2xl font-normal uppercase tracking-[0.16em] text-[#210D1D] sm:text-3xl">
          {title}
        </h2>
        <span className="h-px flex-1 max-w-[180px] bg-[#210D1D]/15" />
      </div>
    </div>
  );
}

export function HomeClient({
  categories,
  collections,
  bestSellers,
  newArrivals,
  allProductsForDiscovery,
  reviews,
  storyBody,
}: HomeClientProps) {
  const [bestSellerPage, setBestSellerPage] = useState(0);
  const [bestSellerPaused, setBestSellerPaused] = useState(false);
  const [activeFamily, setActiveFamily] = useState("OUD");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<{
    type: "idle" | "loading" | "success" | "error";
    message?: string;
  }>({ type: "idle" });

  // Gentle auto-advance on the 4-column Best Sellers grid (pauses cleanly on hover)
  useEffect(() => {
    if (bestSellerPaused) return;
    const timer = setInterval(() => {
      setBestSellerPage((p) => (p === 0 ? 1 : 0));
    }, 6200);
    return () => clearInterval(timer);
  }, [bestSellerPaused]);

  const bestSellerSlides = [
    bestSellers.slice(0, 4),
    bestSellers.slice(4, 8).length > 0 ? bestSellers.slice(4, 8) : bestSellers.slice(0, 4),
  ];

  const activeNoteMeta =
    NOTE_FAMILIES.find((f) => f.key === activeFamily) || NOTE_FAMILIES[0];
  const discoveryMatches = allProductsForDiscovery
    .filter((p) => p.fragranceFamily === activeFamily)
    .slice(0, 4);

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterStatus({ type: "loading" });
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail, source: "Homepage" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNewsletterStatus({
          type: "error",
          message: data.error || "Unable to subscribe.",
        });
      } else {
        setNewsletterStatus({ type: "success", message: data.message });
        setNewsletterEmail("");
      }
    } catch {
      setNewsletterStatus({
        type: "error",
        message: "Connection error. Please try again.",
      });
    }
  };

  return (
    <div className="bg-[#F7F2E5] text-[#210D1D]">
      {/* 1. EDITORIAL BURGUNDY & CHAMPAGNE SILK HERO */}
      <section className="relative overflow-hidden bg-[#210D1D] text-[#F7F2E5]">
        <motion.div
          initial={{ scale: 1.04 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src="/images/hero-silk-flacon.jpg"
            alt="LUXEAURIC Extrait de Parfum bottle resting on draped champagne satin silk"
            fill
            priority
            sizes="100vw"
            className="object-cover object-right sm:object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #210D1D 0%, rgba(33,13,29,0.92) 34%, rgba(33,13,29,0.28) 62%, rgba(33,13,29,0.06) 100%)",
            }}
          />
        </motion.div>

        <div className="luxury-container relative z-10 flex min-h-[460px] items-center py-16 sm:min-h-[520px] lg:min-h-[560px] lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="max-w-lg"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#EDE1C9]/80">
              LUXEAURIC ATELIER
            </p>
            <h1 className="mt-4 font-serif-display text-4xl font-normal leading-[1.08] tracking-[-0.01em] text-[#F7F2E5] sm:text-5xl lg:text-[3.75rem]">
              <span className="block">Fragrance</span>
              <em className="block font-normal italic text-[#EDE1C9]">
                that stays with you.
              </em>
            </h1>

            <div className="my-6 h-px w-12 bg-[#EDE1C9]/35" />

            <p className="max-w-sm text-sm leading-relaxed text-[#F7F2E5]/80">
              Discover a curated collection of our Atelier&apos;s finest Extraits de Parfum, macerated ninety days in Grasse &amp; Kannauj.
            </p>

            <div className="mt-8">
              <Link href="/shop" className="btn-luxury-gold">
                EXPLORE COLLECTION <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. 4-COLUMN MINIMAL TRUST & SERVICE STRIP */}
      <section className="border-b border-[#210D1D]/10 bg-[#F7F2E5]">
        <div className="luxury-container grid grid-cols-2 divide-y divide-[#210D1D]/10 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-[#210D1D]/10">
          {TRUST_STRIP.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center justify-center gap-3.5 px-4 py-6 text-left"
              >
                <Icon className="h-5 w-5 shrink-0 text-[#481B35]/80" strokeWidth={1.4} />
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#210D1D]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#210D1D]/60">{item.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. BEST SELLERS — 4-COLUMN EDITORIAL STUDIO GALLERY */}
      <section
        onMouseEnter={() => setBestSellerPaused(true)}
        onMouseLeave={() => setBestSellerPaused(false)}
        className="luxury-container py-16 lg:py-20"
      >
        <div className="relative">
          <SectionHeading title="BEST SELLERS" />

          <div className="mt-3 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setBestSellerPage((p) => (p === 0 ? 1 : 0))}
              aria-label="Previous best sellers"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#210D1D]/20 text-[#210D1D] transition-colors hover:bg-[#210D1D] hover:text-[#F7F2E5]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setBestSellerPage((p) => (p === 1 ? 0 : 1))}
              aria-label="Next best sellers"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#210D1D]/20 text-[#210D1D] transition-colors hover:bg-[#210D1D] hover:text-[#F7F2E5]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={bestSellerPage}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4"
          >
            {bestSellerSlides[bestSellerPage].map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} variant="arch" />
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex items-center justify-center gap-3">
          {[0, 1].map((dot) => (
            <button
              key={dot}
              type="button"
              onClick={() => setBestSellerPage(dot)}
              aria-label={`Best sellers page ${dot + 1}`}
              className={`h-2 rounded-full transition-all ${
                bestSellerPage === dot ? "w-8 bg-[#210D1D]" : "w-2.5 bg-[#210D1D]/25"
              }`}
            />
          ))}
        </div>
      </section>

      {/* 4. 50/50 EDITORIAL SPLIT BRAND STORY BANNER ("More than a fragrance.") */}
      <section className="bg-[#210D1D] text-[#F7F2E5]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-center px-6 py-16 sm:px-14 lg:col-span-6 lg:px-20 lg:py-24"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#EDE1C9]/80">
              LUXEAURIC ATELIER
            </p>
            <h2 className="mt-4 font-serif-display text-3xl font-normal leading-tight text-[#F7F2E5] sm:text-4xl lg:text-[2.9rem]">
              More than a fragrance.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#F7F2E5]/80">
              {storyBody ||
                "A curated space for those who appreciate beauty in the details, elegance in simplicity, and luxury in every moment."}
            </p>
            <div className="mt-8">
              <Link href="/about" className="btn-luxury-gold">
                ABOUT US <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>

          <div className="relative min-h-[340px] overflow-hidden bg-[#170814] lg:col-span-6 lg:min-h-[450px]">
            <Image
              src="/images/editorial-blossom-silk.jpg"
              alt="Sculptural white magnolia blossom resting on deep burgundy silk"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 5. EXPLORE BY WARDROBE & SIGNATURE COLLECTIONS */}
      <section className="luxury-container py-16 lg:py-20">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#89546F]">
              Curated Houses
            </p>
            <h2 className="mt-1 font-serif-display text-2xl uppercase tracking-[0.12em] text-[#210D1D] sm:text-3xl">
              Explore Collections
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#210D1D] underline underline-offset-4 hover:text-[#89546F]"
          >
            View All 54 Creations →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/shop?category=${cat.slug}`}
              className="group relative block aspect-[4/5] overflow-hidden rounded-3xl border border-[#210D1D]/10 bg-[#210D1D]"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#210D1D]/90 via-[#210D1D]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-[#F7F2E5]">
                <h3 className="font-serif-display text-xl">{cat.name}</h3>
                {cat.description && (
                  <p className="mt-1 line-clamp-2 text-xs text-[#F7F2E5]/75">
                    {cat.description}
                  </p>
                )}
                <span className="mt-3 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#EDE1C9]">
                  Explore <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-5">
          {collections.map((col) => (
            <Link
              key={col.id}
              href={`/collections/${col.slug}`}
              className="group relative block aspect-[4/4.2] overflow-hidden rounded-3xl border border-[#210D1D]/10 bg-[#210D1D]"
            >
              <Image
                src={col.bannerImage}
                alt={col.name}
                fill
                sizes="(max-width: 768px) 50vw, 20vw"
                className="object-cover opacity-85 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#210D1D]/90 via-[#210D1D]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-[#F7F2E5]">
                <p className="text-[9px] uppercase tracking-[0.22em] text-[#EDE1C9]">
                  {col.subtitle || "Collection"}
                </p>
                <h3 className="mt-1 font-serif-display text-lg">{col.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. INTERACTIVE FRAGRANCE NOTES DISCOVERY + NEW ARRIVALS */}
      <section id="fragrance-discovery" className="border-y border-[#210D1D]/10 bg-[#EFE6D4]/35 py-16 lg:py-20">
        <div className="luxury-container">
          <SectionHeading title="DISCOVER BY NOTES" eyebrow="Interactive Scent Finder" />

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {NOTE_FAMILIES.map((fam) => {
              const active = activeFamily === fam.key;
              return (
                <button
                  key={fam.key}
                  type="button"
                  onClick={() => setActiveFamily(fam.key)}
                  className={`rounded-full border px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                    active
                      ? "border-[#210D1D] bg-[#210D1D] text-[#F7F2E5]"
                      : "border-[#210D1D]/20 bg-[#F7F2E5] text-[#210D1D] hover:border-[#210D1D]"
                  }`}
                >
                  {fam.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-3xl border border-[#210D1D]/12 bg-[#F7F2E5] px-6 py-5 sm:flex-row">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#89546F]">
                {activeNoteMeta.label} Accord Profile
              </p>
              <p className="mt-1 font-serif-display text-lg text-[#210D1D]">
                {activeNoteMeta.notes}
              </p>
              <p className="mt-0.5 text-xs text-[#210D1D]/65">{activeNoteMeta.mood}</p>
            </div>
            <Link
              href={`/shop?family=${activeFamily}`}
              className="btn-luxury-outline shrink-0 py-2.5"
            >
              View All {activeNoteMeta.label} Scents
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {discoveryMatches.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>

          {/* New Arrivals */}
          <div className="mt-16 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#89546F]">
                Fresh from the Atelier
              </p>
              <h2 className="mt-1 font-serif-display text-2xl uppercase tracking-[0.12em] text-[#210D1D] sm:text-3xl">
                New Arrivals
              </h2>
            </div>
            <Link
              href="/shop?sort=newest"
              className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#210D1D] underline underline-offset-4 hover:text-[#89546F]"
            >
              Explore New Launches →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.slice(0, 4).map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. CLIENT IMPRESSIONS */}
      <section className="luxury-container py-16 lg:py-20">
        <SectionHeading title="WORN & REMEMBERED" eyebrow="Connoisseur Voices" />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {reviews.slice(0, 3).map((rev) => (
            <div
              key={rev.id}
              className="flex flex-col justify-between rounded-3xl border border-[#210D1D]/15 bg-[#EFE6D4]/25 p-7"
            >
              <div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-[#89546F] text-[#89546F]"
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
                <h3 className="mt-3 font-serif-display text-lg text-[#210D1D]">
                  &ldquo;{rev.title}&rdquo;
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#210D1D]/75">
                  {rev.comment}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#210D1D]/10 pt-4">
                <div>
                  <p className="text-xs font-semibold text-[#210D1D]">
                    {rev.customerName}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#89546F]">
                    Verified Collector
                  </p>
                </div>
                <Link
                  href={`/product/${rev.product.slug}`}
                  className="text-[11px] font-medium text-[#210D1D] underline underline-offset-4 hover:text-[#89546F]"
                >
                  {rev.product.name}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. STAY IN TOUCH NEWSLETTER SPLIT BAR (EXACT REFERENCE MATCH) */}
      <section className="border-t border-[#210D1D]/10 bg-[#EFE6D4]/55 py-14">
        <div className="luxury-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#89546F]">
              STAY IN TOUCH
            </p>
            <h2 className="mt-2 max-w-md font-serif-display text-2xl font-normal leading-snug text-[#210D1D] sm:text-3xl">
              Be the first to know about new arrivals and exclusive offers.
            </h2>
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={handleNewsletter}
              className="flex flex-col gap-3 sm:flex-row sm:items-stretch"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 rounded-full border border-[#210D1D]/15 bg-[#F7F2E5] px-6 py-3.5 text-sm text-[#210D1D] placeholder:text-[#210D1D]/45 focus:border-[#210D1D] focus:outline-none"
              />
              <button
                type="submit"
                disabled={newsletterStatus.type === "loading"}
                className="shrink-0 rounded-full bg-[#89546F] px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F7F2E5] transition-colors hover:bg-[#481B35] disabled:opacity-50"
              >
                {newsletterStatus.type === "loading" ? "SUBSCRIBING..." : "SUBSCRIBE"}
              </button>
            </form>

            {newsletterStatus.type === "success" && (
              <p className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-[#210D1D]">
                <CheckCircle2 className="h-4 w-4 text-[#481B35]" />
                {newsletterStatus.message}
              </p>
            )}
            {newsletterStatus.type === "error" && (
              <p className="mt-3 text-xs text-red-700">{newsletterStatus.message}</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
