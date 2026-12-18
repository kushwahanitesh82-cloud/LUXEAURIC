"use client";

import React from "react";
import Image from "next/image";

export function LuxeauricLogo({
  variant = "dark",
  size = "md",
  layout = "horizontal",
}: {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  layout?: "horizontal" | "stacked";
}) {
  const isLightText = variant === "light";

  if (layout === "stacked") {
    return (
      <div className="inline-flex flex-col items-center text-center">
        <div
          className={`relative overflow-hidden rounded-full border ${
            isLightText ? "border-[#EDE1C9]/60" : "border-[#210D1D]/20"
          } ${
            size === "sm" ? "h-8 w-8" : size === "lg" ? "h-12 w-12" : "h-9 w-9"
          } shrink-0 bg-[#210D1D]`}
        >
          <Image
            src="/images/luxeauric-logo.png"
            alt="Luxeauric Atelier Monogram"
            fill
            sizes="48px"
            className="object-cover object-[50%_14%] scale-[2.05]"
          />
        </div>
        <span
          className={`mt-1.5 font-serif-display tracking-[0.26em] ${
            size === "sm"
              ? "text-sm sm:text-base"
              : size === "lg"
              ? "text-lg sm:text-xl"
              : "text-base sm:text-lg"
          } ${isLightText ? "text-[#F7F2E5]" : "text-[#210D1D]"}`}
        >
          LUXEAURIC
        </span>
        <span
          className={`mt-0.5 text-[8px] uppercase tracking-[0.38em] ${
            isLightText ? "text-[#EDE1C9]/80" : "text-[#89546F]"
          }`}
        >
          ATELIER
        </span>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-3">
      <div
        className={`relative overflow-hidden rounded-full border ${
          isLightText ? "border-[#EDE1C9]/60" : "border-[#210D1D]/20"
        } ${
          size === "sm" ? "h-9 w-9" : size === "lg" ? "h-12 w-12" : "h-10 w-10"
        } shrink-0 bg-[#210D1D]`}
      >
        <Image
          src="/images/luxeauric-logo.png"
          alt="Luxeauric Atelier Monogram"
          fill
          sizes="48px"
          className="object-cover object-[50%_14%] scale-[2.05]"
        />
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-serif-display tracking-[0.24em] ${
            size === "sm"
              ? "text-base sm:text-lg"
              : size === "lg"
              ? "text-xl sm:text-2xl"
              : "text-lg sm:text-xl"
          } ${isLightText ? "text-[#F7F2E5]" : "text-[#210D1D]"}`}
        >
          LUXEAURIC
        </span>
        <div className="mt-1 flex items-center gap-1.5">
          <span
            className={`h-px w-3 ${
              isLightText ? "bg-[#EDE1C9]/70" : "bg-[#89546F]/60"
            }`}
          />
          <span
            className={`text-[9px] uppercase tracking-[0.36em] ${
              isLightText ? "text-[#EDE1C9]" : "text-[#481B35]"
            }`}
          >
            ATELIER
          </span>
          <span
            className={`h-px w-3 ${
              isLightText ? "bg-[#EDE1C9]/70" : "bg-[#89546F]/60"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
