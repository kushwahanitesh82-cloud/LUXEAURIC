"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Eye, Star } from "lucide-react";
import type { ProductDTO } from "@/types/store";
import { useStore } from "@/components/providers/StoreProvider";
import { formatINR, getDiscountPercent, parseProductImages } from "@/lib/pricing";

export function ProductCard({
  product,
  index = 0,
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
  const filledStars = Math.min(5, Math.max(1, Math.round(product.rating)));
  const familyLabel =
    product.fragranceFamily.charAt(0) + product.fragranceFamily.slice(1).toLowerCase();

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
      className="group flex flex-col bg-transparent"
    >
      {/* Square Minimal Studio Image Frame */}
      <div className="relative aspect-square w-full overflow-hidden border border-[#210D1D]/10 bg-[#EFE6D4]/55">
        <Link href={`/product/${product.slug}`} className="block h-full w-full">
          <Image
            src={hovered ? secondaryImg : primaryImg}
            alt={`${product.name} — ${product.fragranceFamily} luxury perfume bottle`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        {/* Minimal Editorial Badges */}
        {(product.isNewArrival || discount > 0) && (
          <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-col gap-1">
            {product.isNewArrival && (
              <span className="bg-[#210D1D] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#EDE1C9]">
                NEW
              </span>
            )}
            {discount > 0 && (
              <span className="bg-[#EDE1C9] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#210D1D]">
                -{discount}%
              </span>
            )}
          </div>
        )}

        {/* Wishlist & Quick View Floating Actions */}
        <div className="absolute right-2.5 top-2.5 flex flex-col gap-1.5 opacity-95 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className={`flex h-8 w-8 items-center justify-center border border-[#210D1D]/15 bg-[#F7F2E5]/95 transition-colors hover:bg-[#210D1D] hover:text-[#F7F2E5] ${
              wishlisted ? "text-[#481B35]" : "text-[#210D1D]"
            }`}
          >
            <Heart
              className="h-3.5 w-3.5"
              strokeWidth={1.6}
              fill={wishlisted ? "currentColor" : "none"}
            />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              openQuickView(product);
            }}
            aria-label={`Quick view ${product.name}`}
            className="flex h-8 w-8 items-center justify-center border border-[#210D1D]/15 bg-[#F7F2E5]/95 text-[#210D1D] transition-colors hover:bg-[#210D1D] hover:text-[#F7F2E5]"
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {/* Editorial Product Typography Below Image */}
      <div className="flex flex-1 flex-col justify-between pt-3.5 text-left">
        <div>
          <Link href={`/product/${product.slug}`} className="block">
            <h3 className="truncate font-serif-display text-lg font-normal text-[#210D1D] transition-colors group-hover:text-[#481B35]">
              {product.name}
            </h3>
          </Link>

          <p className="mt-0.5 truncate text-xs text-[#210D1D]/60">
            {familyLabel} · 50ml Extrait
          </p>

          <div className="mt-2 flex items-center gap-1.5">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < filledStars
                      ? "fill-[#89546F] text-[#89546F]"
                      : "fill-transparent text-[#210D1D]/20"
                  }`}
                  strokeWidth={1.5}
                />
              ))}
            </div>
            <span className="text-[11px] text-[#210D1D]/60">
              {product.rating.toFixed(1)} ({product.reviewCount})
            </span>
          </div>

          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-sm font-semibold text-[#210D1D]">
              {formatINR(product.salePrice)}
            </span>
            {product.price > product.salePrice && (
              <span className="text-xs text-[#210D1D]/45 line-through">
                {formatINR(product.price)}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          disabled={adding || product.stockQuantity <= 0}
          className="mt-4 w-full border border-[#210D1D]/25 bg-transparent py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#210D1D] transition-all duration-300 hover:border-[#210D1D] hover:bg-[#210D1D] hover:text-[#F7F2E5] disabled:opacity-45"
        >
          {product.stockQuantity <= 0
            ? "Sold Out"
            : adding
            ? "Adding..."
            : "Add to Cart"}
        </button>
      </div>
    </motion.article>
  );
}
