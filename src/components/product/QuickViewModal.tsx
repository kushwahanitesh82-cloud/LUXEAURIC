"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, Star, Heart, ArrowRight, Box, ImageIcon } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { formatINR, getDiscountPercent, parseProductImages } from "@/lib/pricing";
import { PerfumeViewerCanvas } from "@/components/3d/PerfumeViewerCanvas";
import { getFragrance3DTheme } from "@/components/3d/fragrance3DThemes";

export function QuickViewModal() {
  const {
    quickViewProduct,
    closeQuickView,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const [selectedSize, setSelectedSize] = useState(50);
  const [submitting, setSubmitting] = useState(false);
  const [viewMode, setViewMode] = useState<"3d" | "photo">("photo");

  useEffect(() => {
    if (quickViewProduct) {
      const has50 = quickViewProduct.variants?.some((v) => v.sizeMl === 50);
      setSelectedSize(has50 ? 50 : quickViewProduct.variants?.[0]?.sizeMl ?? 50);
      setViewMode("photo");
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const images = parseProductImages(quickViewProduct.images);
  const theme3D = getFragrance3DTheme(quickViewProduct.fragranceFamily);
  const activeVariant = quickViewProduct.variants?.find(
    (v) => v.sizeMl === selectedSize
  );
  const price = activeVariant?.price ?? quickViewProduct.price;
  const salePrice = activeVariant?.salePrice ?? quickViewProduct.salePrice;
  const discount = getDiscountPercent(price, salePrice);
  const wishlisted = isWishlisted(quickViewProduct.id);

  const handleAdd = async () => {
    setSubmitting(true);
    const ok = await addToCart({
      productId: quickViewProduct.id,
      variantId: activeVariant?.id,
      sizeMl: selectedSize,
      quantity: 1,
      openDrawer: true,
    });
    setSubmitting(false);
    if (ok) closeQuickView();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={closeQuickView}
        className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 p-4 backdrop-blur-xs"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden bg-ivory shadow-2xl md:grid-cols-2"
        >
          <button
            type="button"
            onClick={closeQuickView}
            aria-label="Close quick view"
            className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-charcoal hover:bg-charcoal hover:text-ivory"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Left Image / Interactive 3D Flacon Switch */}
          <div className="relative aspect-[4/5] bg-beige">
            {viewMode === "3d" ? (
              <div
                className="h-full w-full"
                style={{ background: theme3D.bgGradient }}
              >
                <PerfumeViewerCanvas
                  labelTitle={quickViewProduct.name}
                  labelSubtitle={`${selectedSize}ML · ${quickViewProduct.fragranceFamily}`}
                  liquidColor={theme3D.liquidColor}
                  attenuationColor={theme3D.attenuationColor}
                  rimLightColor={theme3D.rimLightColor}
                  particleColor={theme3D.particleColor}
                  bottleScale={0.96}
                  interactiveOrbit
                />
              </div>
            ) : (
              <Image
                src={images[0]}
                alt={quickViewProduct.name}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover"
              />
            )}

            <div className="absolute bottom-3 left-3 z-10 inline-flex rounded-full border border-[#210D1D]/20 bg-[#F7F2E5]/90 p-1 shadow-md backdrop-blur-sm">
              <button
                type="button"
                onClick={() => setViewMode("photo")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  viewMode === "photo"
                    ? "bg-[#210D1D] text-[#F7F2E5]"
                    : "text-[#210D1D]"
                }`}
              >
                <ImageIcon className="h-3 w-3" /> Photo
              </button>
              <button
                type="button"
                onClick={() => setViewMode("3d")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  viewMode === "3d"
                    ? "bg-[#210D1D] text-[#F7F2E5]"
                    : "text-[#210D1D]"
                }`}
              >
                <Box className="h-3 w-3" /> 3D View
              </button>
            </div>
          </div>

          {/* Right Info */}
          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-plum-mauve">
                <span>{quickViewProduct.fragranceFamily} · {quickViewProduct.gender}</span>
                <span className="flex items-center gap-1 text-charcoal">
                  <Star className="h-3 w-3 fill-champagne text-plum-mauve" />
                  {quickViewProduct.rating.toFixed(1)} ({quickViewProduct.reviewCount})
                </span>
              </div>

              <h2 className="mt-2 font-serif-display text-2xl text-charcoal">
                {quickViewProduct.name}
              </h2>
              {quickViewProduct.subtitle && (
                <p className="mt-1 text-xs text-charcoal/65">{quickViewProduct.subtitle}</p>
              )}

              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-xl font-semibold text-charcoal">
                  {formatINR(salePrice)}
                </span>
                {price > salePrice && (
                  <>
                    <span className="text-sm text-charcoal/40 line-through">
                      {formatINR(price)}
                    </span>
                    <span className="text-xs font-medium text-plum-royal">
                      Save {discount}%
                    </span>
                  </>
                )}
              </div>

              <p className="mt-4 line-clamp-3 text-xs leading-relaxed text-charcoal/75">
                {quickViewProduct.description}
              </p>

              {/* Olfactory Pyramid Preview */}
              <div className="mt-4 space-y-1.5 border-y border-charcoal/10 py-3 text-[11px]">
                <p><strong className="uppercase tracking-[0.12em] text-charcoal/60">Top:</strong> {quickViewProduct.topNotes}</p>
                <p><strong className="uppercase tracking-[0.12em] text-charcoal/60">Heart:</strong> {quickViewProduct.heartNotes}</p>
                <p><strong className="uppercase tracking-[0.12em] text-charcoal/60">Base:</strong> {quickViewProduct.baseNotes}</p>
              </div>

              {/* Size Selector */}
              <div className="mt-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/70">
                  Select Volume
                </p>
                <div className="mt-2 grid grid-cols-4 gap-2">
                  {(quickViewProduct.variants?.length
                    ? quickViewProduct.variants
                    : [{ id: "default", sizeMl: 50, stock: quickViewProduct.stockQuantity }]
                  ).map((v) => (
                    <button
                      key={v.sizeMl}
                      type="button"
                      onClick={() => setSelectedSize(v.sizeMl)}
                      className={`border py-2 text-xs transition-colors ${
                        selectedSize === v.sizeMl
                          ? "border-charcoal bg-charcoal text-ivory"
                          : "border-charcoal/20 bg-white text-charcoal hover:border-charcoal"
                      }`}
                    >
                      {v.sizeMl}ml
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleAdd}
                  disabled={submitting}
                  className="btn-luxury-primary flex-1"
                >
                  {submitting ? "Adding..." : `Add to Bag · ${formatINR(salePrice)}`}
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(quickViewProduct.id)}
                  aria-label="Toggle wishlist"
                  className="flex w-12 items-center justify-center border border-charcoal/20 bg-white text-charcoal hover:border-charcoal"
                >
                  <Heart
                    className="h-4 w-4"
                    fill={wishlisted ? "#EDE1C9" : "none"}
                    color={wishlisted ? "#481B35" : "currentColor"}
                  />
                </button>
              </div>
              <Link
                href={`/product/${quickViewProduct.slug}`}
                onClick={closeQuickView}
                className="flex items-center justify-center gap-1.5 py-1.5 text-[11px] uppercase tracking-[0.18em] text-charcoal/70 hover:text-champagne"
              >
                View Full Fragrance Dossier <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
