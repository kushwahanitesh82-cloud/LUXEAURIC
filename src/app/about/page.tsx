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
    <div>
      <section className="relative overflow-hidden border-b border-[#F7F2E5]/70 bg-[#F7F2E5]/45 py-20 text-center backdrop-blur-md">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F7F2E5]/75"
        />
        <div className="luxury-container relative z-10 max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-plum-royal">
            Luxeauric Atelier · Est. Grasse &amp; Mumbai
          </p>
          <h1 className="mt-3 font-serif-display text-4xl uppercase italic sm:text-5xl">
            MORE THAN A FRAGRANCE. AN IDENTITY.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-charcoal/75">
            Born from a shared reverence for Parisian haute parfumerie and India&apos;s timeless botanical wealth, Luxeauric Atelier crafts small-batch Extraits de Parfum designed to linger in memory.
          </p>
        </div>
      </section>

      <section className="luxury-container py-16 lg:py-20">
        <div className="glass-atelier grid grid-cols-1 items-center gap-12 rounded-[32px] p-6 sm:p-10 lg:grid-cols-12 lg:p-14">
          <div className="relative aspect-[16/11] overflow-hidden rounded-[26px] border border-[#F7F2E5]/70 bg-beige shadow-lg lg:col-span-6">
            <Image
              src="/images/story-atelier.jpg"
              alt="Luxeauric Atelier Atelier"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-5 lg:col-span-6 lg:pl-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-plum-royal">
              The 90-Day Ritual
            </p>
            <h2 className="font-serif-display text-3xl italic">
              Patience Is Our Rarest Raw Ingredient
            </h2>
            <p className="text-sm leading-relaxed text-charcoal/75">
              Every Luxeauric Atelier composition is formulated at 20% to 35% Extrait concentration using wild-harvested Assam agarwood, Madurai jasmine sambac, Kashmiri saffron, and May-harvested Centifolia rose from Grasse.
            </p>
            <p className="text-sm leading-relaxed text-charcoal/75">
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

      <section className="bg-luxe-gradient py-20 text-ivory">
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
            <div key={item.title} className="rounded-[26px] border border-[#F7F2E5]/25 bg-[#F7F2E5]/10 p-8 backdrop-blur-md">
              <h3 className="font-serif-display text-2xl italic text-champagne">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/80">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
