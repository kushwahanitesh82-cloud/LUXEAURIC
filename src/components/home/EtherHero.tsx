"use client";

import React, { useMemo, useState } from "react";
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

  const active = slides[activeIdx];
  const prevSlide = () => setActiveIdx((i) => (i - 1 + slides.length) % slides.length);
  const nextSlide = () => setActiveIdx((i) => (i + 1) % slides.length);

  return (
    <section className="relative overflow-hidden border-b border-plum-royal/15 bg-[#EADCE3]">
      {/* Ethereal Clouds & Quartz Campaign Canvas */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-ether-backdrop.jpg"
          alt="Luxeauric Atelier ethereal cloud and quartz campaign canvas"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(33,13,29,0.14) 0%, rgba(247,242,229,0.06) 45%, rgba(33,13,29,0.22) 100%)",
          }}
        />
      </div>

      {/* Whisper-Thin Circular Orbital Halo Ring Behind Centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F7F2E5]/45 sm:h-[760px] sm:w-[760px] lg:h-[940px] lg:w-[940px]"
      />

      {/* Giant Watermark Wordmark Sits Cleanly Behind Floating Bottle */}
      <div className="luxury-container relative z-10 pb-10 pt-8 sm:pt-12 lg:pb-14 lg:pt-14">
        <div className="pointer-events-none relative mx-auto max-w-6xl select-none pt-1 text-center lg:pt-2">
          <div className="flex items-center justify-between px-1 sm:px-4">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.38em] text-[#F7F2E5] drop-shadow-sm sm:text-xs">
              <Sparkles className="h-3.5 w-3.5 text-champagne" /> FEEL THE
            </p>
            <p className="hidden text-[10px] font-semibold uppercase tracking-[0.32em] text-[#F7F2E5]/90 drop-shadow-sm sm:block">
              GRASSE &amp; INDIA · EXTRAIT ARCHIVE
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.h1
              key={active.backdropWord}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45 }}
              className="mt-1 font-serif-display text-[clamp(3.3rem,12.5vw,10.8rem)] font-medium uppercase leading-[0.88] tracking-[0.04em] text-[#F7F2E5]/75 drop-shadow-[0_10px_30px_rgba(33,13,29,0.16)]"
            >
              <span className="sr-only">{heroHeadline || active.fullTitle} — </span>
              {active.backdropWord}
            </motion.h1>
          </AnimatePresence>
        </div>

        {/* 3-Column Floating Overlay Grid */}
        <div className="relative z-20 -mt-4 grid grid-cols-1 items-center gap-8 sm:-mt-8 lg:-mt-16 lg:grid-cols-12 lg:gap-6">
          {/* LEFT: Vertical Frosted Notes / Volume / Price Capsule + PLAY FILM */}
          <div className="order-2 flex flex-col items-center lg:order-1 lg:col-span-3 lg:items-start">
            <motion.div
              key={`notes-${active.key}`}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="glass-hero-card w-full max-w-[230px] rounded-[28px] px-5 py-6 text-charcoal"
            >
              <ul className="space-y-1.5 text-left text-xs font-medium tracking-[0.02em] text-plum-deep">
                {active.notes.map((note) => (
                  <li key={note} className="flex items-start gap-2 leading-snug">
                    <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-plum-deep" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>

              {/* Thin Vertical Connector Arrow */}
              <div className="my-3.5 flex justify-center text-plum-deep/65">
                <svg width="12" height="28" viewBox="0 0 12 28" fill="none" aria-hidden="true">
                  <path
                    d="M6 1V26M6 26L2 21.5M6 26L10 21.5"
                    stroke="currentColor"
                    strokeWidth="1.15"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <p className="text-center font-serif-display text-lg font-medium italic tracking-[0.08em] text-plum-deep">
                {active.sizeMl} ML
              </p>

              {/* Thin Vertical Connector Arrow */}
              <div className="my-3.5 flex justify-center text-plum-deep/65">
                <svg width="12" height="28" viewBox="0 0 12 28" fill="none" aria-hidden="true">
                  <path
                    d="M6 1V26M6 26L2 21.5M6 26L10 21.5"
                    stroke="currentColor"
                    strokeWidth="1.15"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <p className="text-center font-serif-display text-2xl font-semibold italic text-plum-deep sm:text-[1.75rem]">
                {formatINR(active.price)}
              </p>
            </motion.div>

            {/* PLAY FILM Interactive Button */}
            <button
              type="button"
              onClick={() => setFilmOpen(true)}
              className="group mt-6 inline-flex items-center gap-3.5 rounded-full bg-plum-deep/35 py-1.5 pl-1.5 pr-5 text-[#F7F2E5] backdrop-blur-md transition-all hover:bg-plum-deep/75"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F2E5] text-plum-deep shadow-lg transition-transform duration-300 group-hover:scale-105">
                <Play className="ml-0.5 h-4 w-4 fill-plum-deep" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">
                PLAY FILM
              </span>
            </button>
          </div>

          {/* CENTER: Transparent Cutout Floating Perfume Flacon */}
          <div className="order-1 flex flex-col items-center justify-center lg:order-2 lg:col-span-5">
            <div className="relative flex h-[340px] w-[240px] items-center justify-center sm:h-[420px] sm:w-[300px] lg:h-[470px] lg:w-[330px]">
              {/* Soft Atmospheric Plinth Glow Beneath Floating Bottle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-1/2 h-10 w-44 -translate-x-1/2 rounded-full bg-plum-deep/25 blur-xl"
              />

              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative h-full w-full"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.flaconSrc}
                    initial={{ opacity: 0, scale: 0.94, rotate: -4 }}
                    animate={{ opacity: 1, scale: 1, rotate: -2 }}
                    exit={{ opacity: 0, scale: 0.94, rotate: -4 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="relative h-full w-full drop-shadow-[0_26px_40px_rgba(33,13,29,0.28)]"
                  >
                    <Image
                      src={active.flaconSrc}
                      alt={active.fullTitle}
                      fill
                      priority
                      sizes="(max-width: 768px) 240px, 340px"
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>
          </div>

          {/* RIGHT: Frosted Narrative Card + Plum Pill CTA + 3 Mini Variant Cards */}
          <div className="order-3 flex flex-col gap-4 lg:col-span-4">
            <motion.div
              key={`desc-${active.key}`}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="glass-hero-card rounded-[24px] bg-[#F7F2E5]/52 p-5 text-charcoal sm:p-6"
            >
              <h2 className="font-serif-display text-sm font-semibold uppercase italic tracking-[0.14em] text-plum-deep sm:text-base">
                {active.fullTitle}
              </h2>
              <p className="mt-2.5 line-clamp-4 text-xs leading-relaxed text-plum-deep/85 sm:text-[13px]">
                {active.description}
              </p>
            </motion.div>

            {/* Full-Width Deep Plum Pill CTA with Elongated Sleek Arrow */}
            <Link
              href={`/product/${active.slug}`}
              className="bg-luxe-gradient group flex w-full items-center justify-between rounded-full px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F7F2E5] shadow-[0_14px_30px_-10px_rgba(33,13,29,0.45)] transition-all duration-300 hover:scale-[1.015] hover:brightness-110"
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

            {/* 3-Card Interactive Flacon Switcher */}
            <div className="mt-1 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous signature fragrance"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F7F2E5]/70 bg-[#F7F2E5]/55 text-plum-deep backdrop-blur-md transition-all hover:bg-[#F7F2E5]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="grid flex-1 grid-cols-3 gap-2.5">
                {slides.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`Showcase ${item.shortLabel}`}
                      className={`group flex flex-col items-center rounded-2xl border p-2.5 text-center backdrop-blur-md transition-all duration-300 ${
                        isActive
                          ? "border-plum-deep bg-[#F7F2E5]/95 shadow-lg ring-2 ring-champagne/90"
                          : "border-[#F7F2E5]/65 bg-[#F7F2E5]/72 opacity-90 hover:bg-[#F7F2E5]/95 hover:opacity-100"
                      }`}
                    >
                      <div className="relative h-16 w-12 sm:h-20 sm:w-14">
                        <Image
                          src={item.flaconSrc}
                          alt={item.shortLabel}
                          fill
                          sizes="64px"
                          className="object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <span className="mt-1.5 font-serif-display text-[8.5px] font-bold uppercase leading-tight tracking-[0.03em] text-plum-deep sm:text-[9px]">
                        {item.shortLabel}
                      </span>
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
                      ? "Chapter I — Maceration in Grasse & Kannauj"
                      : "Chapter II — The Bottling & Wax-Seal Ritual"}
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
                      ? "/videos/atelier-story-1.mp4"
                      : "/videos/atelier-story-2.mp4"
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
                    Film I · Grasse Botanicals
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
                    Film II · Atelier Pour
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
