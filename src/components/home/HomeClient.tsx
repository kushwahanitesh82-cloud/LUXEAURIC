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
  Sparkles,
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
import { FounderStorySlider } from "@/components/home/FounderStorySlider";
import { ShoppableVideoBento } from "@/components/home/ShoppableVideoBento";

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

const HERO_SLIDES = [
  {
    eyebrow: "HAUTE PARFUMERIE · GRASSE & INDIA",
    line1: "Your scent.",
    line2Before: "Every",
    line2Italic: "signature",
    line2After: "moment.",
    headline: "Your scent. Every signature moment.",
    subheadline: "Discover fragrances that define your personality and leave a lasting impression.",
    image: "/images/hero-luxury.jpg",
    cta1Text: "SHOP COLLECTION",
    cta1Href: "/shop",
    cta2Text: "EXPLORE FRAGRANCES",
    cta2Href: "#fragrance-discovery",
  },
  {
    eyebrow: "THE IMPERIAL OUD ARCHIVE",
    line1: "Liquid gold.",
    line2Before: "Aged",
    line2Italic: "ninety",
    line2After: "days.",
    headline: "Liquid gold. Aged ninety days.",
    subheadline: "Rare Assam & Cambodian agarwood macerated in small batches for a 16-hour signature trail.",
    image: "/images/bottle-oud.jpg",
    cta1Text: "EXPLORE OUD",
    cta1Href: "/collections/oud-collection",
    cta2Text: "VIEW BEST SELLERS",
    cta2Href: "/shop?bestSeller=true",
  },
  {
    eyebrow: "BESPOKE GIFTING",
    line1: "The coffret.",
    line2Before: "Crafted",
    line2Italic: "just",
    line2After: "for you.",
    headline: "The coffret. Crafted just for you.",
    subheadline: "Hand-wrapped linen presentation boxes crafted for weddings, milestones, and private gifting.",
    image: "/images/cat-gift.jpg",
    cta1Text: "SHOP GIFT SETS",
    cta1Href: "/shop?gender=GIFT_SET",
    cta2Text: "DISCOVER ALL",
    cta2Href: "/shop",
  },
  {
    eyebrow: "DAWN HARVEST BOTANICALS",
    line1: "Velvet rose.",
    line2Before: "Worn",
    line2Italic: "every",
    line2After: "evening.",
    headline: "Velvet rose. Worn every evening.",
    subheadline: "Centifolia rose, Madurai jasmine, and Florentine orris suspended in cashmere musk.",
    image: "/images/cat-her.jpg",
    cta1Text: "SHOP FOR HER",
    cta1Href: "/shop?gender=WOMEN",
    cta2Text: "FLORAL COLLECTION",
    cta2Href: "/collections/floral-collection",
  },
];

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
  const [heroIdx, setHeroIdx] = useState(0);
  const [bestSellerPage, setBestSellerPage] = useState(0);
  const [activeFamily, setActiveFamily] = useState("OUD");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<{
    type: "idle" | "loading" | "success" | "error";
    message?: string;
  }>({ type: "idle" });

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const currentHero = HERO_SLIDES[heroIdx];
  const heroTitle = heroIdx === 0 ? heroHeadline : currentHero.headline;
  const heroSubtitle = heroIdx === 0 ? heroSubheadline : currentHero.subheadline;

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
      {/* 1. FULL-BLEED 4-SLIDE HERO CAROUSEL */}
      <section className="relative flex min-h-[540px] items-center overflow-hidden bg-luxe-gradient lg:min-h-[600px]">
        <AnimatePresence initial={false}>
          <motion.div
            key={heroIdx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0 h-full w-full"
          >
            <Image
              src={currentHero.image}
              alt={heroTitle}
              fill
              priority
              sizes="100vw"
              className="h-full w-full object-cover object-center opacity-75"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(135deg, rgba(33,13,29,0.82) 0%, rgba(72,27,53,0.68) 45%, rgba(137,84,111,0.52) 78%, rgba(168,120,145,0.42) 100%)",
              }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Left / Right Circular Arrow Controls */}
        <button
          type="button"
          onClick={() => setHeroIdx((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
          aria-label="Previous hero slide"
          className="absolute left-4 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-plum-deep shadow-lg transition-transform hover:scale-105 md:flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => setHeroIdx((i) => (i + 1) % HERO_SLIDES.length)}
          aria-label="Next hero slide"
          className="absolute right-4 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-plum-deep shadow-lg transition-transform hover:scale-105 md:flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16 sm:px-12 lg:px-16 lg:py-24">
          <motion.div
            key={`copy-${heroIdx}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto flex w-full flex-col items-center text-center"
          >
            <p className="inline-flex items-center justify-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.42em] text-champagne sm:text-xs">
              <Sparkles className="h-3.5 w-3.5" /> {currentHero.eyebrow}
            </p>
            <h1 className="mt-5 w-full font-serif-display text-4xl font-semibold leading-[1.06] tracking-[-0.015em] text-ivory sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
              <span className="block">{currentHero.line1}</span>
              <span className="block">
                {currentHero.line2Before}{" "}
                <em className="font-semibold italic text-champagne">
                  {currentHero.line2Italic}
                </em>{" "}
                {currentHero.line2After}
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed tracking-[0.02em] text-ivory/90 sm:text-lg lg:text-xl">
              {heroSubtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
              <Link href={currentHero.cta1Href} className="btn-luxury-gold px-9 py-4">
                {currentHero.cta1Text} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={currentHero.cta2Href}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-ivory/50 bg-plum-deep/40 px-9 py-4 text-xs font-medium uppercase tracking-[0.22em] text-ivory backdrop-blur-xs transition-all duration-300 hover:border-champagne hover:bg-ivory hover:text-plum-deep"
              >
                {currentHero.cta2Text}
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom Pagination Dots */}
        <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.headline}
              type="button"
              onClick={() => setHeroIdx(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                heroIdx === idx ? "w-7 bg-champagne" : "w-2 bg-ivory/45"
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. "CRAFTED TO LAST FOREVER" — 4-CARD LARGE DISCOVERY GRID */}
      <section className="luxury-container py-16 lg:py-24">
        <div className="mx-auto max-w-2xl rounded-2xl bg-ivory/88 px-6 py-4 text-center shadow-xs backdrop-blur-xs">
          <h2 className="font-serif-display text-3xl font-bold uppercase tracking-[0.08em] text-charcoal sm:text-5xl">
            CRAFTED TO LAST FOREVER
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-xs font-semibold uppercase tracking-[0.24em] text-plum-royal sm:text-sm">
            Explore by Reserve, Gender, Occasion &amp; Coffret
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DISCOVERY_FOUR_CARDS.map((card) => (
            <Link
              key={card.pill}
              href={card.href}
              className="group relative block aspect-[3/4.1] overflow-hidden rounded-2xl border border-plum-royal/15 bg-plum-deep shadow-md"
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
                <span className="text-xs font-semibold uppercase tracking-[0.26em] text-champagne">
                  {card.eyebrow}
                </span>
                <span className="mt-2 inline-block rounded-full bg-white px-7 py-2.5 text-sm font-bold uppercase tracking-[0.18em] text-plum-deep shadow-lg transition-transform duration-300 group-hover:scale-105">
                  {card.pill}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. BEST SELLERS CAROUSEL (Ezeperfume-Style Rounded Cards + Controls) */}
      <section className="border-y border-plum-royal/10 bg-ivory/65 py-14 backdrop-blur-[1px] lg:py-20">
        <div className="luxury-container relative">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="text-center sm:text-left">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-plum-mauve">
                Most Coveted Creations
              </p>
              <h2 className="mt-1 font-serif-display text-3xl font-bold uppercase tracking-[0.06em] text-charcoal sm:text-4xl">
                BEST SELLERS
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setBestSellerPage((p) => (p === 0 ? 1 : 0))}
                aria-label="Previous best sellers"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-plum-royal/25 bg-white text-plum-deep transition-colors hover:bg-plum-deep hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setBestSellerPage((p) => (p === 1 ? 0 : 1))}
                aria-label="Next best sellers"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-plum-royal/25 bg-white text-plum-deep transition-colors hover:bg-plum-deep hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <Link href="/shop?bestSeller=true" className="btn-luxury-outline py-2 px-5">
                View All
              </Link>
            </div>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellerSlides[bestSellerPage].map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} variant="arch" />
            ))}
          </div>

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
          className="bg-luxe-gradient group relative flex flex-col items-center justify-between gap-6 overflow-hidden rounded-3xl px-8 py-9 text-ivory shadow-lg sm:flex-row sm:px-14"
        >
          <div>
            <span className="inline-block rounded-full bg-champagne px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-plum-deep">
              @LUXEAURIC.ATELIER PRIVILEGE
            </span>
            <h3 className="mt-3 font-serif-display text-2xl uppercase tracking-[0.04em] sm:text-3xl">
              SHARE YOUR SIGNATURE REEL · UNLOCK 15% OFF
            </h3>
            <p className="mt-1.5 text-xs uppercase tracking-[0.16em] text-ivory/80 sm:text-sm">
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
        <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-plum-royal/15 bg-white p-6 sm:p-10 lg:grid-cols-12 lg:p-14">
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
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-plum-mauve">
              The House Philosophy
            </p>
            <h2 className="mt-3 font-serif-display text-3xl uppercase leading-tight text-charcoal sm:text-4xl lg:text-5xl">
              {storyHeadline}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-charcoal/80 sm:text-base">
              {storyBody}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/70">
              Each numbered flacon is cold-filtered and hand-sealed without synthetic dyes, honoring both centuries-old Kannauj distillation and Grasse formulation mastery.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/about" className="btn-luxury-primary">
                READ OUR STORY
              </Link>
              <Link href="/blog" className="btn-luxury-outline">
                Olfactory Journal
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. "LUXEAURIC STANDS FOR" — 6 CIRCULAR BADGES */}
      <section className="luxury-container py-10 lg:py-14">
        <div className="text-center">
          <h2 className="inline-block rounded-2xl bg-ivory/88 px-7 py-3 font-serif-display text-2xl font-bold uppercase tracking-[0.1em] text-charcoal shadow-xs backdrop-blur-xs sm:text-3xl">
            LUXEAURIC STANDS FOR
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {STANDS_FOR_BADGES.map((b) => {
            const Icon = b.icon;
            return (
              <div key={b.label} className="flex flex-col items-center text-center">
                <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-plum-royal/30 bg-white p-3 shadow-xs transition-transform duration-300 hover:scale-105 hover:border-plum-deep">
                  <Icon className="h-7 w-7 text-plum-royal" strokeWidth={1.5} />
                  <span className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-plum-deep">
                    {b.sub}
                  </span>
                </div>
                <p className="mt-3 rounded-full bg-ivory/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal shadow-xs backdrop-blur-xs">
                  {b.label}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. SHOPPABLE VIDEO REELS BENTO CAROUSEL (Alternating 1 Tall + 2 Stacked MP4 Reels) */}
      <ShoppableVideoBento products={allProductsForDiscovery} />

      {/* 9. SHOP BY CATEGORY & COLLECTIONS */}
      <section className="luxury-container py-12 lg:py-16">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-ivory/88 px-6 py-4 shadow-xs backdrop-blur-xs sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-plum-royal">
              Curated Wardrobes &amp; Houses
            </p>
            <h2 className="mt-1.5 font-serif-display text-3xl font-bold uppercase tracking-[0.04em] sm:text-4xl">
              Explore Collections
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs font-semibold uppercase tracking-[0.18em] text-plum-royal underline underline-offset-4 hover:text-plum-deep"
          >
            View All 54 Creations →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/shop?category=${cat.slug}`}
              className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-plum-deep"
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
              className="group relative block aspect-[4/4.4] overflow-hidden rounded-2xl bg-plum-deep"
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
      <section id="fragrance-discovery" className="border-y border-plum-royal/10 bg-ivory/65 py-14 backdrop-blur-[1px] lg:py-20">
        <div className="luxury-container">
          <div className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-plum-mauve">
              Interactive Scent Finder
            </p>
            <h2 className="mt-2 font-serif-display text-3xl font-bold uppercase tracking-[0.04em] sm:text-4xl">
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
                      ? "bg-luxe-gradient text-ivory shadow-sm"
                      : "border border-plum-royal/25 bg-white text-charcoal hover:border-plum-deep"
                  }`}
                >
                  {fam.label}
                </button>
              );
            })}
          </div>

          <div className="mt-7 flex flex-col items-center justify-between gap-4 rounded-2xl border border-plum-royal/15 bg-white px-6 py-5 sm:flex-row">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-plum-royal">
                {activeNoteMeta.label} Accord Profile
              </p>
              <p className="mt-1 font-serif-display text-xl text-charcoal">
                {activeNoteMeta.notes}
              </p>
              <p className="mt-0.5 text-xs text-charcoal/70">{activeNoteMeta.mood}</p>
            </div>
            <Link
              href={`/shop?family=${activeFamily}`}
              className="btn-luxury-outline shrink-0 py-2.5"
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
        <div className="mx-auto max-w-md rounded-2xl bg-ivory/88 px-6 py-4 text-center shadow-xs backdrop-blur-xs">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-plum-royal">
            Connoisseur Voices
          </p>
          <h2 className="mt-1.5 font-serif-display text-3xl font-bold uppercase tracking-[0.04em] sm:text-4xl">
            Worn &amp; Remembered
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {reviews.slice(0, 6).map((rev) => (
            <div
              key={rev.id}
              className="flex flex-col justify-between rounded-2xl border border-plum-royal/15 bg-white p-6"
            >
              <div>
                <div className="flex items-center gap-1">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-champagne text-plum-mauve" />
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
            </div>
          ))}
        </div>
      </section>

      {/* 12. NEWSLETTER */}
      <section className="border-t border-plum-royal/10 bg-ivory/75 py-14 backdrop-blur-[1px] lg:py-20">
        <div className="luxury-container max-w-2xl text-center">
          <p className="flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-plum-mauve">
            <Instagram className="h-3.5 w-3.5" /> Private Invitations
          </p>
          <h2 className="mt-2 font-serif-display text-3xl font-bold uppercase tracking-[0.04em] sm:text-4xl">
            DISCOVER YOUR SIGNATURE SCENT.
          </h2>
          <p className="mt-3 text-sm text-charcoal/70">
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
              className="flex-1 rounded-lg border border-plum-royal/25 bg-white px-5 py-3.5 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-plum-deep focus:outline-none"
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
              <CheckCircle2 className="h-4 w-4 text-plum-royal" />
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
