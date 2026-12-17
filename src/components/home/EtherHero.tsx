"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, X, Sparkles } from "lucide-react";
import type { ProductDTO } from "@/types/store";
import { formatINR } from "@/lib/pricing";

interface ShowcaseBlueprint {
  key: string;
  matchName: string;
  fallbackSlug: string;
  shortLabel: string;
  fullTitle: string;
  backdropWord: string;
  flaconSrc: string;
  fallbackNotes: string[];
  fallbackSizeMl: number;
  fallbackPrice: number;
  fallbackDesc: string;
}

const SHOWCASE_BLUEPRINTS: ShowcaseBlueprint[] = [
  {
    key: "velours-de-rose",
    matchName: "Vélours de Rose",
    fallbackSlug: "velours-de-rose",
    shortLabel: "VÉLOURS ROSE",
    fullTitle: "LUXEAURIC VÉLOURS DE ROSE",
    backdropWord: "LUXEAURIC",
    flaconSrc: "/images/flacon-rose.png",
    fallbackNotes: ["Centifolia Rose", "Cashmere Musk", "White Peony", "White Orris"],
    fallbackSizeMl: 50,
    fallbackPrice: 3150,
    fallbackDesc:
      "A luminous composition inspired by dawn petals in Grasse. Delicate rose and white peony blend with airy cashmere musk and warm vanilla for an unforgettable trail.",
  },
  {
    key: "oud-imperial",
    matchName: "Oud Impérial",
    fallbackSlug: "oud-imperial",
    shortLabel: "OUD IMPÉRIAL",
    fullTitle: "LUXEAURIC OUD IMPÉRIAL",
    backdropWord: "IMPÉRIAL",
    flaconSrc: "/images/flacon-oud.png",
    fallbackNotes: ["Assam Agarwood", "Kashmiri Saffron", "Turkish Rose", "Ambergris"],
    fallbackSizeMl: 50,
    fallbackPrice: 3890,
    fallbackDesc:
      "Rare Assam agarwood aged ninety days with Kashmiri saffron and velvety Turkish rose. Sculpted in small batches for deep resinous resonance that lingers past midnight.",
  },
  {
    key: "ambre-mystique",
    matchName: "Ambre Mystique",
    fallbackSlug: "ambre-mystique",
    shortLabel: "AMBRE MYSTIQUE",
    fullTitle: "LUXEAURIC AMBRE MYSTIQUE",
    backdropWord: "MYSTIQUE",
    flaconSrc: "/images/flacon-champagne.png",
    fallbackNotes: ["Golden Amber", "Cinnamon Bark", "Madagascar Vanilla", "Warm Tonka"],
    fallbackSizeMl: 50,
    fallbackPrice: 3690,
    fallbackDesc:
      "Molten amber spun through warm Ceylon spice and toasted tonka bean. Smooth, luminous, and effortlessly skin-hugging from golden hour into the evening.",
  },
];

const AUTO_SLIDE_MS = 4800;

function extractFourNotes(product: ProductDTO | undefined, fallback: string[]): string[] {
  if (!product) return fallback;
  const combined = `${product.topNotes}, ${product.heartNotes}, ${product.baseNotes}`
    .split(",")
    .map((n) => n.trim())
    .filter(Boolean);
  return combined.length >= 4 ? combined.slice(0, 4) : fallback;
}

