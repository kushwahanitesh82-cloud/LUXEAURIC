"use client";

import React, { useRef, useState } from "react";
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
  disableScrollReveal = false,
}: {
  product: ProductDTO;
  index?: number;
  variant?: "default" | "arch";
  disableScrollReveal?: boolean;
}) {
  const { addToCart, toggleWishlist, isWishlisted, openQuickView } = useStore();
  const [hovered, setHovered] = useState(false);
  const [adding, setAdding] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, shineX: 50, shineY: 50 });
  const cardRef = useRef<HTMLElement>(null);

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

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 11,
      shineX: px * 100,
      shineY: py * 100,
    });
  };

  return (
    <motion.article
      ref={cardRef}
      initial={disableScrollReveal ? false : { opacity: 0, y: 20, scale: 0.98 }}
      animate={disableScrollReveal ? { opacity: 1, y: 0, scale: 1 } : undefined}
      whileInView={disableScrollReveal ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, delay: disableScrollReveal ? 0 : Math.min(index * 0.04, 0.2), ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setHovered(false);
        setTilt({ rx: 0, ry: 0, shineX: 50, shineY: 50 });
      }}
      style={{
        transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${hovered ? -6 : 0}px)`,
        transformStyle: "preserve-3d",
      }}
      className="group relative flex flex-col overflow-hidden rounded-t-[999px] rounded-b-[28px] border border-[#210D1D]/15 bg-[#F7F2E5] shadow-[0_14px_34px_-16px_rgba(33,13,29,0.16)] transition-[transform,border-color,box-shadow] duration-200 ease-out hover:border-[#481B35]/45 hover:shadow-[0_26px_50px_-14px_rgba(33,13,29,0.28)]"
    >
      {/* Glass Specular Light Reflection Overlay Following Cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: hovered ? 0.55 : 0,
          background: `radial-gradient(circle at ${tilt.shineX}% ${tilt.shineY}%, rgba(255,248,235,0.48) 0%, rgba(237,225,201,0.1) 38%, transparent 72%)`,
        }}
      />
      {/* Tall Arched Image Frame */}
      <div className="relative aspect-[4/4.7] w-full overflow-hidden rounded-t-[999px] bg-[#EFE6D4]/55">
        <Link href={`/product/${product.slug}`} className="block h-full w-full">
          <Image
            src={hovered ? secondaryImg : primaryImg}
            alt={`${product.name} — ${product.fragranceFamily} luxury perfume bottle`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        {/* Bottom-Left Pill Badge */}
        <div className="pointer-events-none absolute bottom-3 left-3 flex flex-col gap-1.5">
          {product.isNewArrival ? (
            <span className="rounded-full bg-[#210D1D] px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#EDE1C9] shadow-sm">
              NEW
            </span>
          ) : (
            product.isBestSeller && (
              <span className="rounded-full bg-[#EDE1C9] px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#210D1D] shadow-sm">
                BEST SELLER
              </span>
            )
          )}
        </div>

        {/* Bottom-Right Circular Wishlist & Quick View Actions */}
        <div className="absolute bottom-3 right-3 flex flex-row gap-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.86 }}
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className={`flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F2E5]/95 shadow-sm transition-colors ${
              wishlisted ? "text-[#481B35]" : "text-[#210D1D]"
            }`}
          >
            <motion.span
              animate={wishlisted ? { scale: [1, 1.35, 1] } : { scale: 1 }}
              transition={{ duration: 0.3 }}
              className="inline-flex"
            >
              <Heart
                className="h-3.5 w-3.5"
                strokeWidth={1.7}
                fill={wishlisted ? "#481B35" : "none"}
              />
            </motion.span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.86 }}
            onClick={(e) => {
              e.preventDefault();
              openQuickView(product);
            }}
            aria-label={`Quick view ${product.name}`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F2E5]/95 text-[#210D1D] shadow-sm transition-colors hover:text-[#481B35]"
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={1.7} />
          </motion.button>
        </div>
      </div>

      {/* Arched Card Metadata */}
      <div className="flex flex-1 flex-col justify-between p-4 text-center sm:p-5">
        <div className="flex flex-col items-center">
          <Link href={`/product/${product.slug}`} className="inline-block max-w-full">
            <h3 className="bg-luxe-gradient truncate rounded-full px-5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F7F2E5] transition-transform duration-300 group-hover:scale-[1.03]">
              {product.name}
            </h3>
          </Link>

          <p className="mt-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#481B35]">
            {product.gender === "GIFT_SET" ? "COFFRET SET" : `EXTRAIT · ${product.gender}`} · 50ML
          </p>

          <p className="mt-1 line-clamp-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#89546F]">
            {noteTags || product.fragranceFamily}
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            <span className="font-serif-display text-base font-semibold italic text-[#210D1D]">
              {formatINR(product.salePrice)}
            </span>
            {product.price > product.salePrice && (
              <span className="text-xs text-[#210D1D]/45 line-through">
                {formatINR(product.price)}
              </span>
            )}
            {discount > 0 && (
              <span className="rounded-full bg-[#210D1D] px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#EDE1C9]">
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
                    ? "fill-[#481B35] text-[#481B35]"
                    : "fill-transparent text-[#210D1D]/25"
                }`}
                strokeWidth={1.6}
              />
            ))}
            <span className="ml-1 text-[11px] font-medium text-[#210D1D]/70">
              ({product.reviewCount})
            </span>
          </div>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleAdd}
          disabled={adding || product.stockQuantity <= 0}
          className="bg-luxe-gradient relative mt-4 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F7F2E5] shadow-sm transition-[filter] duration-300 hover:brightness-110 disabled:opacity-45"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          {product.stockQuantity <= 0
            ? "Sold Out"
            : adding
            ? "Adding..."
            : "Add to Bag"}
        </motion.button>
      </div>
    </motion.article>
  );
}
