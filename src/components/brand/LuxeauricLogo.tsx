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
    <div className="inline-flex items-center gap-2 sm:gap-3">
      {/* Uploaded Brand Emblem Thumbnail */}
      <div
        className={`relative overflow-hidden rounded-full border ${
          isLightText ? "border-champagne/60" : "border-plum-royal/25"
        } ${
          size === "sm"
            ? "h-8 w-8"
            : size === "lg"
            ? "h-12 w-12"
            : "h-8 w-8 sm:h-10 sm:w-10"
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
          className={`font-serif-display tracking-[0.16em] sm:tracking-[0.24em] ${
            size === "sm"
              ? "text-sm sm:text-lg"
              : size === "lg"
              ? "text-xl sm:text-2xl"
              : "text-sm sm:text-xl"
          } ${isLightText ? "text-ivory" : "text-plum-deep"}`}
        >
          LUXEAURIC
        </span>
        <div className="mt-1 flex items-center gap-1.5">
          <span
            className={`hidden h-px w-2.5 sm:inline-block ${
              isLightText ? "bg-champagne/70" : "bg-plum-mauve/60"
            }`}
          />
          <span
            className={`text-[8px] sm:text-[9px] uppercase tracking-[0.28em] sm:tracking-[0.36em] ${
              isLightText ? "text-champagne" : "text-plum-royal"
            }`}
          >
            ATELIER
          </span>
          <span
            className={`hidden h-px w-2.5 sm:inline-block ${
              isLightText ? "bg-champagne/70" : "bg-plum-mauve/60"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
