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
  Instagram,
  CheckCircle2,
  Droplets,
  ShieldCheck,
  Award,
  Heart,
  Clock,
  Leaf,
} from "lucide-react";
import type { ProductDTO } from "@/types/store";
import { ProductCard } from "@/components/product/ProductCard";
import { EtherHero } from "@/components/home/EtherHero";
import { FounderStorySlider } from "@/components/home/FounderStorySlider";
import { ShoppableVideoBento } from "@/components/home/ShoppableVideoBento";
import { formatINR, parseProductImages } from "@/lib/pricing";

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

const DISCOVERY_FOUR_CARDS = [
  {
    eyebrow: "WHAT'S NEW",
    pill: "OUD RESERVE",
    image: "/images/bottle-oud.jpg",
    href: "/collections/oud-collection",
  },
  {
    eyebrow: "SHOP BY",
    pill: "GENDER",
    image: "/images/cat-him.jpg",
    href: "/shop?gender=MEN",
  },
  {
    eyebrow: "SHOP BY",
    pill: "OCCASIONS",
    image: "/images/cat-unisex.jpg",
    href: "/shop?occasion=Evening",
  },
  {
    eyebrow: "SHOP BY",
    pill: "GIFT SETS",
    image: "/images/cat-gift.jpg",
    href: "/shop?gender=GIFT_SET",
  },
];