export function EtherHero({
  products,
  heroHeadline,
  heroSubheadline,
}: {
  products: ProductDTO[];
  heroHeadline?: string;
  heroSubheadline?: string;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [filmOpen, setFilmOpen] = useState(false);
  const [filmTrack, setFilmTrack] = useState<0 | 1>(0);

  const slides = useMemo(() => {
    return SHOWCASE_BLUEPRINTS.map((bp, idx) => {
      const matched = products.find(
        (p) =>
          p.name.toLowerCase() === bp.matchName.toLowerCase() ||
          p.slug.toLowerCase().includes(bp.fallbackSlug)
      );
      const variant50 =
        matched?.variants?.find((v) => v.sizeMl === 50) || matched?.variants?.[0];
      const livePrice =
        variant50?.salePrice ??
        variant50?.price ??
        matched?.salePrice ??
        matched?.price ??
        bp.fallbackPrice;

      return {
        ...bp,
        slug: matched?.slug || bp.fallbackSlug,
        notes: extractFourNotes(matched, bp.fallbackNotes),
        sizeMl: variant50?.sizeMl ?? bp.fallbackSizeMl,
        price: livePrice,
        description:
          idx === 0 && heroSubheadline
            ? matched?.description || heroSubheadline
            : matched?.description || bp.fallbackDesc,
      };
    });
  }, [products, heroSubheadline]);

  // Right-to-left continuous luxury showcase auto-scroll
  useEffect(() => {
    if (paused || filmOpen) return;
    const timer = setInterval(() => {
      setActiveIdx((i) => (i + 1) % slides.length);
    }, AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [paused, filmOpen, slides.length]);

  const active = slides[activeIdx];
  const prevSlide = () => setActiveIdx((i) => (i - 1 + slides.length) % slides.length);
  const nextSlide = () => setActiveIdx((i) => (i + 1) % slides.length);

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative flex flex-col justify-center overflow-hidden border-b border-plum-royal/15 bg-[#EADCE3] lg:h-[calc(100vh-117px)] lg:min-h-[640px] lg:max-h-[780px]"
    >
      {/* Live Seamless Ambient Clouds & Morning Sunbeams MP4 Video Backdrop */}
      <div className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden">
        <Image
          src="/images/hero-ether-backdrop.jpg"
          alt="Luxeauric Atelier ambient ethereal clouds"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <video
          src="/videos/hero-ether-ambient.mp4"
          poster="/images/hero-ether-backdrop.jpg"
          autoPlay
          muted
          loop
          playsInline
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(33,13,29,0.16) 0%, rgba(247,242,229,0.06) 48%, rgba(33,13,29,0.24) 100%)",
          }}
        />
        {/* Luminous Sunbeam Shimmer */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.3, 0.58, 0.3], x: [-20, 20, -20] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-24 -top-24 h-[520px] w-[520px] rounded-full bg-[#EDE1C9]/30 blur-3xl"
        />
      </div>

      {/* Rotating Whisper-Thin Orbital Halo Ring Behind Centerpiece */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 95, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#F7F2E5]/45 sm:h-[700px] sm:w-[700px] lg:h-[840px] lg:w-[840px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F7F2E5]/35 sm:h-[600px] sm:w-[600px] lg:h-[720px] lg:w-[720px]"
      />

      {/* Fit-to-Screen Hero Composition Container */}
      <div className="luxury-container relative z-10 w-full py-5 sm:py-7 lg:py-6">
        {/* Giant Watermark Wordmark Gliding Right-to-Left Behind Floating Bottle */}
        <div className="pointer-events-none relative mx-auto max-w-6xl select-none text-center">
          <div className="flex items-center justify-between px-1 sm:px-4">
            <motion.p
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.38em] text-[#F7F2E5] drop-shadow-sm sm:text-xs"
            >
              <Sparkles className="h-3.5 w-3.5 text-champagne" /> FEEL THE
            </motion.p>
            <motion.p
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="hidden text-[10px] font-semibold uppercase tracking-[0.32em] text-[#F7F2E5]/90 drop-shadow-sm sm:block"
            >
              GRASSE &amp; INDIA · EXTRAIT ARCHIVE
            </motion.p>
          </div>

          <AnimatePresence mode="wait">
            <motion.h1
              key={active.backdropWord}
              initial={{ opacity: 0, x: 64 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -64 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-0.5 font-serif-display text-[clamp(3.1rem,11vw,9.4rem)] font-medium uppercase leading-[0.86] tracking-[0.04em] text-[#F7F2E5]/80 drop-shadow-[0_10px_30px_rgba(33,13,29,0.16)]"
            >
              <span className="sr-only">{heroHeadline || active.fullTitle} — </span>
              {active.backdropWord}
            </motion.h1>
          </AnimatePresence>
        </div>

        {/* 3-Column Floating Overlay Grid */}
        <div className="relative z-20 -mt-3 grid grid-cols-1 items-center gap-6 sm:-mt-6 lg:-mt-12 lg:grid-cols-12 lg:gap-5">
          {/* LEFT: Vertical Frosted Point-by-Point Notes / Volume / Price Capsule + PLAY FILM */}
          <div className="order-2 flex flex-col items-center lg:order-1 lg:col-span-3 lg:items-start">
            <AnimatePresence mode="wait">
              <motion.div
                key={`notes-${active.key}`}
                initial={{ opacity: 0, x: 36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -36 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="glass-hero-card w-full max-w-[225px] rounded-[26px] px-5 py-5 text-charcoal"
              >
                <ul className="space-y-1.5 text-left text-xs font-medium tracking-[0.02em] text-plum-deep">
                  {active.notes.map((note, idx) => (
                    <motion.li
                      key={note}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.32, delay: 0.12 + idx * 0.09 }}
                      className="flex items-start gap-2 leading-snug"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-plum-deep" />
                      <span>{note}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* Point 2: Thin Vertical Connector Arrow */}
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.48 }}
                  className="my-2.5 flex justify-center text-plum-deep/70"
                >
                  <svg width="12" height="22" viewBox="0 0 12 22" fill="none" aria-hidden="true">
                    <path
                      d="M6 1V20M6 20L2.5 16M6 20L9.5 16"
                      stroke="currentColor"
                      strokeWidth="1.15"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.55 }}
                  className="text-center font-serif-display text-base font-medium italic tracking-[0.08em] text-plum-deep sm:text-lg"
                >
                  {active.sizeMl} ML
                </motion.p>

                {/* Point 3: Thin Vertical Connector Arrow */}
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.62 }}
                  className="my-2.5 flex justify-center text-plum-deep/70"
                >
                  <svg width="12" height="22" viewBox="0 0 12 22" fill="none" aria-hidden="true">
                    <path
                      d="M6 1V20M6 20L2.5 16M6 20L9.5 16"
                      stroke="currentColor"
                      strokeWidth="1.15"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, delay: 0.68 }}
                  className="text-center font-serif-display text-2xl font-semibold italic text-plum-deep"
                >
                  {formatINR(active.price)}
                </motion.p>
              </motion.div>
            </AnimatePresence>

            {/* PLAY FILM Interactive Button */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setFilmOpen(true)}
              className="group mt-4 inline-flex items-center gap-3 rounded-full bg-plum-deep/40 py-1.5 pl-1.5 pr-5 text-[#F7F2E5] backdrop-blur-md transition-all hover:bg-plum-deep/80"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F2E5] text-plum-deep shadow-lg transition-transform duration-300 group-hover:scale-105">
                <Play className="ml-0.5 h-3.5 w-3.5 fill-plum-deep" />
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em]">
                PLAY FILM
              </span>
            </motion.button>
          </div>

          {/* CENTER: Right-to-Left Animated Transparent Floating Perfume Flacon */}
          <div className="order-1 flex flex-col items-center justify-center lg:order-2 lg:col-span-5">
            <div className="relative flex h-[280px] w-[200px] items-center justify-center sm:h-[360px] sm:w-[255px] lg:h-[400px] lg:w-[285px]">
              {/* Soft Atmospheric Plinth Glow Beneath Floating Bottle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-1/2 h-9 w-40 -translate-x-1/2 rounded-full bg-plum-deep/25 blur-xl"
              />

              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative h-full w-full"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.flaconSrc}
                    initial={{ opacity: 0, x: 80, scale: 0.94, rotate: 2 }}
                    animate={{ opacity: 1, x: 0, scale: 1, rotate: -2 }}
                    exit={{ opacity: 0, x: -80, scale: 0.94, rotate: -5 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full drop-shadow-[0_26px_40px_rgba(33,13,29,0.28)]"
                  >
                    <Image
                      src={active.flaconSrc}
                      alt={active.fullTitle}
                      fill
                      priority
                      sizes="(max-width: 768px) 220px, 300px"
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              {/* Soft Swirling Ethereal Cloud Veil Embracing Flacon Base */}
              <div className="pointer-events-none absolute -bottom-8 left-1/2 z-10 h-28 w-[340px] -translate-x-1/2 sm:h-32 sm:w-[410px]">
                <motion.div
                  aria-hidden="true"
                  animate={{ x: [8, -10, 8], opacity: [0.85, 0.96, 0.85] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                  className="relative h-full w-full"
                >
                  <Image
                    src="/images/hero-cloud-veil.png"
                    alt=""
                    fill
                    sizes="410px"
                    className="object-contain"
                  />
                </motion.div>
              </div>
            </div>
          </div>

          {/* RIGHT: Right-to-Left Frosted Narrative Card + Plum Pill CTA + 3 Mini Switcher Cards */}
          <div className="order-3 flex flex-col gap-3.5 lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={`desc-${active.key}`}
                initial={{ opacity: 0, x: 42 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -42 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="glass-hero-card rounded-[24px] bg-[#F7F2E5]/55 p-4.5 text-charcoal sm:p-5"
              >
                <h2 className="font-serif-display text-sm font-semibold uppercase italic tracking-[0.14em] text-plum-deep sm:text-base">
                  {active.fullTitle}
                </h2>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-plum-deep/85 sm:text-[13px]">
                  {active.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Full-Width Deep Plum Pill CTA with Elongated Sleek Arrow */}
            <Link
              href={`/product/${active.slug}`}
              className="bg-luxe-gradient group flex w-full items-center justify-between rounded-full px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F7F2E5] shadow-[0_14px_30px_-10px_rgba(33,13,29,0.45)] transition-all duration-300 hover:scale-[1.015] hover:brightness-110"
            >
              <span>DISCOVER FRAGRANCE</span>
              <svg
                width="54"
                height="12"
                viewBox="0 0 54 12"
                fill="none"
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1.5"
              >
                <path
                  d="M1 6H52M52 6L47.5 1.5M52 6L47.5 10.5"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

            {/* 3-Card Interactive Flacon Switcher with Auto-Scroll Progress Indicator */}
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous signature fragrance"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F7F2E5]/70 bg-[#F7F2E5]/55 text-plum-deep backdrop-blur-md transition-all hover:bg-[#F7F2E5]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="grid flex-1 grid-cols-3 gap-2">
                {slides.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`Showcase ${item.shortLabel}`}
                      className={`group relative flex flex-col items-center overflow-hidden rounded-2xl border p-2 text-center backdrop-blur-md transition-all duration-300 ${
                        isActive
                          ? "border-plum-deep bg-[#F7F2E5]/95 shadow-lg ring-2 ring-champagne/90"
                          : "border-[#F7F2E5]/65 bg-[#F7F2E5]/75 opacity-90 hover:bg-[#F7F2E5]/95 hover:opacity-100"
                      }`}
                    >
                      <div className="relative h-14 w-11 sm:h-16 sm:w-12">
                        <Image
                          src={item.flaconSrc}
                          alt={item.shortLabel}
                          fill
                          sizes="60px"
                          className="object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <span className="mt-1 font-serif-display text-[8px] font-bold uppercase leading-tight tracking-[0.03em] text-plum-deep sm:text-[9px]">
                        {item.shortLabel}
                      </span>
                      {isActive && !paused && !filmOpen && (
                        <motion.span
                          key={`prog-${activeIdx}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: AUTO_SLIDE_MS / 1000, ease: "linear" }}
                          className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-plum-royal"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next signature fragrance"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F7F2E5]/70 bg-[#F7F2E5]/55 text-plum-deep backdrop-blur-md transition-all hover:bg-[#F7F2E5]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Atelier Campaign Film Modal */}
      <AnimatePresence>
        {filmOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-plum-deep/85 p-4 backdrop-blur-md"
            onClick={() => setFilmOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-champagne/40 bg-plum-deep p-4 text-ivory shadow-2xl sm:p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-champagne">
                    Luxeauric Atelier · Campaign Film
                  </p>
                  <h3 className="font-serif-display text-xl italic text-[#F7F2E5]">
                    {filmTrack === 0
                      ? "Chapter I — The Ethereal Signature Showcase"
                      : "Chapter II — Maceration in Grasse & Kannauj"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setFilmOpen(false)}
                  aria-label="Close campaign film"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-champagne/40 text-champagne hover:bg-champagne hover:text-plum-deep"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
                <video
                  key={filmTrack}
                  src={
                    filmTrack === 0
                      ? "/videos/atelier-hero-film.mp4"
                      : "/videos/atelier-story-1.mp4"
                  }
                  controls
                  autoPlay
                  playsInline
                  loop
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setFilmTrack(0)}
                    className={`rounded-full px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-all ${
                      filmTrack === 0
                        ? "bg-champagne text-plum-deep"
                        : "border border-champagne/40 text-ivory hover:border-champagne"
                    }`}
                  >
                    Film I · Ethereal Showcase
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilmTrack(1)}
                    className={`rounded-full px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-all ${
                      filmTrack === 1
                        ? "bg-champagne text-plum-deep"
                        : "border border-champagne/40 text-ivory hover:border-champagne"
                    }`}
                  >
                    Film II · Atelier Maceration
                  </button>
                </div>

                <Link
                  href={`/product/${active.slug}`}
                  onClick={() => setFilmOpen(false)}
                  className="rounded-full bg-champagne px-5 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-plum-deep hover:bg-ivory"
                >
                  Shop {active.shortLabel} →
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
