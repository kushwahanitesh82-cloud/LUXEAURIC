"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Eye, ShoppingBag, Star } from "lucide-react";
import type { ProductDTO } from "@/types/store";
import { useStore } from "@/components/providers/StoreProvider";
import { formatINR, getDiscountPercent, parseProductImages } from "@/lib/pricing";

export function ProductCard({
  product,
  index = 0,
}: {
  product: ProductDTO;
  index?: number;
}) {
  const { addToCart, toggleWishlist, isWishlisted, openQuickView } = useStore();
  const [hovered, setHovered] = useState(false);
  const [adding, setAdding] = useState(false);

  const images = parseProductImages(product.images);
  const primaryImg = images[0];
  const secondaryImg = images[1] || images[0];
  const discount = getDiscountPercent(product.price, product.salePrice);
  const wishlisted = isWishlisted(product.id);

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
      className="group flex flex-col bg-white transition-shadow duration-300 hover:shadow-[0_12px_36px_-14px_rgba(36,35,33,0.12)]"
    >
      {/* Image Frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-beige/40">
        <Link href={`/product/${product.slug}`} className="block h-full w-full">
          <Image
            src={hovered ? secondaryImg : primaryImg}
            alt={`${product.name} — ${product.fragranceFamily} luxury perfume bottle`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {product.isNewArrival && (
            <span className="bg-charcoal px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.2em] text-ivory">
              New
            </span>
          )}
          {!product.isNewArrival && product.isBestSeller && (
            <span className="bg-champagne px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.2em] text-charcoal">
              Best Seller
            </span>
          )}
          {discount > 0 && (
            <span className="bg-white/90 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.16em] text-charcoal">
              -{discount}%
            </span>
          )}
        </div>

        {/* Wishlist & Quick View Floating Actions */}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/95 backdrop-blur-xs transition-all hover:scale-105 ${
              wishlisted ? "text-plum-royal" : "text-charcoal"
            }`}
          >
            <Heart
              className="h-4 w-4"
              strokeWidth={1.6}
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
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-charcoal backdrop-blur-xs transition-all hover:scale-105 hover:text-champagne"
          >
            <Eye className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Slide-up Add to Bag on Desktop Hover */}
        <div className="hidden lg:block">
          <button
            type="button"
            onClick={handleAdd}
            disabled={adding || product.stockQuantity <= 0}
            className="absolute inset-x-3 bottom-3 translate-y-2 bg-charcoal/95 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory opacity-0 backdrop-blur-xs transition-all duration-300 hover:bg-champagne hover:text-charcoal group-hover:translate-y-0 group-hover:opacity-100 disabled:opacity-50"
          >
            {product.stockQuantity <= 0
              ? "Sold Out"
              : adding
              ? "Adding..."
              : "Add to Bag — 50ml"}
          </button>
        </div>
      </div>

      {/* Product Metadata */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.18em] text-plum-mauve">
            <span>{product.fragranceFamily}</span>
            <span className="flex items-center gap-1 text-charcoal/75">
              <Star className="h-3 w-3 fill-champagne text-plum-mauve" />
              {product.rating.toFixed(1)} ({product.reviewCount})
            </span>
          </div>

          <Link href={`/product/${product.slug}`} className="mt-1.5 block">
            <h3 className="font-serif-display text-base text-charcoal transition-colors group-hover:text-champagne sm:text-lg">
              {product.name}
            </h3>
          </Link>

          {product.subtitle && (
            <p className="mt-0.5 line-clamp-1 text-xs text-charcoal/60">
              {product.subtitle}
            </p>
          )}
        </div>

        <div className="mt-3.5 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-semibold text-charcoal">
              {formatINR(product.salePrice)}
            </span>
            {product.price > product.salePrice && (
              <span className="text-xs text-charcoal/40 line-through">
                {formatINR(product.price)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            disabled={adding || product.stockQuantity <= 0}
            aria-label={`Add ${product.name} to bag`}
            className="inline-flex items-center gap-1.5 border border-charcoal/20 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-ivory lg:hidden"
          >
            <ShoppingBag className="h-3 w-3" />
            {adding ? "..." : "Add"}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