const STANDS_FOR_BADGES = [
  { label: "LONG LASTING", sub: "12–16 Hrs", icon: Clock },
  { label: "25–35% EXTRAIT", sub: "High Oil %", icon: Droplets },
  { label: "CRUELTY FREE", sub: "Ethical Craft", icon: Heart },
  { label: "IFRA COMPLIANT", sub: "Certified Pure", icon: ShieldCheck },
  { label: "SKIN SAFE", sub: "Zero Phthalates", icon: Award },
  { label: "90-DAY AGED", sub: "Slow Maceration", icon: Leaf },
];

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
  const [bestSellerPage, setBestSellerPage] = useState(0);
  const [bestSellerPaused, setBestSellerPaused] = useState(false);
  const [activeFamily, setActiveFamily] = useState("OUD");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<{
    type: "idle" | "loading" | "success" | "error";
    message?: string;
  }>({ type: "idle" });

  // Right-to-left auto-advance for Best Sellers showcase
  useEffect(() => {
    if (bestSellerPaused) return;
    const timer = setInterval(() => {
      setBestSellerPage((p) => (p === 0 ? 1 : 0));
    }, 5500);
    return () => clearInterval(timer);
  }, [bestSellerPaused]);

  const marqueeProducts = (bestSellers.length > 0 ? bestSellers : allProductsForDiscovery).slice(0, 8);

  // Paginate bestSellers 4 cards per slide (2 pages of 4 cards)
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
    <div className="text-charcoal">
      {/* 1. ETHEREAL 3-COLUMN FLOATING CAMPAIGN HERO */}
      <EtherHero
        products={[...bestSellers, ...allProductsForDiscovery]}
        heroHeadline={heroHeadline}
        heroSubheadline={heroSubheadline}
      />

      {/* CONTINUOUS RIGHT-TO-LEFT ATELIER SHOWCASE BELT */}
      {marqueeProducts.length > 0 && (
        <div className="overflow-hidden border-b border-[#F7F2E5]/70 bg-[#F7F2E5]/50 py-4 backdrop-blur-md">
          <div className="animate-luxe-marquee flex items-center gap-4">
            {[...marqueeProducts, ...marqueeProducts].map((item, idx) => {
              const thumb = parseProductImages(item.images)[0];
              return (
                <Link
                  key={`${item.id}-${idx}`}
                  href={`/product/${item.slug}`}
                  className="glass-atelier group flex shrink-0 items-center gap-3.5 rounded-full py-1.5 pl-1.5 pr-5 transition-transform duration-300 hover:scale-[1.03]"
                >
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#F7F2E5] bg-beige">
                    <Image
                      src={thumb}
                      alt={item.name}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-serif-display text-xs font-semibold uppercase tracking-[0.08em] text-plum-deep">
                      {item.name}
                    </p>
                    <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-plum-royal">
                      {item.fragranceFamily} · {formatINR(item.salePrice)}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. "CRAFTED TO LAST FOREVER" — 4-CARD LARGE DISCOVERY GRID */}
      <section className="luxury-container relative py-16 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="glass-atelier relative mx-auto max-w-2xl rounded-[32px] px-7 py-6 text-center"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-plum-royal">
            Curated Discovery
          </p>
          <h2 className="mt-1.5 font-serif-display text-3xl font-semibold uppercase tracking-[0.06em] text-charcoal sm:text-5xl">
            CRAFTED TO LAST <em className="italic text-plum-royal">FOREVER</em>
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-xs font-medium uppercase tracking-[0.22em] text-plum-mauve sm:text-sm">
            Explore by Reserve, Gender, Occasion &amp; Coffret
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DISCOVERY_FOUR_CARDS.map((card, i) => (
            <motion.div
              key={card.pill}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                href={card.href}
                className="group relative block aspect-[3/4.1] overflow-hidden rounded-[30px] border border-[#F7F2E5]/80 bg-plum-deep shadow-[0_22px_50px_-18px_rgba(33,13,29,0.28)]"
              >
                <Image
                  src={card.image}
                  alt={card.pill}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-plum-deep/90 via-plum-deep/20 to-transparent" />
                <div className="absolute inset-x-4 bottom-6 flex flex-col items-center text-center">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-champagne">
                    {card.eyebrow}
                  </span>
                  <span className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#F7F2E5]/80 bg-[#F7F2E5]/95 px-6 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-plum-deep shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
                    {card.pill} <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. BEST SELLERS CAROUSEL (Right-to-Left Auto-Slide Frosted Arch Cards) */}
      <section
        onMouseEnter={() => setBestSellerPaused(true)}
        onMouseLeave={() => setBestSellerPaused(false)}
        className="relative overflow-hidden border-y border-[#F7F2E5]/70 bg-[#F7F2E5]/40 py-14 backdrop-blur-md lg:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F7F2E5]/70"
        />
        <div className="luxury-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-between gap-4 sm:flex-row"
          >
            <div className="text-center sm:text-left">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-plum-royal">
                Most Coveted Creations
              </p>
              <h2 className="mt-1 font-serif-display text-3xl font-semibold uppercase italic tracking-[0.05em] text-charcoal sm:text-4xl">
                BEST SELLERS
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setBestSellerPage((p) => (p === 0 ? 1 : 0))}
                aria-label="Previous best sellers"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F2E5]/85 bg-[#F7F2E5]/80 text-plum-deep shadow-sm backdrop-blur-md transition-colors hover:bg-plum-deep hover:text-ivory"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setBestSellerPage((p) => (p === 1 ? 0 : 1))}
                aria-label="Next best sellers"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F2E5]/85 bg-[#F7F2E5]/80 text-plum-deep shadow-sm backdrop-blur-md transition-colors hover:bg-plum-deep hover:text-ivory"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <Link href="/shop?bestSeller=true" className="btn-luxury-outline py-2.5 px-6">
                View All
              </Link>
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={bestSellerPage}
              initial={{ opacity: 0, x: 75 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -75 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {bestSellerSlides[bestSellerPage].map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} variant="arch" />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Carousel Pagination Dots */}
          <div className="mt-7 flex items-center justify-center gap-2">
            {[0, 1].map((dot) => (
              <button
                key={dot}
                type="button"
                onClick={() => setBestSellerPage(dot)}
                aria-label={`Best sellers page ${dot + 1}`}
                className={`h-2 rounded-full transition-all ${
                  bestSellerPage === dot ? "w-8 bg-plum-deep" : "w-2.5 bg-plum-mauve/40"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. REEL INCENTIVE CAMPAIGN BANNER */}
      <section className="luxury-container py-10 lg:py-12">
        <Link
          href="/shop"
          className="bg-luxe-gradient group relative flex flex-col items-center justify-between gap-6 overflow-hidden rounded-[32px] border border-[#F7F2E5]/45 px-8 py-9 text-ivory shadow-[0_24px_50px_-18px_rgba(33,13,29,0.4)] sm:flex-row sm:px-14"
        >
          <div>
            <span className="inline-block rounded-full bg-champagne px-4 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-plum-deep">
              @LUXEAURIC.ATELIER PRIVILEGE
            </span>
            <h3 className="mt-3 font-serif-display text-2xl uppercase italic tracking-[0.04em] sm:text-3xl">
              SHARE YOUR SIGNATURE REEL · UNLOCK 15% OFF
            </h3>
            <p className="mt-1.5 text-xs uppercase tracking-[0.16em] text-ivory/85 sm:text-sm">
              Film your unboxing or scent ritual, tag @luxeauric.atelier, or use code SIGNATURE15 on coffrets ₹4,999+
            </p>
          </div>
          <span className="btn-luxury-gold shrink-0 group-hover:scale-105">
            SHOP COFFRETS <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>
      </section>

      {/* 5. FOUNDER & MASTER PERFUMER VIDEO STORY SLIDER */}
      <FounderStorySlider />

      {/* 6. BRAND EDITORIAL STORY SPLIT */}
      <section className="luxury-container py-10 lg:py-16">
        <div className="glass-atelier grid grid-cols-1 items-center gap-10 rounded-3xl p-6 sm:p-10 lg:grid-cols-12 lg:p-14">
          <div className="relative aspect-[4/4.6] overflow-hidden rounded-2xl bg-plum-deep lg:col-span-5">
            <Image
              src="/images/story-atelier.jpg"
              alt="Luxeauric Atelier French perfumery atelier table"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute bottom-4 right-4 h-24 w-36 overflow-hidden rounded-xl border border-champagne/60 bg-plum-deep shadow-xl">
              <Image
                src="/images/luxeauric-logo.png"
                alt="Luxeauric Atelier Silk Crest"
                fill
                sizes="144px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-6">
            <motion.p
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4 }}
              className="text-[11px] font-semibold uppercase tracking-[0.26em] text-plum-mauve"
            >
              The House Philosophy
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="mt-3 font-serif-display text-3xl uppercase leading-tight text-charcoal sm:text-4xl lg:text-5xl"
            >
              {storyHeadline}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="mt-5 text-sm leading-relaxed text-charcoal/80 sm:text-base"
            >
              {storyBody}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="mt-4 text-sm leading-relaxed text-charcoal/70"
            >
              Each numbered flacon is cold-filtered and hand-sealed without synthetic dyes, honoring both centuries-old Kannauj distillation and Grasse formulation mastery.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.38 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link href="/about" className="btn-luxury-primary">
                READ OUR STORY
              </Link>
              <Link href="/blog" className="btn-luxury-outline">
                Olfactory Journal
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. "LUXEAURIC STANDS FOR" — 6 FROSTED ORB BADGES */}
      <section className="luxury-container py-10 lg:py-14">
        <div className="text-center">
          <h2 className="glass-atelier inline-block rounded-full px-8 py-3 font-serif-display text-2xl font-semibold uppercase italic tracking-[0.08em] text-charcoal sm:text-3xl">
            LUXEAURIC STANDS FOR
          </h2>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {STANDS_FOR_BADGES.map((b, i) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={b.label}
                initial={{ opacity: 0, y: 18, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex flex-col items-center text-center"
              >
                <div className="glass-hero-card flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-[#F7F2E5]/85 p-3 transition-transform duration-300 hover:scale-105 hover:border-plum-deep/40">
                  <Icon className="h-7 w-7 text-plum-royal" strokeWidth={1.5} />
                  <span className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-plum-deep">
                    {b.sub}
                  </span>
                </div>
                <p className="mt-3 rounded-full border border-[#F7F2E5]/80 bg-[#F7F2E5]/85 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal shadow-sm backdrop-blur-md">
                  {b.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 8. SHOPPABLE VIDEO REELS BENTO CAROUSEL (Alternating 1 Tall + 2 Stacked MP4 Reels) */}
      <ShoppableVideoBento products={allProductsForDiscovery} />

      {/* 9. SHOP BY CATEGORY & COLLECTIONS */}
      <section className="luxury-container py-12 lg:py-16">
        <div className="glass-atelier flex flex-col items-start justify-between gap-4 rounded-[28px] px-7 py-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-plum-royal">
              Curated Wardrobes &amp; Houses
            </p>
            <h2 className="mt-1.5 font-serif-display text-3xl font-semibold uppercase italic tracking-[0.04em] sm:text-4xl">
              Explore Collections
            </h2>
          </div>
          <Link
            href="/shop"
            className="btn-luxury-outline py-2 px-5 text-[10px]"
          >
            View All 54 Creations →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/shop?category=${cat.slug}`}
              className="group relative block aspect-[4/5] overflow-hidden rounded-[28px] border border-[#F7F2E5]/75 bg-plum-deep shadow-lg"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum-deep/90 via-plum-deep/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                <h3 className="font-serif-display text-2xl">{cat.name}</h3>
                {cat.description && (
                  <p className="mt-1 text-xs text-ivory/80 line-clamp-2">{cat.description}</p>
                )}
                <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-champagne">
                  Explore <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-5">
          {collections.map((col) => (
            <Link
              key={col.id}
              href={`/collections/${col.slug}`}
              className="group relative block aspect-[4/4.4] overflow-hidden rounded-[26px] border border-[#F7F2E5]/70 bg-plum-deep shadow-md"
            >
              <Image
                src={col.bannerImage}
                alt={col.name}
                fill
                sizes="(max-width: 768px) 100vw, 20vw"
                className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum-deep/90 via-plum-deep/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-ivory">
                <p className="text-[9px] uppercase tracking-[0.22em] text-champagne">
                  {col.subtitle || "Collection"}
                </p>
                <h3 className="mt-1 font-serif-display text-xl">{col.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 10. INTERACTIVE FRAGRANCE DISCOVERY + NEW ARRIVALS */}
      <section id="fragrance-discovery" className="relative overflow-hidden border-y border-[#F7F2E5]/70 bg-[#F7F2E5]/40 py-14 backdrop-blur-md lg:py-20">
        <div className="luxury-container relative z-10">
          <div className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-plum-royal">
              Interactive Scent Finder
            </p>
            <h2 className="mt-2 font-serif-display text-3xl font-semibold uppercase italic tracking-[0.04em] sm:text-4xl">
              Discover by Fragrance Notes
            </h2>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            {NOTE_FAMILIES.map((fam) => {
              const active = activeFamily === fam.key;
              return (
                <button
                  key={fam.key}
                  type="button"
                  onClick={() => setActiveFamily(fam.key)}
                  className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-all ${
                    active
                      ? "bg-luxe-gradient text-ivory shadow-md"
                      : "border border-[#F7F2E5]/80 bg-[#F7F2E5]/75 text-charcoal backdrop-blur-md hover:border-plum-deep"
                  }`}
                >
                  {fam.label}
                </button>
              );
            })}
          </div>

          <div className="glass-atelier mt-7 flex flex-col items-center justify-between gap-4 rounded-[26px] px-6 py-5 sm:flex-row">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-plum-royal">
                {activeNoteMeta.label} Accord Profile
              </p>
              <p className="mt-1 font-serif-display text-xl italic text-charcoal">
                {activeNoteMeta.notes}
              </p>
              <p className="mt-0.5 text-xs text-charcoal/70">{activeNoteMeta.mood}</p>
            </div>
            <Link
              href={`/shop?family=${activeFamily}`}
              className="btn-luxury-primary shrink-0 py-2.5"
            >
              View All {activeNoteMeta.label} Scents
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {discoveryMatches.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>

          {/* New Arrivals Row */}
          <div className="mt-16 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-plum-mauve">
                Fresh from the Atelier
              </p>
              <h2 className="mt-1 font-serif-display text-3xl font-bold uppercase tracking-[0.04em]">
                New Arrivals
              </h2>
            </div>
            <Link
              href="/shop?sort=newest"
              className="text-xs font-semibold uppercase tracking-[0.18em] text-plum-royal underline underline-offset-4"
            >
              Explore New Launches →
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.slice(0, 4).map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 11. CUSTOMER REVIEWS */}
      <section className="luxury-container py-14 lg:py-20">
        <div className="glass-atelier mx-auto max-w-md rounded-3xl px-6 py-5 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-plum-royal">
            Connoisseur Voices
          </p>
          <h2 className="mt-1.5 font-serif-display text-3xl font-semibold uppercase italic tracking-[0.04em] sm:text-4xl">
            Worn &amp; Remembered
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {reviews.slice(0, 6).map((rev, i) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="glass-atelier flex flex-col justify-between rounded-3xl p-6"
            >
              <div>
                <div className="flex items-center gap-1">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-plum-royal text-plum-royal" />
                  ))}
                </div>
                <h3 className="mt-3 font-serif-display text-lg text-charcoal">
                  &ldquo;{rev.title}&rdquo;
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                  {rev.comment}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-charcoal/10 pt-4">
                <div className="flex items-center gap-3">
                  <div className="bg-luxe-gradient flex h-9 w-9 items-center justify-center rounded-full font-serif-display text-xs text-ivory">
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
                    <p className="text-[10px] uppercase tracking-[0.14em] text-plum-mauve">
                      Verified Collector
                    </p>
                  </div>
                </div>
                <Link
                  href={`/product/${rev.product.slug}`}
                  className="text-[11px] font-medium text-plum-royal underline underline-offset-4"
                >
                  {rev.product.name}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 12. NEWSLETTER */}
      <section className="luxury-container py-14 lg:py-20">
        <div className="glass-atelier relative mx-auto max-w-4xl overflow-hidden rounded-[36px] px-6 py-12 text-center sm:px-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F7F2E5]/75"
          />
          <div className="relative z-10 mx-auto max-w-2xl">
            <p className="flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-plum-royal">
              <Instagram className="h-3.5 w-3.5" /> Private Invitations
            </p>
            <h2 className="mt-2 font-serif-display text-3xl font-semibold uppercase italic tracking-[0.04em] sm:text-4xl">
              DISCOVER YOUR SIGNATURE SCENT.
            </h2>
            <p className="mt-3 text-sm text-charcoal/75">
              Join the Luxeauric Atelier Circle for early access to reserve harvests, private trunk shows, and a 10% welcome privilege.
            </p>

            <form
              onSubmit={handleNewsletter}
              className="mx-auto mt-7 flex max-w-lg flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 rounded-full border border-[#F7F2E5]/85 bg-[#F7F2E5]/90 px-6 py-3.5 text-sm text-charcoal placeholder:text-charcoal/45 focus:border-plum-deep focus:outline-none"
              />
              <button
                type="submit"
                disabled={newsletterStatus.type === "loading"}
                className="btn-luxury-primary shrink-0"
              >
                {newsletterStatus.type === "loading" ? "Subscribing..." : "JOIN CIRCLE →"}
              </button>
            </form>

            {newsletterStatus.type === "success" && (
              <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-charcoal">
                <CheckCircle2 className="h-4 w-4 text-plum-royal" />
                {newsletterStatus.message}
              </p>
            )}
            {newsletterStatus.type === "error" && (
              <p className="mt-4 text-xs text-red-700">{newsletterStatus.message}</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
