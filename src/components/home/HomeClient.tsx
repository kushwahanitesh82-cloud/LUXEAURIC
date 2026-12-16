"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Star,
  Sparkles,
  Instagram,
  CheckCircle2,
  Droplets,
  ShieldCheck,
  Award,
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

const NOTE_FAMILIES = [
  {
    key: "WOODY",
    label: "Woody",
    notes: "Mysore Sandalwood · Virginia Cedar · Java Vetiver",
    mood: "Grounded, architectural, and enduring warmth.",
  },
  {
    key: "FLORAL",
    label: "Floral",
    notes: "Centifolia Rose · Madurai Jasmine · Florentine Iris",
    mood: "Luminous dawn petals wrapped in cashmere musk.",
  },
  {
    key: "CITRUS",
    label: "Citrus",
    notes: "Calabrian Bergamot · Tunisian Neroli · Yuzu Zest",
    mood: "Sunlit Mediterranean radiance and crisp clarity.",
  },
  {
    key: "FRESH",
    label: "Fresh",
    notes: "Sea Breeze · Silver Needle Tea · Alpine Cypress",
    mood: "Mineral, airy, and effortlessly modern.",
  },
  {
    key: "OUD",
    label: "Oud",
    notes: "Aged Assam Oud · Kashmiri Saffron · Smoked Incense",
    mood: "Opulent liquid gold with a regal 16-hour trail.",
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

const IG_GALLERY = [
  { src: "/images/hero-luxury.jpg", label: "Morning Light at the Atelier", href: "/shop" },
  { src: "/images/bottle-oud.jpg", label: "Oud Impérial — 30% Extrait", href: "/product/oud-imperial" },
  { src: "/images/cat-her.jpg", label: "Vélours de Rose on Silk", href: "/product/velours-de-rose" },
  { src: "/images/story-atelier.jpg", label: "90-Day Slow Maceration", href: "/about" },
  { src: "/images/cat-him.jpg", label: "Noir Santal 24", href: "/product/noir-santal-24" },
  { src: "/images/cat-gift.jpg", label: "The Discovery Coffret", href: "/shop?gender=GIFT_SET" },
];

export function HomeClient({
  categories,
  collections,
  bestSellers,
  newArrivals,
  allProductsForDiscovery,
  reviews,
  heroHeadline,
  heroSubheadline,
  storyHeadline,
  storyBody,
}: HomeClientProps) {
  const [activeFamily, setActiveFamily] = useState("OUD");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<{
    type: "idle" | "loading" | "success" | "error";
    message?: string;
  }>({ type: "idle" });

  const { scrollY } = useScroll();
  const heroParallax = useTransform(scrollY, [0, 700], [0, 90]);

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
    <div className="bg-ivory text-charcoal">
      {/* SECTION 1: HERO BANNER */}
      <section className="relative flex items-center overflow-hidden bg-luxe-gradient lg:min-h-[calc(100vh-104px)]">
        {/* Subtle atmospheric texture behind gradient */}
        <motion.div style={{ y: heroParallax }} className="pointer-events-none absolute inset-0 opacity-20">
          <Image
            src="/images/hero-luxury.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center blur-[2px] scale-105"
          />
        </motion.div>
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(33,13,29,0.96) 0%, rgba(72,27,53,0.88) 42%, rgba(137,84,111,0.78) 76%, rgba(168,120,145,0.72) 100%)",
          }}
        />

        <div className="luxury-container relative z-10 py-8 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy Column */}
            <motion.div
              initial={{ opacity: 0.92, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="order-2 lg:order-1 lg:col-span-6"
            >
              <p className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-champagne sm:text-[11px]">
                <Sparkles className="h-3.5 w-3.5" /> Haute Parfumerie · Grasse &amp; India
              </p>
              <h1 className="mt-3.5 font-serif-display text-3xl leading-[1.08] tracking-[0.04em] text-ivory sm:mt-4 sm:text-5xl xl:text-6xl">
                {heroHeadline}
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory/85 sm:mt-5 sm:text-lg">
                {heroSubheadline}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link href="/shop" className="btn-luxury-gold w-full sm:w-auto">
                  SHOP COLLECTION <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="#fragrance-discovery"
                  className="inline-flex w-full items-center justify-center gap-2 border border-ivory/45 bg-plum-deep/45 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory backdrop-blur-xs transition-all duration-300 hover:border-champagne hover:bg-ivory hover:text-plum-deep sm:w-auto"
                >
                  EXPLORE FRAGRANCES
                </Link>
              </div>

              <div className="mt-7 grid max-w-lg grid-cols-3 gap-4 border-t border-ivory/20 pt-5 text-ivory/90 sm:mt-10 sm:gap-6 sm:pt-6">
                <div>
                  <p className="font-serif-display text-lg text-champagne sm:text-2xl">25–35%</p>
                  <p className="mt-0.5 text-[9px] uppercase tracking-[0.14em] sm:text-[10px]">
                    Extrait Oil
                  </p>
                </div>
                <div>
                  <p className="font-serif-display text-lg text-champagne sm:text-2xl">90 Days</p>
                  <p className="mt-0.5 text-[9px] uppercase tracking-[0.14em] sm:text-[10px]">
                    Maceration
                  </p>
                </div>
                <div>
                  <p className="font-serif-display text-lg text-champagne sm:text-2xl">12–16 Hrs</p>
                  <p className="mt-0.5 text-[9px] uppercase tracking-[0.14em] sm:text-[10px]">
                    Longevity
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Unobstructed Campaign Bottle Showcase */}
            <motion.div
              initial={{ opacity: 0.94, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="order-1 lg:order-2 lg:col-span-6"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-champagne/40 bg-plum-deep shadow-2xl lg:aspect-[5/4]">
                <Image
                  src="/images/hero-luxury.jpg"
                  alt="Luxeauric Atelier luxury fragrance bottles on warm travertine"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum-deep/65 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-ivory/90 sm:bottom-5 sm:left-6 sm:right-6">
                  <span className="border border-champagne/60 bg-plum-deep/75 px-3 py-1 text-champagne backdrop-blur-xs">
                    Signature Reserve
                  </span>
                  <span className="hidden text-ivory/80 sm:inline">
                    Hand-Poured Extraits
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-b border-charcoal/10 bg-white">
        <div className="luxury-container grid grid-cols-1 gap-6 py-7 sm:grid-cols-3">
          <div className="flex items-center gap-4">
            <Droplets className="h-5 w-5 shrink-0 text-champagne" strokeWidth={1.4} />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em]">IFRA Certified Absolutes</p>
              <p className="mt-0.5 text-xs text-charcoal/60">Cruelty-free, phthalate-free &amp; skin-safe formulations</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Award className="h-5 w-5 shrink-0 text-champagne" strokeWidth={1.4} />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em]">Complimentary Gift Wrapping</p>
              <p className="mt-0.5 text-xs text-charcoal/60">Ivory linen coffret &amp; handwritten message card</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <ShieldCheck className="h-5 w-5 shrink-0 text-champagne" strokeWidth={1.4} />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em]">COD &amp; Extra 5% UPI Off</p>
              <p className="mt-0.5 text-xs text-charcoal/60">Express insured delivery across 26,000+ pin codes</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: SHOP BY CATEGORY */}
      <section className="luxury-container py-20 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-champagne">Curated Wardrobes</p>
            <h2 className="mt-2 font-serif-display text-3xl tracking-[0.03em] sm:text-4xl">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs uppercase tracking-[0.18em] text-charcoal underline underline-offset-4 hover:text-champagne"
          >
            View All 54 Creations →
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <Link
                href={`/shop?category=${cat.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden bg-beige"
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                  <h3 className="font-serif-display text-2xl">{cat.name}</h3>
                  {cat.description && (
                    <p className="mt-1 text-xs text-ivory/80 line-clamp-2">{cat.description}</p>
                  )}
                  <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.22em] text-champagne transition-transform duration-300 group-hover:translate-x-1">
                    Explore <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 3: BEST SELLERS */}
      <section className="border-y border-charcoal/10 bg-beige/35 py-20 lg:py-24">
        <div className="luxury-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-champagne">Most Coveted</p>
              <h2 className="mt-2 font-serif-display text-3xl tracking-[0.03em] sm:text-4xl">
                Signature Best Sellers
              </h2>
            </div>
            <Link
              href="/shop?bestSeller=true"
              className="btn-luxury-outline py-2.5"
            >
              Shop Best Sellers
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.slice(0, 8).map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: EXPLORE COLLECTIONS */}
      <section className="luxury-container py-20 lg:py-24">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.26em] text-champagne">Olfactory Chapters</p>
          <h2 className="mt-2 font-serif-display text-3xl tracking-[0.03em] sm:text-4xl">
            Explore Our Collections
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-charcoal/65">
            Five distinct fragrance houses united by botanical purity, slow maturation, and architectural bottle craft.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-6">
          {collections.map((col, idx) => {
            const spanClass =
              idx < 2 ? "md:col-span-3 aspect-[16/10]" : "md:col-span-2 aspect-[4/4]";
            return (
              <Link
                key={col.id}
                href={`/collections/${col.slug}`}
                className={`group relative block overflow-hidden bg-charcoal ${spanClass}`}
              >
                <Image
                  src={col.bannerImage}
                  alt={col.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-ivory">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-champagne">
                    {col.subtitle || "Collection"}
                  </p>
                  <h3 className="mt-1 font-serif-display text-2xl sm:text-3xl">{col.name}</h3>
                  {col.description && (
                    <p className="mt-2 max-w-md text-xs text-ivory/75 line-clamp-2">
                      {col.description}
                    </p>
                  )}
                  <span className="mt-4 inline-flex items-center gap-2 border-b border-champagne/60 pb-1 text-[10px] uppercase tracking-[0.22em] text-champagne">
                    Discover Collection <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* SECTION 5: NEW ARRIVALS */}
      <section className="border-t border-charcoal/10 bg-white py-20 lg:py-24">
        <div className="luxury-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-champagne">Fresh from the Atelier</p>
              <h2 className="mt-2 font-serif-display text-3xl tracking-[0.03em] sm:text-4xl">
                New Arrivals
              </h2>
            </div>
            <Link
              href="/shop?sort=newest"
              className="text-xs uppercase tracking-[0.18em] text-charcoal underline underline-offset-4 hover:text-champagne"
            >
              Explore New Launches →
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.slice(0, 4).map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: BRAND STORY */}
      <section className="bg-luxe-gradient text-ivory">
        <div className="luxury-container grid grid-cols-1 items-center gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="relative aspect-[16/11] overflow-hidden border border-champagne/30 lg:col-span-6"
          >
            <Image
              src="/images/story-atelier.jpg"
              alt="Luxeauric Atelier French perfumery atelier table"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute bottom-4 right-4 h-24 w-36 overflow-hidden border border-champagne/60 bg-plum-deep shadow-xl">
              <Image
                src="/images/luxeauric-logo.png"
                alt="Luxeauric Atelier Silk Crest"
                fill
                sizes="144px"
                className="object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 lg:pl-8"
          >
            <p className="text-[11px] uppercase tracking-[0.28em] text-champagne">
              The House Philosophy
            </p>
            <h2 className="mt-4 font-serif-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
              {storyHeadline}
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-ivory/80 sm:text-base">
              {storyBody}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ivory/65">
              Each numbered flacon is cold-filtered and hand-sealed without synthetic dyes, honoring both centuries-old Kannauj distillation and Grasse formulation mastery.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/about" className="btn-luxury-gold">
                READ OUR STORY
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center justify-center border border-ivory/30 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:border-champagne hover:text-champagne"
              >
                Olfactory Journal
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 7: INTERACTIVE FRAGRANCE DISCOVERY */}
      <section id="fragrance-discovery" className="luxury-container py-20 lg:py-24">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.26em] text-champagne">
            Interactive Scent Finder
          </p>
          <h2 className="mt-2 font-serif-display text-3xl tracking-[0.03em] sm:text-4xl">
            Discover by Fragrance Notes
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-charcoal/65">
            Select an olfactory family below to preview compositions tailored to your personal aura.
          </p>
        </div>

        {/* Interactive Note Filter Pills */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
          {NOTE_FAMILIES.map((fam) => {
            const active = activeFamily === fam.key;
            return (
              <button
                key={fam.key}
                type="button"
                onClick={() => setActiveFamily(fam.key)}
                className={`px-5 py-2.5 text-xs uppercase tracking-[0.18em] transition-all ${
                  active
                    ? "bg-charcoal text-ivory shadow-sm"
                    : "border border-charcoal/20 bg-white text-charcoal hover:border-champagne"
                }`}
              >
                {fam.label}
              </button>
            );
          })}
        </div>

        {/* Selected Family Summary Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border border-charcoal/10 bg-beige/40 px-6 py-5 sm:flex-row">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-champagne">
              {activeNoteMeta.label} Accord Profile
            </p>
            <p className="mt-1 font-serif-display text-xl text-charcoal">
              {activeNoteMeta.notes}
            </p>
            <p className="mt-0.5 text-xs text-charcoal/65">{activeNoteMeta.mood}</p>
          </div>
          <Link
            href={`/shop?family=${activeFamily}`}
            className="btn-luxury-outline shrink-0 py-2.5"
          >
            View All {activeNoteMeta.label} Scents
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {discoveryMatches.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </section>

      {/* SECTION 8: CUSTOMER REVIEWS */}
      <section className="border-y border-charcoal/10 bg-beige/40 py-20 lg:py-24">
        <div className="luxury-container">
          <div className="text-center">
            <p className="text-[11px] uppercase tracking-[0.26em] text-champagne">
              Connoisseur Voices
            </p>
            <h2 className="mt-2 font-serif-display text-3xl tracking-[0.03em] sm:text-4xl">
              Worn &amp; Remembered
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {reviews.slice(0, 6).map((rev) => (
              <div
                key={rev.id}
                className="flex flex-col justify-between border border-charcoal/10 bg-white p-7"
              >
                <div>
                  <div className="flex items-center gap-1 text-champagne">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-champagne" />
                    ))}
                  </div>
                  <h3 className="mt-4 font-serif-display text-lg text-charcoal">
                    &ldquo;{rev.title}&rdquo;
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75">
                    {rev.comment}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-charcoal/10 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-charcoal font-serif-display text-xs text-ivory">
                      {rev.customerName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-charcoal">
                        {rev.customerName}
                      </p>
                      <p className="text-[10px] uppercase tracking-[0.14em] text-champagne">
                        Verified Collector
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/product/${rev.product.slug}`}
                    className="text-[11px] text-charcoal/60 underline underline-offset-4 hover:text-champagne"
                  >
                    {rev.product.name}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: INSTAGRAM GALLERY */}
      <section className="luxury-container py-20 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-champagne">
              <Instagram className="h-3.5 w-3.5" /> @luxeauricatelier
            </p>
            <h2 className="mt-2 font-serif-display text-3xl tracking-[0.03em] sm:text-4xl">
              The Visual Diary
            </h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="text-xs uppercase tracking-[0.18em] text-charcoal underline underline-offset-4 hover:text-champagne"
          >
            Follow Our Atelier →
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {IG_GALLERY.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              className="group relative aspect-[4/5] overflow-hidden bg-beige"
            >
              <Image
                src={item.src}
                alt={item.label}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-end bg-charcoal/60 p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-[10px] uppercase tracking-[0.15em] text-ivory">
                  {item.label}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 10: NEWSLETTER */}
      <section className="border-t border-charcoal/10 bg-beige/60 py-20 lg:py-24">
        <div className="luxury-container max-w-2xl text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-champagne">
            Private Invitations
          </p>
          <h2 className="mt-3 font-serif-display text-3xl tracking-[0.04em] sm:text-4xl">
            DISCOVER YOUR SIGNATURE SCENT.
          </h2>
          <p className="mt-3 text-sm text-charcoal/70">
            Join the Luxeauric Atelier Circle for early access to reserve harvests, private trunk shows, and a 10% welcome privilege.
          </p>

          <form
            onSubmit={handleNewsletter}
            className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 border border-charcoal/25 bg-white px-5 py-3.5 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-charcoal focus:outline-none"
            />
            <button
              type="submit"
              disabled={newsletterStatus.type === "loading"}
              className="btn-luxury-primary shrink-0"
            >
              {newsletterStatus.type === "loading" ? "Subscribing..." : "JOIN CIRCLE"}
            </button>
          </form>

          {newsletterStatus.type === "success" && (
            <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-charcoal">
              <CheckCircle2 className="h-4 w-4 text-champagne" />
              {newsletterStatus.message}
            </p>
          )}
          {newsletterStatus.type === "error" && (
            <p className="mt-4 text-xs text-red-700">{newsletterStatus.message}</p>
          )}
        </div>
      </section>
    </div>
  );
}
