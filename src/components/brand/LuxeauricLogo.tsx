"use client";

import React from "react";
import Image from "next/image";

export function LuxeauricLogo({
  variant = "dark",
  size = "md",
}: {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
}) {
  const isLightText = variant === "light";

  return (
    <div className="inline-flex items-center gap-3">
      {/* Uploaded Brand Emblem Thumbnail */}
      <div
        className={`relative overflow-hidden rounded-full border ${
          isLightText ? "border-champagne/60" : "border-plum-royal/25"
        } ${
          size === "sm"
            ? "h-9 w-9"
            : size === "lg"
            ? "h-12 w-12"
            : "h-10 w-10"
        } shrink-0 bg-plum-deep shadow-xs`}
      >
        <Image
          src="/images/luxeauric-logo.png"
          alt="Luxeauric Atelier Monogram"
          fill
          sizes="48px"
          className="object-cover object-[50%_14%] scale-[2.05]"
        />
      </div>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif-display tracking-[0.24em] ${
            size === "sm"
              ? "text-base sm:text-lg"
              : size === "lg"
              ? "text-xl sm:text-2xl"
              : "text-lg sm:text-xl"
          } ${isLightText ? "text-ivory" : "text-plum-deep"}`}
        >
          LUXEAURIC
        </span>
        <div className="mt-1 flex items-center gap-1.5">
          <span
            className={`h-px w-3 ${
              isLightText ? "bg-champagne/70" : "bg-plum-mauve/60"
            }`}
          />
          <span
            className={`text-[9px] uppercase tracking-[0.36em] ${
              isLightText ? "text-champagne" : "text-plum-royal"
            }`}
          >
            ATELIER
          </span>
          <span
            className={`h-px w-3 ${
              isLightText ? "bg-champagne/70" : "bg-plum-mauve/60"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
