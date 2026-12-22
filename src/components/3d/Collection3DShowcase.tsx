"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import type { ProductDTO } from "@/types/store";
import { PerfumeViewerCanvas } from "./PerfumeViewerCanvas";
import { ProductCard } from "@/components/product/ProductCard";

export interface CollectionCardItem {
  id: string;
  name: string;
  slug: string;
  subtitle?: string | null;
  description?: string | null;
  bannerImage: string;
}

const COLLECTION_ATMOSPHERES: Record<
  string,
  {
    liquidColor: string;
    attenuationColor: string;
    rimLightColor: string;
    particleColor: string;
    backdrop: string;
    familyFilter: string;
    tag: string;
  }
> = {
  "oud-collection": {
    liquidColor: "#7E2E14",
    attenuationColor: "#B35B27",
    rimLightColor: "#F2D18A",
    particleColor: "#E8C680",
    backdrop: "linear-gradient(135deg, #210D1D 0%, #481B35 58%, #2C1219 100%)",
    familyFilter: "OUD",
    tag: "WILD ASSAM AGARWOOD · ROYAL RESERVE",
  },
  "signature-collection": {
    liquidColor: "#9A6230",
    attenuationColor: "#C89054",
    rimLightColor: "#FFF0CE",
    particleColor: "#EDE1C9",
    backdrop: "linear-gradient(135deg, #2B171D 0%, #523228 55%, #210D1D 100%)",
    familyFilter: "WOODY",
    tag: "SANTAL MYSORE · TIMELESS EXTRAITS",
  },
  "floral-collection": {
    liquidColor: "#B75C77",
    attenuationColor: "#DF8FA8",
    rimLightColor: "#FFDCE6",
    particleColor: "#F6D5DF",
    backdrop: "linear-gradient(135deg, #351427 0%, #6B324D 58%, #210D1D 100%)",
    familyFilter: "FLORAL",
    tag: "CENTIFOLIA ROSE · MADURAI JASMINE",
  },
};

