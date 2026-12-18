import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Luxeauric Atelier | Our Heritage & Craftsmanship",
  description:
    "Discover the philosophy behind Luxeauric Atelier — 90-day slow maceration, Grasse extraction, and heirloom Indian botanicals.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#F7F2E5] text-[#210D1D]">
      <section className="bg-[#210D1D] py-20 text-center text-[#F7F2E5]">
        <div className="luxury-container max-w-3xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#EDE1C9]/80">
            LUXEAURIC ATELIER · EST. GRASSE &amp; MUMBAI
          </p>
          <h1 className="mt-3 font-serif-display text-4xl font-normal italic sm:text-5xl">
            More than a fragrance. An identity.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#F7F2E5]/80">
            Born from a shared reverence for Parisian haute parfumerie and India&apos;s timeless botanical wealth, Luxeauric Atelier crafts small-batch Extraits de Parfum designed to linger in memory.
          </p>
        </div>
      </section>

      <section className="luxury-container py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 rounded-3xl border border-[#210D1D]/15 bg-[#EFE6D4]/25 p-6 sm:p-10 lg:grid-cols-12 lg:p-14">
          <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border border-[#210D1D]/15 bg-[#EFE6D4] lg:col-span-6">
            <Image
              src="/images/story-atelier.jpg"
              alt="Luxeauric Atelier"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-5 lg:col-span-6 lg:pl-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#89546F]">
              THE 90-DAY RITUAL
            </p>
            <h2 className="font-serif-display text-3xl italic">
              Patience Is Our Rarest Raw Ingredient
            </h2>
            <p className="text-sm leading-relaxed text-[#210D1D]/75">
              Every Luxeauric Atelier composition is formulated at 20% to 35% Extrait concentration using wild-harvested Assam agarwood, Madurai jasmine sambac, Kashmiri saffron, and May-harvested Centifolia rose from Grasse.
            </p>
            <p className="text-sm leading-relaxed text-[#210D1D]/75">
              Rather than rushing to bottle, our oils rest in dark glass amphorae for ninety days so sharp edges soften into a seamless, velvety veil on skin. Zero synthetic dyes, zero parabens, 100% IFRA compliant.
            </p>
            <div className="pt-3">
              <Link href="/shop" className="btn-luxury-primary">
                Explore the Archive
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#210D1D] py-20 text-[#F7F2E5]">
        <div className="luxury-container grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            {
              title: "Ethical Botanicals",
              desc: "Direct partnerships with heritage growers in Kannauj, Mysore, Calabria, and Grasse.",
            },
            {
              title: "Extrait Longevity",
              desc: "Engineered for warm and humid climates, delivering 10 to 16 hours of refined projection.",
            },
            {
              title: "Architectural Flacons",
              desc: "Heavy French glass bottles crowned with weighted brushed-brass caps and recyclable linen coffrets.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-3xl border border-[#EDE1C9]/20 p-8">
              <h3 className="font-serif-display text-2xl italic text-[#EDE1C9]">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F7F2E5]/80">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
