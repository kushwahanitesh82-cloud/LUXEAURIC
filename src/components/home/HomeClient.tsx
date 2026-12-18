"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Star,
  CheckCircle2,
  Sparkles,
  Mail,
} from "lucide-react";
import type { ProductDTO } from "@/types/store";
import { ProductCard } from "@/components/product/ProductCard";
import { AutoScrollProductTrack } from "@/components/product/AutoScrollProductTrack";
import { formatINR } from "@/lib/pricing";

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

const MARQUEE_WORDS = [
  "LUXURY",
  "OUD",
  "CALM",
  "BOTANICAL",
  "EXTRAIT",
  "MOMENT",
];

const SPOTLIGHT_VISUALS = [
  "/images/hero-stepped-oud.jpg",
  "/images/bottle-oud.jpg",
  "/images/cat-her.jpg",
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

function EyebrowDivider({ label }: { label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#89546F]"
    >
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="h-px w-6 origin-right bg-[#210D1D]/20"
      />
      <span>{label}</span>
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="h-px w-6 origin-left bg-[#210D1D]/20"
      />
    </motion.div>
  );
}

function AnimatedCounter({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1250;
    const start = performance.now();
    let raf = 0;

    const frame = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(target * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(frame);
      }
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <p ref={ref} className="font-serif-display text-4xl italic text-[#210D1D] sm:text-5xl">
      {val}
      {suffix}
    </p>
  );
}

export function HomeClient({
  collections,
  bestSellers,
  newArrivals,
  allProductsForDiscovery,
  reviews,
  heroSubheadline,
  storyBody,
}: HomeClientProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroMosaicY = useTransform(heroProgress, [0, 1], [0, 48]);
  const heroHeadlineY = useTransform(heroProgress, [0, 1], [0, 22]);

  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [activeFamily, setActiveFamily] = useState("OUD");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<{
    type: "idle" | "loading" | "success" | "error";
    message?: string;
  }>({ type: "idle" });

  // Cycle center mosaic bottle image smoothly
  useEffect(() => {
    const t = setInterval(() => {
      setSpotlightIdx((i) => (i + 1) % SPOTLIGHT_VISUALS.length);
    }, 4200);
    return () => clearInterval(t);
  }, []);

  const curatedCollections = collections.slice(0, 3);
  const signatureThree = (bestSellers.length >= 3 ? bestSellers : allProductsForDiscovery).slice(0, 3);
  const activeNoteMeta =
    NOTE_FAMILIES.find((f) => f.key === activeFamily) || NOTE_FAMILIES[0];
  const discoveryMatches = allProductsForDiscovery
    .filter((p) => p.fragranceFamily === activeFamily)
    .slice(0, 8);

  const safeReviews = reviews.length >= 2 ? reviews : [
    {
      id: "r1",
      customerName: "Ananya Kapoor",
      rating: 5,
      title: "Unforgettable",
      comment: "Oud Impérial lingers gracefully on silk and skin well into the next morning. Truly rare craftsmanship.",
      product: { name: "Oud Impérial", slug: "oud-imperial" },
    },
    {
      id: "r2",
      customerName: "Rohan Malhotra",
      rating: 5,
      title: "Pure Luxury",
      comment: "From the crystal flacon weight to the slow drydown of saffron and sandalwood, every detail feels bespoke.",
      product: { name: "Noir Santal 24", slug: "noir-santal-24" },
    },
  ];
  const leftReview = safeReviews[reviewIdx % safeReviews.length];
  const rightReview = safeReviews[(reviewIdx + 1) % safeReviews.length];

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
    <div className="relative overflow-hidden bg-[#F7F2E5] text-[#210D1D]">
      {/* Architectural ClipPath Definitions (Stepped Mosaic Cross & Sculpted Bottle Silhouette) */}
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0">
        <defs>
          <clipPath id="luxe-stepped-cross" clipPathUnits="objectBoundingBox">
            <path d="M 0.25 0.02 Q 0.25 0 0.27 0 H 0.73 Q 0.75 0 0.75 0.02 V 0.07 H 0.85 Q 0.87 0.07 0.87 0.09 V 0.16 H 0.98 Q 1 0.16 1 0.18 V 0.82 Q 1 0.84 0.98 0.84 H 0.87 V 0.91 Q 0.87 0.93 0.85 0.93 H 0.75 V 0.98 Q 0.75 1 0.73 1 H 0.27 Q 0.25 1 0.25 0.98 V 0.93 H 0.15 Q 0.13 0.93 0.13 0.91 V 0.84 H 0.02 Q 0 0.84 0 0.82 V 0.18 Q 0 0.16 0.02 0.16 H 0.13 V 0.09 Q 0.13 0.07 0.15 0.07 H 0.25 Z" />
          </clipPath>
          <clipPath id="luxe-bottle-silhouette" clipPathUnits="objectBoundingBox">
            <path d="M 0.26 0.02 Q 0.26 0 0.30 0 H 0.70 Q 0.74 0 0.74 0.02 V 0.13 Q 0.74 0.15 0.70 0.15 H 0.63 V 0.21 Q 0.63 0.23 0.67 0.25 L 0.86 0.34 Q 0.94 0.38 0.94 0.45 V 0.90 Q 0.94 1 0.82 1 H 0.18 Q 0.06 1 0.06 0.90 V 0.45 Q 0.06 0.38 0.14 0.34 L 0.33 0.25 Q 0.37 0.23 0.37 0.21 V 0.15 H 0.30 Q 0.26 0.15 0.26 0.13 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* 1. HERO SECTION ("MADE TO STICK IN YOUR MEMORY!" + Stepped-Cross Architectural Reveal) */}
      <section ref={heroRef} className="relative overflow-hidden bg-[#F7F2E5]">
        {/* Ambient Top-Right Magnolia Blossom Flourish */}
        <motion.div
          aria-hidden="true"
          animate={{ rotate: [0, 3, -1, 0], scale: [1, 1.04, 1], y: [0, 8, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-14 -top-10 h-60 w-60 overflow-hidden rounded-full opacity-35 blur-[1px] sm:h-80 sm:w-80"
        >
          <Image
            src="/images/editorial-blossom-silk.jpg"
            alt=""
            fill
            sizes="320px"
            className="object-cover"
          />
        </motion.div>

        <div className="luxury-container relative z-10 grid grid-cols-1 items-center gap-10 py-10 lg:min-h-[calc(100vh-140px)] lg:grid-cols-12 lg:py-12">
          {/* Left Monumental Typography Stack with Staggered Line Reveal */}
          <motion.div
            style={{ y: heroHeadlineY }}
            className="text-center lg:col-span-6 lg:text-left"
          >
            <EyebrowDivider label="Luxury Fragrance House" />

            <h1 className="mt-5 font-serif-display text-5xl font-medium uppercase leading-[0.95] tracking-[-0.02em] text-[#210D1D] sm:text-6xl lg:text-[4.4rem]">
              {[
                { text: "MADE TO", italic: false, delay: 0.08 },
                { text: "STICK IN YOUR", italic: false, delay: 0.18 },
                { text: "MEMORY!", italic: true, delay: 0.28 },
              ].map((line) => (
                <span key={line.text} className="block overflow-hidden">
                  <motion.span
                    initial={{ y: "105%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.7,
                      delay: line.delay,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`block ${line.italic ? "italic text-[#481B35]" : ""}`}
                  >
                    {line.text}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38 }}
              className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-[#210D1D]/70 lg:mx-0"
            >
              {heroSubheadline ||
                "Discover refined Extraits de Parfum crafted for unforgettable moments. Each scent blends noble oud, dawn florals, and timeless luxury."}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.48 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-5 lg:justify-start"
            >
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
                <Link href="/shop" className="btn-luxury-primary">
                  Shop Now
                </Link>
              </motion.div>
              <motion.div whileHover={{ x: 3 }}>
                <Link
                  href="/collections/oud-collection"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#481B35] transition-colors hover:text-[#210D1D]"
                >
                  Explore Collections <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Stepped-Cross Architectural Silhouette Mask + Orbital Accents */}
          <motion.div
            style={{ y: heroMosaicY }}
            className="relative flex items-center justify-center lg:col-span-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.015 }}
              className="relative h-[380px] w-[320px] sm:h-[460px] sm:w-[400px] lg:h-[500px] lg:w-[430px]"
            >
              {/* Soft Breathing Champagne Halo Behind Stepped Window */}
              <motion.div
                aria-hidden="true"
                animate={{ scale: [0.96, 1.06, 0.96], opacity: [0.55, 0.85, 0.55] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-4 rounded-full bg-[#EDE1C9]/70 blur-2xl"
              />

              {/* Subtle Floating Sparkle Orbital Motes */}
              <motion.span
                aria-hidden="true"
                animate={{ y: [-6, 8, -6], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-3 top-14 z-20 text-[#89546F]"
              >
                <Sparkles className="h-4 w-4" />
              </motion.span>
              <motion.span
                aria-hidden="true"
                animate={{ y: [6, -8, 6], opacity: [0.45, 0.95, 0.45] }}
                transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                className="absolute -right-2 bottom-16 z-20 text-[#481B35]"
              >
                <Sparkles className="h-3.5 w-3.5" />
              </motion.span>

              {/* Masked Hero Flacon Image */}
              <div
                className="relative h-full w-full overflow-hidden shadow-2xl"
                style={{ clipPath: "url(#luxe-stepped-cross)" }}
              >
                <motion.div
                  animate={{ scale: [1, 1.06, 1], y: [0, -6, 0] }}
                  transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
                  className="relative h-full w-full"
                >
                  <Image
                    src="/images/hero-stepped-oud.jpg"
                    alt="LUXEAURIC Oud Extrait crystal flacon glowing amidst sculptural wood"
                    fill
                    priority
                    sizes="(max-width: 768px) 340px, 460px"
                    className="object-cover"
                  />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Continuous Right-to-Left Botanical Word Marquee */}
        <div className="border-y border-[#210D1D]/10 bg-[#EFE6D4]/65 py-3.5">
          <div className="animate-luxe-marquee flex items-center whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.26em] text-[#481B35]">
            {[...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS].map(
              (word, idx) => (
                <span key={idx} className="inline-flex items-center">
                  <Sparkles className="mx-6 h-3.5 w-3.5 text-[#89546F]" />
                  <span>{word}</span>
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* 2. BOTANICAL ABOUT SCROLL STAGE ("More than a perfume, it is a personal signature") */}
      <section className="relative overflow-hidden py-20 lg:py-28">
        {/* Floating Left Amber Woods Still Life */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="pointer-events-none absolute -left-8 top-12 hidden h-56 w-56 overflow-hidden rounded-full border border-[#EDE1C9] opacity-85 shadow-xl lg:block"
        >
          <Image
            src="/images/bottle-woody.jpg"
            alt=""
            fill
            sizes="224px"
            className="object-cover"
          />
        </motion.div>

        {/* Floating Right Ivory Flacon Still Life */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          animate={{ y: [0, -8, 0] }}
          className="pointer-events-none absolute right-6 top-16 hidden h-60 w-44 lg:block"
        >
          <Image
            src="/images/flacon-champagne.png"
            alt=""
            fill
            sizes="180px"
            className="object-contain drop-shadow-xl"
          />
        </motion.div>

        <div className="luxury-container relative z-10 text-center">
          <EyebrowDivider label="About Us" />

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mt-4 max-w-2xl font-serif-display text-3xl font-normal leading-tight text-[#210D1D] sm:text-5xl"
          >
            More than a perfume,
            <br />
            <em className="italic text-[#481B35]">it is a personal signature</em>
          </motion.h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#210D1D]/70">
            {storyBody ||
              "Luxeauric Atelier creates fragrances that become part of your story. Macerated ninety days in dark amphorae using noble botanicals from Grasse and Kannauj, every flacon balances modern artistry with timeless craftsmanship."}
          </p>

          <div className="mt-6">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#481B35] underline underline-offset-4 hover:text-[#210D1D]"
            >
              Discover Our Story <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* 3-Column Metrics + Central Perfume Bottle Silhouette Reveal */}
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 items-center gap-10 md:grid-cols-12">
            <div className="grid grid-cols-2 gap-8 md:col-span-4 md:grid-cols-1 md:gap-12">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5 }}
              >
                <AnimatedCounter target={50} suffix="+" />
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#89546F]">
                  Unique Scents
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: 0.12 }}
              >
                <AnimatedCounter target={98} suffix="%" />
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#89546F]">
                  Satisfaction Rate
                </p>
              </motion.div>
            </div>

            {/* Central Glowing Bottle Silhouette Backdrop + Cutout Flacon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto flex h-[340px] w-[260px] items-center justify-center md:col-span-4"
            >
              <motion.div
                aria-hidden="true"
                animate={{ scale: [0.98, 1.04, 0.98] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-[#EFE6D4]"
                style={{ clipPath: "url(#luxe-bottle-silhouette)" }}
              />
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative h-[300px] w-[220px] overflow-hidden shadow-xl"
                style={{ clipPath: "url(#luxe-bottle-silhouette)" }}
              >
                <Image
                  src="/images/bottle-oud.jpg"
                  alt="Luxeauric signature botanical silhouette"
                  fill
                  sizes="220px"
                  className="object-cover"
                />
              </motion.div>
            </motion.div>

            <div className="grid grid-cols-2 gap-8 md:col-span-4 md:grid-cols-1 md:gap-12">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5 }}
              >
                <AnimatedCounter target={25} suffix="k+" />
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#89546F]">
                  Happy Collectors
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: 0.12 }}
              >
                <AnimatedCounter target={12} />
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#89546F]">
                  Luxury Collections
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STAGGERED ASYMMETRIC COLLECTION SHOWCASE ("Discover timeless fragrance selections") */}
      <section className="border-y border-[#210D1D]/10 bg-[#EFE6D4]/30 py-20 lg:py-24">
        <div className="luxury-container grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Heading + Bottom-Left Staggered Card */}
          <div className="space-y-12 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6 }}
            >
              <EyebrowDivider label="Our Collections" />
              <h2 className="mt-4 font-serif-display text-4xl font-normal leading-tight text-[#210D1D] sm:text-5xl">
                Discover timeless
                <br />
                <em className="italic text-[#481B35]">fragrance selections</em>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#210D1D]/70">
                Explore creations composed for every mood, season, and memory — whether radiant florals, smoked oud woods, or luminous musks.
              </p>
            </motion.div>

            {curatedCollections[1] && (
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.55 }}
              >
                <Link
                  href={`/collections/${curatedCollections[1].slug}`}
                  className="group block overflow-hidden rounded-3xl border border-[#210D1D]/15 bg-white p-3.5 shadow-sm transition-shadow hover:shadow-xl"
                >
                  <div className="relative aspect-[4/3.6] overflow-hidden rounded-2xl bg-[#EFE6D4]">
                    <Image
                      src={curatedCollections[1].bannerImage}
                      alt={curatedCollections[1].name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-2 pb-2 pt-4">
                    <h3 className="font-serif-display text-xl text-[#210D1D]">
                      {curatedCollections[1].name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-[#210D1D]/65">
                      {curatedCollections[1].description || curatedCollections[1].subtitle}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#481B35] transition-transform duration-300 group-hover:translate-x-1">
                      Shop Collection <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            )}
          </div>

          {/* Right Column: Prominent Tall Hero Card + Offset Lower Card */}
          <div className="space-y-8 lg:col-span-7 lg:pl-8">
            {curatedCollections[0] && (
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.55 }}
              >
                <Link
                  href={`/collections/${curatedCollections[0].slug}`}
                  className="group block overflow-hidden rounded-3xl border border-[#210D1D]/15 bg-white p-4 shadow-sm transition-shadow hover:shadow-xl"
                >
                  <div className="relative aspect-[4/3.5] overflow-hidden rounded-2xl bg-[#210D1D]">
                    <Image
                      src={curatedCollections[0].bannerImage}
                      alt={curatedCollections[0].name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-between gap-3 px-2 pb-2 pt-5 sm:flex-row sm:items-end">
                    <div>
                      <h3 className="font-serif-display text-2xl text-[#210D1D]">
                        {curatedCollections[0].name}
                      </h3>
                      <p className="mt-1 text-xs text-[#210D1D]/65">
                        {curatedCollections[0].description || curatedCollections[0].subtitle}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#481B35] transition-transform duration-300 group-hover:translate-x-1">
                      Shop Collection <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            )}

            {curatedCollections[2] && (
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="lg:ml-auto lg:w-4/5"
              >
                <Link
                  href={`/collections/${curatedCollections[2].slug}`}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#210D1D]/15 bg-white p-3.5 shadow-sm transition-shadow hover:shadow-xl sm:flex-row sm:items-center sm:gap-5"
                >
                  <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-2xl bg-[#EFE6D4] sm:w-48">
                    <Image
                      src={curatedCollections[2].bannerImage}
                      alt={curatedCollections[2].name}
                      fill
                      sizes="200px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-1 py-3">
                    <h3 className="font-serif-display text-xl text-[#210D1D]">
                      {curatedCollections[2].name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-[#210D1D]/65">
                      {curatedCollections[2].description || curatedCollections[2].subtitle}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#481B35] transition-transform duration-300 group-hover:translate-x-1">
                      Shop Collection <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE SCENTS 3-COLUMN SHOWCASE ("Elegant fragrances with timeless essence") */}
      <section className="luxury-container py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <EyebrowDivider label="Signature Scents" />
          <h2 className="mt-4 font-serif-display text-3xl font-normal leading-tight text-[#210D1D] sm:text-5xl">
            Elegant fragrances with
            <br />
            <em className="italic text-[#481B35]">timeless essence</em>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#210D1D]/70">
            Our signature Extraits are crafted to stay with you beautifully, leaving a luminous trail of poise, warmth, and quiet luxury.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {signatureThree.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} variant="arch" />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          className="mt-10 text-center"
        >
          <Link href="/shop" className="btn-luxury-primary">
            View All Creations <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </motion.div>
      </section>

      {/* 5. BESTSELLING FRAGRANCES + MOSAIC BOTTLE SILHOUETTE SPOTLIGHT */}
      <section className="border-y border-[#210D1D]/10 bg-[#EFE6D4]/30 py-20 lg:py-24">
        <div className="luxury-container">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="text-center"
          >
            <EyebrowDivider label="Signature Scents" />
            <h2 className="mt-4 font-serif-display text-3xl font-normal leading-tight text-[#210D1D] sm:text-5xl">
              Bestselling fragrances,
              <br />
              <em className="italic text-[#481B35]">pure refinement</em>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#210D1D]/70">
              Loved by our collectors for their depth, projection, and 90-day aged character — these are the creations people return to again and again.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Continuous Right-to-Left Auto-Scrolling Arched Best Sellers */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <AutoScrollProductTrack
                products={bestSellers}
                variant="arch"
                speed={0.75}
                cardWidthClass="w-[260px] sm:w-[276px]"
              />
              <div className="mt-7 flex items-center justify-between gap-4">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
                  <Link href="/shop?bestSeller=true" className="btn-luxury-primary">
                    Shop Now <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </motion.div>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#89546F]">
                  Auto-scrolling · Hover to pause
                </span>
              </div>
            </motion.div>

            {/* Right Mosaic Tile Card + Centered Bottle Silhouette Spotlight */}
            <motion.div
              initial={{ opacity: 0, x: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-5"
            >
              <div className="relative aspect-square overflow-hidden rounded-3xl border border-[#210D1D]/15 bg-[#EAE1D3] shadow-xl">
                <Image
                  src="/images/mosaic-bottles-bg.jpg"
                  alt="Luxeauric bottle mosaic backdrop"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />

                {/* Pale Champagne Bottle Glow Frame */}
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <motion.div
                    aria-hidden="true"
                    animate={{ scale: [0.98, 1.05, 0.98], opacity: [0.72, 0.92, 0.72] }}
                    transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute h-[76%] w-[58%] bg-[#EDE1C9]/80 shadow-lg"
                    style={{ clipPath: "url(#luxe-bottle-silhouette)" }}
                  />
                  <div
                    className="relative h-[68%] w-[52%] overflow-hidden shadow-2xl"
                    style={{ clipPath: "url(#luxe-bottle-silhouette)" }}
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={spotlightIdx}
                        initial={{ opacity: 0, x: 42, scale: 1.05 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -42, scale: 0.96 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="relative h-full w-full"
                      >
                        <Image
                          src={SPOTLIGHT_VISUALS[spotlightIdx]}
                          alt="Luxeauric spotlight perfume silhouette"
                          fill
                          sizes="260px"
                          className="object-cover"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS CENTERPIECE ("Honest words, meaningful impressions") */}
      <section className="luxury-container py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <EyebrowDivider label="Testimonials" />
          <h2 className="mt-4 font-serif-display text-3xl font-normal leading-tight text-[#210D1D] sm:text-5xl">
            Honest words,
            <br />
            <em className="italic text-[#481B35]">meaningful impressions</em>
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Testimonial Card */}
          <div className="lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={`left-${leftReview.id}-${reviewIdx}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.35 }}
                whileHover={{ y: -4 }}
                className="rounded-3xl border border-[#210D1D]/15 bg-white p-7 shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif-display text-4xl leading-none text-[#210D1D]">
                    &ldquo;
                  </span>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: leftReview.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-[#89546F] text-[#89546F]" />
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#210D1D]/75">
                  {leftReview.comment}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-[#210D1D]/10 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-luxe-gradient flex h-9 w-9 items-center justify-center rounded-full font-serif-display text-xs text-[#F7F2E5]">
                      {leftReview.customerName.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#210D1D]">
                        {leftReview.customerName}
                      </p>
                      <p className="text-[10px] uppercase tracking-[0.14em] text-[#89546F]">
                        Verified Collector
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/product/${leftReview.product.slug}`}
                    className="text-[11px] font-medium text-[#481B35] underline underline-offset-4"
                  >
                    {leftReview.product.name}
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center Bottle Silhouette Visual + Prev/Next Buttons */}
          <div className="flex flex-col items-center lg:col-span-4">
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative h-[340px] w-[240px] overflow-hidden shadow-2xl"
              style={{ clipPath: "url(#luxe-bottle-silhouette)" }}
            >
              <Image
                src="/images/hero-stepped-oud.jpg"
                alt="Featured collector favorite bottle"
                fill
                sizes="260px"
                className="object-cover"
              />
            </motion.div>

            <div className="mt-6 flex items-center gap-3">
              <motion.button
                type="button"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() =>
                  setReviewIdx((i) => (i - 1 + safeReviews.length) % safeReviews.length)
                }
                aria-label="Previous testimonial"
                className="bg-luxe-gradient flex h-10 w-10 items-center justify-center rounded-full text-[#F7F2E5] shadow-md"
              >
                <ChevronLeft className="h-4 w-4" />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setReviewIdx((i) => (i + 1) % safeReviews.length)}
                aria-label="Next testimonial"
                className="bg-luxe-gradient flex h-10 w-10 items-center justify-center rounded-full text-[#F7F2E5] shadow-md"
              >
                <ChevronRight className="h-4 w-4" />
              </motion.button>
            </div>
          </div>

          {/* Right Testimonial Card */}
          <div className="lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={`right-${rightReview.id}-${reviewIdx}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                whileHover={{ y: -4 }}
                className="rounded-3xl border border-[#210D1D]/15 bg-white p-7 shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif-display text-4xl leading-none text-[#210D1D]">
                    &ldquo;
                  </span>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: rightReview.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-[#89546F] text-[#89546F]" />
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#210D1D]/75">
                  {rightReview.comment}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-[#210D1D]/10 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-luxe-gradient flex h-9 w-9 items-center justify-center rounded-full font-serif-display text-xs text-[#F7F2E5]">
                      {rightReview.customerName.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#210D1D]">
                        {rightReview.customerName}
                      </p>
                      <p className="text-[10px] uppercase tracking-[0.14em] text-[#89546F]">
                        Verified Collector
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/product/${rightReview.product.slug}`}
                    className="text-[11px] font-medium text-[#481B35] underline underline-offset-4"
                  >
                    {rightReview.product.name}
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE OLFACTORY NOTES EXPLORER + NEW ARRIVALS */}
      <section id="fragrance-discovery" className="border-y border-[#210D1D]/10 bg-[#EFE6D4]/30 py-16 lg:py-20">
        <div className="luxury-container">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="text-center"
          >
            <EyebrowDivider label="Interactive Scent Finder" />
            <h2 className="mt-3 font-serif-display text-3xl font-normal uppercase tracking-[0.06em] sm:text-4xl">
              Discover by Fragrance Notes
            </h2>
          </motion.div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            {NOTE_FAMILIES.map((fam) => {
              const active = activeFamily === fam.key;
              return (
                <motion.button
                  key={fam.key}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveFamily(fam.key)}
                  className={`relative rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? "border-[#210D1D] text-[#F7F2E5]"
                      : "border-[#210D1D]/20 bg-white text-[#210D1D] hover:border-[#481B35]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeNotePill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="bg-luxe-gradient absolute inset-0 rounded-full shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{fam.label}</span>
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeNoteMeta.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="mt-6 flex flex-col items-center justify-between gap-4 rounded-3xl border border-[#210D1D]/15 bg-white px-6 py-5 shadow-xs sm:flex-row"
            >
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
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`track-${activeFamily}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-7"
            >
              <AutoScrollProductTrack products={discoveryMatches} variant="arch" speed={0.68} />
            </motion.div>
          </AnimatePresence>

          {/* New Arrivals Auto-Scroll Track */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="mt-14 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#89546F]">
                Fresh from the Atelier
              </p>
              <h2 className="mt-1 font-serif-display text-2xl font-normal uppercase tracking-[0.06em] sm:text-3xl">
                New Arrivals
              </h2>
            </div>
            <Link
              href="/shop?sort=newest"
              className="text-xs font-semibold uppercase tracking-[0.18em] text-[#481B35] underline underline-offset-4"
            >
              Explore New Launches →
            </Link>
          </motion.div>

          <div className="mt-6">
            <AutoScrollProductTrack products={newArrivals} variant="arch" speed={0.62} />
          </div>
        </div>
      </section>

      {/* 8. NEWSLETTER BOTANICAL SILK STAGE ("Stay connected to elegance in every drop") */}
      <section className="relative overflow-hidden bg-[#F7F2E5] pt-16 pb-10 lg:pt-24">
        <div className="luxury-container relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <EyebrowDivider label="Signature Scents" />
            <h2 className="mt-4 font-serif-display text-4xl font-normal leading-tight text-[#210D1D] sm:text-5xl">
              Stay connected to
              <br />
              <em className="italic text-[#481B35]">elegance in every drop</em>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#210D1D]/70">
              Join the Luxeauric Atelier Circle for private reserve releases, scent stories, early access offers, and complimentary discovery notes.
            </p>

            <form
              onSubmit={handleNewsletter}
              className="mt-7 flex max-w-lg flex-col gap-3 sm:flex-row sm:items-center"
            >
              <div className="flex flex-1 items-center gap-2.5 rounded-full border border-[#210D1D]/15 bg-white px-5 py-3 shadow-xs transition-all focus-within:border-[#481B35] focus-within:shadow-md">
                <Mail className="h-4 w-4 text-[#89546F]" strokeWidth={1.6} />
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-transparent text-sm text-[#210D1D] placeholder:text-[#210D1D]/45 focus:outline-none"
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                disabled={newsletterStatus.type === "loading"}
                className="btn-luxury-primary shrink-0 px-8"
              >
                {newsletterStatus.type === "loading" ? "Subscribing..." : "Subscribe"}
              </motion.button>
            </form>

            <AnimatePresence>
              {newsletterStatus.type === "success" && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-[#210D1D]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#481B35]" />
                  {newsletterStatus.message}
                </motion.p>
              )}
              {newsletterStatus.type === "error" && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-3 text-xs text-red-700"
                >
                  {newsletterStatus.message}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65 }}
            className="relative flex items-center justify-center lg:col-span-6"
          >
            <motion.div
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.4 }}
              className="relative h-[300px] w-full max-w-[540px] overflow-hidden rounded-[36px] border border-[#EDE1C9] shadow-xl sm:h-[340px]"
            >
              <Image
                src="/images/hero-silk-flacon.jpg"
                alt="Luxeauric crystal bottle resting on draped champagne satin silk"
                fill
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-cover"
              />
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-4 left-4 rounded-full bg-[#210D1D]/85 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#EDE1C9] backdrop-blur-md"
              >
                Complimentary Welcome · {formatINR(3150)} Starting Reserve
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