export function Collection3DShowcase({
  collections,
  allProducts,
}: {
  collections: CollectionCardItem[];
  allProducts: ProductDTO[];
}) {
  // Prioritize Oud, Signature, Floral collections cleanly while preserving DB objects
  const showcaseCollections = useMemo(() => {
    const preferredOrder = ["oud-collection", "signature-collection", "floral-collection"];
    const ordered = preferredOrder
      .map((slug) => collections.find((c) => c.slug === slug))
      .filter((c): c is CollectionCardItem => !!c);

    if (ordered.length >= 3) return ordered;
    return collections.slice(0, 3);
  }, [collections]);

  const [selectedSlug, setSelectedSlug] = useState(
    showcaseCollections[0]?.slug || "oud-collection"
  );

  const activeCollection =
    showcaseCollections.find((c) => c.slug === selectedSlug) || showcaseCollections[0];

  const atmosphere =
    COLLECTION_ATMOSPHERES[activeCollection?.slug || ""] ||
    COLLECTION_ATMOSPHERES["oud-collection"];

  // Matching collection products shown below when selected
  const matchingProducts = useMemo(() => {
    const targetFamily = atmosphere.familyFilter;
    const filtered = allProducts.filter(
      (p) => p.fragranceFamily.toUpperCase() === targetFamily
    );
    return (filtered.length >= 3 ? filtered : allProducts).slice(0, 3);
  }, [allProducts, atmosphere.familyFilter]);

  if (!activeCollection) return null;

  return (
    <section className="border-y border-[#210D1D]/10 bg-[#EFE6D4]/30 py-20 lg:py-24">
      <div className="luxury-container">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <p className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#89546F]">
            <span className="h-px w-6 bg-[#210D1D]/20" />
            <span>Our 3D Collections</span>
            <span className="h-px w-6 bg-[#210D1D]/20" />
          </p>
          <h2 className="mt-4 font-serif-display text-3xl font-normal leading-tight text-[#210D1D] sm:text-5xl">
            Discover timeless
            <br />
            <em className="italic text-[#481B35]">fragrance selections</em>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#210D1D]/70">
            Select a signature house below to transform the 3D atelier atmosphere and preview its crafted extraits.
          </p>
        </motion.div>

        {/* Interactive 3 Collection Selector Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {showcaseCollections.map((col, idx) => {
            const isSelected = col.slug === activeCollection.slug;
            return (
              <motion.button
                key={col.id}
                type="button"
                onClick={() => setSelectedSlug(col.slug)}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.985 }}
                className={`group relative flex items-center gap-4 overflow-hidden rounded-3xl border p-3.5 text-left transition-all ${
                  isSelected
                    ? "border-[#210D1D] bg-[#210D1D] text-[#F7F2E5] shadow-xl"
                    : "border-[#210D1D]/15 bg-white text-[#210D1D] hover:border-[#481B35]/50 hover:shadow-md"
                }`}
              >
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[#EFE6D4]">
                  <Image
                    src={col.bannerImage}
                    alt={col.name}
                    fill
                    sizes="90px"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <span
                    className={`text-[9px] font-semibold uppercase tracking-[0.22em] ${
                      isSelected ? "text-[#EDE1C9]/80" : "text-[#89546F]"
                    }`}
                  >
                    House 0{idx + 1}
                  </span>
                  <h3 className="mt-0.5 truncate font-serif-display text-lg">
                    {col.name}
                  </h3>
                  <p
                    className={`mt-0.5 line-clamp-1 text-xs ${
                      isSelected ? "text-[#F7F2E5]/75" : "text-[#210D1D]/65"
                    }`}
                  >
                    {col.subtitle || "Explore small-batch extraits"}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Active 3D Collection Stage */}
        <motion.div
          layout
          className="relative mt-8 overflow-hidden rounded-[32px] border border-[#210D1D]/20 shadow-2xl"
          style={{ background: atmosphere.backdrop }}
        >
          <div className="grid grid-cols-1 items-center gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:p-14">
            {/* Left Collection Narrative */}
            <div className="text-[#F7F2E5] lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCollection.slug}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35 }}
                >
                  <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#EDE1C9]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{atmosphere.tag}</span>
                  </p>
                  <h3 className="mt-4 font-serif-display text-3xl font-normal italic text-[#F7F2E5] sm:text-5xl">
                    {activeCollection.name}
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#F7F2E5]/80 sm:text-base">
                    {activeCollection.description ||
                      activeCollection.subtitle ||
                      "Slow-macerated botanical creations engineered for remarkable longevity and radiant projection."}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/collections/${activeCollection.slug}`}
                      className="btn-luxury-gold px-8"
                    >
                      Explore Collection <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href={`/shop?family=${atmosphere.familyFilter}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#EDE1C9] underline underline-offset-4 hover:text-white"
                    >
                      Filter Full Vault
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Interactive 3D Collection Bottle */}
            <div className="relative h-[340px] w-full sm:h-[400px] lg:col-span-6">
              <PerfumeViewerCanvas
                labelTitle={activeCollection.name.replace(" Collection", "")}
                labelSubtitle="ATELIER COLLECTION"
                liquidColor={atmosphere.liquidColor}
                attenuationColor={atmosphere.attenuationColor}
                rimLightColor={atmosphere.rimLightColor}
                particleColor={atmosphere.particleColor}
                bottleScale={1.04}
                interactiveOrbit
                showParticles
              />
              <span className="pointer-events-none absolute bottom-2 right-2 rounded-full bg-[#210D1D]/70 px-3 py-1 text-[9px] uppercase tracking-[0.18em] text-[#EDE1C9]">
                Drag to rotate 3D flacon
              </span>
            </div>
          </div>
        </motion.div>

        {/* Smoothly Transitioned Matching Collection Products Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`products-${activeCollection.slug}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {matchingProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} variant="arch" />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
