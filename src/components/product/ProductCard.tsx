"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Eye, ShoppingBag } from "lucide-react";
import type { ProductDTO } from "@/types/store";
import { useStore } from "@/components/providers/StoreProvider";
import { formatINR, getDiscountPercent, parseProductImages } from "@/lib/pricing";

export function ProductCard({
  product,
  index = 0,
  variant = "default",
}: {
  product: ProductDTO;
  index?: number;
  variant?: "default" | "arch";
}) {
  const { addToCart, toggleWishlist, isWishlisted, openQuickView } = useStore();
  const [hovered, setHovered] = useState(false);
  const [adding, setAdding] = useState(false);

  const images = parseProductImages(product.images);
  const primaryImg = images[0];
  const secondaryImg = images[1] || images[0];
  const discount = getDiscountPercent(product.price, product.salePrice);
  const wishlisted = isWishlisted(product.id);
  const filledHearts = Math.min(5, Math.max(1, Math.round(product.rating)));
  const noteTags = product.topNotes
    .split(",")
    .map((n) => n.trim().toUpperCase())
    .slice(0, 3)
    .join(" | ");

  const isArch = variant === "arch";

  const handleAdd = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    const defaultVariant =
      product.variants?.find((v) => v.sizeMl === 50) || product.variants?.[0];
    await addToCart({
      productId: product.id,
      variantId: defaultVariant?.id,
      sizeMl: defaultVariant?.sizeMl ?? 50,
      quantity: 1,
    });
    setAdding(false);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.15) }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group flex flex-col overflow-hidden border border-[#F7F2E5]/85 bg-[#F7F2E5]/70 backdrop-blur-md shadow-[0_18px_42px_-16px_rgba(33,13,29,0.16)] transition-all duration-300 hover:border-plum-royal/35 hover:bg-[#F7F2E5]/85 hover:shadow-[0_22px_50px_-14px_rgba(33,13,29,0.24)] ${
        isArch ? "rounded-t-[999px] rounded-b-[28px]" : "rounded-[28px]"
      }`}
    >
      {/* Image Frame */}
      <div
        className={`relative w-full overflow-hidden bg-beige/45 ${
          isArch ? "aspect-[4/4.8] rounded-t-[999px]" : "aspect-[4/4.5]"
        }`}
      >
        <Link href={`/product/${product.slug}`} className="block h-full w-full">
          <Image
            src={hovered ? secondaryImg : primaryImg}
            alt={`${product.name} — ${product.fragranceFamily} luxury perfume bottle`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        {/* Badges (bottom-left on arch so top arch curve stays completely clean) */}
        <div
          className={`pointer-events-none absolute flex flex-col gap-1.5 ${
            isArch ? "bottom-3 left-3" : "left-3 top-3"
          }`}
        >
          {product.isNewArrival && (
            <span className="rounded-full bg-plum-deep px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-champagne shadow-sm">
              NEW
            </span>
          )}
          {!product.isNewArrival && product.isBestSeller && (
            <span className="rounded-full bg-champagne px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-plum-deep shadow-sm">
              BEST SELLER
            </span>
          )}
        </div>

        {/* Wishlist & Quick View Floating Actions */}
        <div
          className={`absolute flex gap-2 ${
            isArch ? "bottom-3 right-3 flex-row" : "right-3 top-3 flex-col"
          }`}
        >
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className={`flex h-8 w-8 items-center justify-center rounded-full bg-white/95 shadow-sm backdrop-blur-sm transition-all hover:scale-105 ${
              wishlisted ? "text-plum-royal" : "text-charcoal"
            }`}
          >
            <Heart
              className="h-3.5 w-3.5"
              strokeWidth={1.7}
              fill={wishlisted ? "#EDE1C9" : "none"}
            />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              openQuickView(product);
            }}
            aria-label={`Quick view ${product.name}`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-charcoal shadow-sm backdrop-blur-sm transition-all hover:scale-105 hover:text-plum-royal"
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={1.7} />
          </button>
        </div>
      </div>

      {/* Product Metadata */}
      <div className="flex flex-1 flex-col justify-between p-4 text-center sm:p-5">
        <div className="flex flex-col items-center">
          <Link href={`/product/${product.slug}`} className="inline-block max-w-full">
            <h3 className="bg-luxe-gradient truncate rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-transform duration-300 group-hover:scale-[1.03]">
              {product.name}
            </h3>
          </Link>

          <p className="mt-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-plum-royal">
            {product.gender === "GIFT_SET" ? "COFFRET SET" : `EXTRAIT · ${product.gender}`} · 50ML
          </p>

          <p className="mt-1 line-clamp-1 text-[10px] font-medium uppercase tracking-[0.12em] text-plum-mauve">
            {noteTags || product.fragranceFamily}
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            <span className="font-serif-display text-base font-semibold italic text-charcoal">
              {formatINR(product.salePrice)}
            </span>
            {product.price > product.salePrice && (
              <span className="text-xs text-charcoal/45 line-through">
                {formatINR(product.price)}
              </span>
            )}
            {discount > 0 && (
              <span className="rounded-full bg-plum-deep px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-champagne">
                {discount}% OFF
              </span>
            )}
          </div>

          <div className="mt-2.5 flex items-center justify-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Heart
                key={i}
                className={`h-3.5 w-3.5 ${
                  i < filledHearts
                    ? "fill-plum-royal text-plum-royal"
                    : "fill-transparent text-charcoal/25"
                }`}
                strokeWidth={1.6}
              />
            ))}
            <span className="ml-1 text-[11px] font-medium text-charcoal/70">
              ({product.reviewCount})
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          disabled={adding || product.stockQuantity <= 0}
          className="bg-luxe-gradient mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F7F2E5] shadow-sm transition-all duration-300 hover:scale-[1.015] hover:brightness-110 disabled:opacity-45"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          {product.stockQuantity <= 0
            ? "Sold Out"
            : adding
            ? "Adding..."
            : "Add to Bag"}
        </button>
      </div>
    </motion.article>
  );
}
