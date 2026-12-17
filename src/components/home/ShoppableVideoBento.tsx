"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Play, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { ProductDTO } from "@/types/store";
import { useStore } from "@/components/providers/StoreProvider";
import { formatINR } from "@/lib/pricing";

interface ReelItem {
  id: string;
  video: string;
  poster: string;
  caption: string;
  productSlug: string;
}

const REEL_ITEMS: ReelItem[] = [
  {
    id: "r1",
    video: "/videos/reel-oud.mp4",
    poster: "/images/bottle-oud.jpg",
    caption: "Oud Impérial · 30% Extrait",
    productSlug: "oud-imperial",
  },
  {
    id: "r2",
    video: "/videos/reel-floral.mp4",
    poster: "/images/bottle-floral.jpg",
    caption: "Vélours de Rose",
    productSlug: "velours-de-rose",
  },
  {
    id: "r3",
    video: "/videos/reel-citrus.mp4",
    poster: "/images/bottle-citrus.jpg",
    caption: "Riviera Néroli",
    productSlug: "riviera-neroli",
  },
  {
    id: "r4",
    video: "/videos/reel-woody.mp4",
    poster: "/images/bottle-woody.jpg",
    caption: "Noir Santal 24 · Signature",
    productSlug: "noir-santal-24",
  },
  {
    id: "r5",
    video: "/videos/reel-fresh.mp4",
    poster: "/images/bottle-fresh.jpg",
    caption: "Cèdre Blanc",
    productSlug: "cedre-blanc",
  },
  {
    id: "r6",
    video: "/videos/reel-gift.mp4",
    poster: "/images/cat-gift.jpg",
    caption: "L'Atelier Coffret",
    productSlug: "latelier-discovery-coffret",
  },
  {
    id: "r7",
    video: "/videos/reel-oud.mp4",
    poster: "/images/bottle-oud.jpg",
    caption: "Oud Royal Noir · Pure Extrait",
    productSlug: "oud-royal-noir",
  },
  {
    id: "r8",
    video: "/videos/reel-floral.mp4",
    poster: "/images/bottle-floral.jpg",
    caption: "Jardin d'Or",
    productSlug: "jardin-dor",
  },
  {
    id: "r9",
    video: "/videos/reel-citrus.mp4",
    poster: "/images/bottle-citrus.jpg",
    caption: "Soleil d'Amalfi",
    productSlug: "soleil-damalfi",
  },
  {
    id: "r10",
    video: "/videos/reel-woody.mp4",
    poster: "/images/bottle-woody.jpg",
    caption: "Santal Crème · 12Hr Trail",
    productSlug: "santal-creme",
  },
  {
    id: "r11",
    video: "/videos/reel-fresh.mp4",
    poster: "/images/bottle-fresh.jpg",
    caption: "Eau de Minéral",
    productSlug: "eau-de-mineral",
  },
  {
    id: "r12",
    video: "/videos/reel-gift.mp4",
    poster: "/images/cat-gift.jpg",
    caption: "Imperial Oud Trunk",
    productSlug: "the-imperial-oud-trunk",
  },
];

