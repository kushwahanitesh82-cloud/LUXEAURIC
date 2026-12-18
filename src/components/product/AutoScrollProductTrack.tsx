"use client";

import React, { useEffect, useRef, useState } from "react";
import type { ProductDTO } from "@/types/store";
import { ProductCard } from "@/components/product/ProductCard";

export function AutoScrollProductTrack({
  products,
  variant = "default",
  speed = 0.72,
  cardWidthClass = "w-[272px] sm:w-[295px] lg:w-[308px]",
}: {
  products: ProductDTO[];
  variant?: "default" | "arch";
  speed?: number;
  cardWidthClass?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  // Continuous seamless right-to-left horizontal auto-scroll
  useEffect(() => {
    if (products.length === 0) return;
    let rafId = 0;
    let accum = 0;

    const tick = () => {
      const el = trackRef.current;
      if (el && !paused) {
        accum += speed;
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
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused, products.length, speed]);

  if (products.length === 0) return null;

  const looped = [...products, ...products];

  return (
    <div
      ref={trackRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      className="flex items-stretch gap-5 overflow-x-auto py-2 scrollbar-none"
      style={{ scrollbarWidth: "none" }}
    >
      {looped.map((product, idx) => (
        <div key={`${product.id}-${idx}`} className={`shrink-0 ${cardWidthClass}`}>
          <ProductCard
            product={product}
            index={idx % products.length}
            variant={variant}
            disableScrollReveal
          />
        </div>
      ))}
    </div>
  );
}
