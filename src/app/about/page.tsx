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
    <div className="bg-ivory">
      <section className="border-b border-charcoal/10 bg-beige/40 py-20 text-center">
        <div className="luxury-container max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.28em] text-champagne">
            Luxeauric Atelier · Est. Grasse &amp; Mumbai
          </p>
          <h1 className="mt-3 font-serif-display text-4xl sm:text-5xl">
            MORE THAN A FRAGRANCE. AN IDENTITY.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-charcoal/75">
            Born from a shared reverence for Parisian haute parfumerie and India&apos;s timeless botanical wealth, Luxeauric Atelier crafts small-batch Extraits de Parfum designed to linger in memory.
          </p>
        </div>
      </section>

      <section className="luxury-container grid grid-cols-1 items-center gap-12 py-20 lg:grid-cols-12">
        <div className="relative aspect-[16/11] overflow-hidden bg-beige lg:col-span-6">
          <Image
            src="/images/story-atelier.jpg"
            alt="Luxeauric Atelier Atelier"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="space-y-5 lg:col-span-6 lg:pl-6">
          <p className="text-[11px] uppercase tracking-[0.24em] text-champagne">
            The 90-Day Ritual
          </p>
          <h2 className="font-serif-display text-3xl">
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
      </section>

      <section className="bg-charcoal py-20 text-ivory">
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
            <div key={item.title} className="border border-ivory/15 p-8">
              <h3 className="font-serif-display text-2xl text-champagne">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/75">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