export function ShoppableVideoBento({ products }: { products: ProductDTO[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useStore();
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);
  const [paused, setPaused] = useState(false);

  // Smooth continuous right-to-left auto-scroll for the bento video shelf
  useEffect(() => {
    let rafId = 0;
    let accum = 0;
    const step = () => {
      const el = trackRef.current;
      if (el && !paused && !activeReel) {
        accum += 0.65;
        if (accum >= 1) {
          const px = Math.floor(accum);
          accum -= px;
          el.scrollLeft += px;
          const half = el.scrollWidth / 2;
          if (half > 0 && el.scrollLeft >= half) {
            el.scrollLeft -= half;
          }
        }
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [paused, activeReel]);

  // Build alternating bento columns: [1 Tall] -> [2 Stacked] -> [1 Tall] -> [2 Stacked]
  const columns: ({ type: "tall"; item: ReelItem } | { type: "pair"; top: ReelItem; bottom: ReelItem })[] = [];
  let idx = 0;
  while (idx < REEL_ITEMS.length) {
    if (idx < REEL_ITEMS.length) {
      columns.push({ type: "tall", item: REEL_ITEMS[idx] });
      idx += 1;
    }
    if (idx + 1 < REEL_ITEMS.length) {
      columns.push({ type: "pair", top: REEL_ITEMS[idx], bottom: REEL_ITEMS[idx + 1] });
      idx += 2;
    }
  }

  const scrollByAmount = (dir: -1 | 1) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 480, behavior: "smooth" });
  };

  const matchedProduct = activeReel
    ? products.find((p) => p.slug === activeReel.productSlug) || products[0]
    : null;

  const VideoTile = ({
    item,
    tall,
  }: {
    item: ReelItem;
    tall: boolean;
  }) => (
    <button
      type="button"
      onClick={() => setActiveReel(item)}
      className={`group relative overflow-hidden rounded-[26px] bg-plum-deep text-left shadow-lg transition-transform duration-300 hover:scale-[1.02] ${
        tall
          ? "h-[240px] w-[150px] border-2 border-[#F7F2E5]/85 sm:h-[364px] sm:w-[218px]"
          : "h-[116px] w-[150px] border border-[#F7F2E5]/70 sm:h-[177px] sm:w-[218px]"
      }`}
    >
      <video
        src={item.video}
        poster={item.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-plum-deep/85 via-transparent to-transparent" />
      <div className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F2E5]/95 text-plum-deep shadow-md transition-transform group-hover:scale-110">
        <Play className="ml-0.5 h-3.5 w-3.5 fill-plum-deep" />
      </div>
      <div className="absolute inset-x-2.5 bottom-2.5">
        <span className="inline-block rounded-full border border-[#F7F2E5]/35 bg-plum-deep/70 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-champagne backdrop-blur-md">
          {item.caption}
        </span>
      </div>
    </button>
  );

  return (
    <section className="relative py-12 lg:py-16">
      <div className="luxury-container relative">
        <div className="glass-atelier mx-auto mb-8 max-w-lg rounded-3xl px-7 py-5 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-plum-royal">
            In Motion · Shop The Reel
          </p>
          <h2 className="mt-1.5 font-serif-display text-3xl uppercase italic tracking-[0.04em] text-charcoal sm:text-4xl">
            Experience Every Spritz
          </h2>
        </div>

        {/* Carousel Edge Arrows (Desktop) */}
        <button
          type="button"
          onClick={() => scrollByAmount(-1)}
          aria-label="Scroll reels left"
          className="absolute left-2 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-plum-deep shadow-lg transition-transform hover:scale-105 lg:flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => scrollByAmount(1)}
          aria-label="Scroll reels right"
          className="absolute right-2 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-plum-deep shadow-lg transition-transform hover:scale-105 lg:flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Horizontal Alternating Bento Track (Right-to-Left Auto-Scroll) */}
        <div
          ref={trackRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="flex items-start gap-3 overflow-x-auto pb-2 scrollbar-none sm:gap-3.5"
          style={{ scrollbarWidth: "none" }}
        >
          {[...columns, ...columns].map((col, idx) =>
            col.type === "tall" ? (
              <div key={idx} className="shrink-0">
                <VideoTile item={col.item} tall />
              </div>
            ) : (
              <div key={idx} className="flex shrink-0 flex-col gap-2 sm:gap-2.5">
                <VideoTile item={col.top} tall={false} />
                <VideoTile item={col.bottom} tall={false} />
              </div>
            )
          )}
        </div>
      </div>

      {/* Shop-the-Reel Interactive Modal */}
      <AnimatePresence>
        {activeReel && matchedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveReel(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-plum-deep/75 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-2xl grid-cols-1 overflow-hidden rounded-2xl bg-ivory shadow-2xl sm:grid-cols-2"
            >
              <button
                type="button"
                onClick={() => setActiveReel(null)}
                aria-label="Close reel"
                className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-plum-deep shadow-sm"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[9/14] bg-plum-deep">
                <video
                  src={activeReel.video}
                  poster={activeReel.poster}
                  autoPlay
                  loop
                  controls
                  playsInline
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-plum-mauve">
                    Featured in Reel · {matchedProduct.fragranceFamily}
                  </p>
                  <h3 className="mt-2 font-serif-display text-2xl text-charcoal">
                    {matchedProduct.name}
                  </h3>
                  <p className="mt-1 text-xs text-charcoal/70">{matchedProduct.subtitle}</p>
                  <p className="mt-4 text-xl font-bold text-charcoal">
                    {formatINR(matchedProduct.salePrice)}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-charcoal/75">
                    {matchedProduct.description}
                  </p>
                  <div className="mt-4 space-y-1 border-y border-charcoal/10 py-3 text-[11px]">
                    <p><strong>Top:</strong> {matchedProduct.topNotes}</p>
                    <p><strong>Heart:</strong> {matchedProduct.heartNotes}</p>
                    <p><strong>Base:</strong> {matchedProduct.baseNotes}</p>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  <button
                    type="button"
                    onClick={async () => {
                      const v = matchedProduct.variants?.find((x) => x.sizeMl === 50) || matchedProduct.variants?.[0];
                      await addToCart({
                        productId: matchedProduct.id,
                        variantId: v?.id,
                        sizeMl: v?.sizeMl ?? 50,
                        quantity: 1,
                        openDrawer: true,
                      });
                      setActiveReel(null);
                    }}
                    className="btn-luxury-primary w-full"
                  >
                    <ShoppingBag className="h-4 w-4" /> Add 50ml to Bag
                  </button>
                  <Link
                    href={`/product/${matchedProduct.slug}`}
                    onClick={() => setActiveReel(null)}
                    className="btn-luxury-outline w-full py-2.5 text-center"
                  >
                    Explore Full Fragrance
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
