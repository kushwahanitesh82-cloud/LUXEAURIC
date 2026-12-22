"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Star,
  CheckCircle2,
  Mail,
} from "lucide-react";
import type { ProductDTO } from "@/types/store";
import { ProductCard } from "@/components/product/ProductCard";
import { AutoScrollProductTrack } from "@/components/product/AutoScrollProductTrack";
import { Hero3DScene } from "@/components/3d/Hero3DScene";
import { Story3DScene } from "@/components/3d/Story3DScene";
import { Collection3DShowcase, type CollectionCardItem } from "@/components/3d/Collection3DShowcase";
import { ScrollStory3DSection } from "@/components/3d/ScrollStory3DSection";
import { ScentFinder3D } from "@/components/3d/ScentFinder3D";
import { PerfumeViewerCanvas } from "@/components/3d/PerfumeViewerCanvas";
import { formatINR } from "@/lib/pricing";

interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  image: string;
}

interface ReviewItem {
  id: string;
  customerName: string;
  rating: number;
  title: string;
  comment: string;
  product: { name: string; slug: string };
}

interface HomeClientProps {
  categories: CategoryItem[];
  collections: CollectionCardItem[];
  bestSellers: ProductDTO[];
  newArrivals: ProductDTO[];
  allProductsForDiscovery: ProductDTO[];
  reviews: ReviewItem[];
  heroHeadline: string;
  heroSubheadline: string;
  storyHeadline: string;
  storyBody: string;
}

export function HomeClient({
  collections,
  bestSellers,
  newArrivals,
  allProductsForDiscovery,
  reviews,
  heroSubheadline,
  storyBody,
}: HomeClientProps) {
  const [reviewIdx, setReviewIdx] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<{
    type: "idle" | "loading" | "success" | "error";
    message?: string;
  }>({ type: "idle" });

  const safeReviews =
    reviews.length >= 2
      ? reviews
      : [
          {
            id: "r1",
            customerName: "Ananya Kapoor",
            rating: 5,
            title: "Unforgettable",
            comment:
              "Oud Impérial lingers gracefully on silk and skin well into the next morning. Truly rare craftsmanship.",
            product: { name: "Oud Impérial", slug: "oud-imperial" },
          },
          {
            id: "r2",
            customerName: "Rohan Malhotra",
            rating: 5,
            title: "Pure Luxury",
            comment:
              "From the crystal flacon weight to the slow drydown of saffron and sandalwood, every detail feels bespoke.",
            product: { name: "Noir Santal 24", slug: "noir-santal-24" },
          },
        ];

  const leftReview = safeReviews[reviewIdx % safeReviews.length];
  const rightReview = safeReviews[(reviewIdx + 1) % safeReviews.length];

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterStatus({ type: "loading" });
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail, source: "Homepage" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNewsletterStatus({
          type: "error",
          message: data.error || "Unable to subscribe.",
        });
      } else {
        setNewsletterStatus({ type: "success", message: data.message });
        setNewsletterEmail("");
      }
    } catch {
      setNewsletterStatus({
        type: "error",
        message: "Connection error. Please try again.",
      });
    }
  };

  return (
    <div className="relative overflow-x-clip bg-[#F7F2E5] text-[#210D1D]">
      {/* 1. CINEMATIC 3D HERO SECTION */}
      <Hero3DScene heroSubheadline={heroSubheadline} />

      {/* 2. CINEMATIC BRAND STORY + 3D BOTANICAL ELEMENTS */}
      <Story3DScene storyBody={storyBody} />

      {/* 3. INTERACTIVE 3D COLLECTION SHOWCASE (Oud, Signature, Floral) */}
      <Collection3DShowcase
        collections={collections}
        allProducts={allProductsForDiscovery}
      />

      {/* 4. BESTSELLING FRAGRANCES CAROUSEL + INTERACTIVE 3D BOTTLE SPOTLIGHT */}
      <section className="luxury-container py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <p className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#89546F]">
            <span className="h-px w-6 bg-[#210D1D]/20" />
            <span>Signature Best Sellers</span>
            <span className="h-px w-6 bg-[#210D1D]/20" />
          </p>
          <h2 className="mt-4 font-serif-display text-3xl font-normal leading-tight text-[#210D1D] sm:text-5xl">
            Bestselling fragrances,
            <br />
            <em className="italic text-[#481B35]">pure refinement</em>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#210D1D]/70">
            Loved by our collectors for their depth, projection, and 90-day aged character — move cursor across any card for 3D tilt or inspect the bespoke bottle live.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Continuous Right-to-Left Auto-Scrolling 3D Tilt Best Sellers */}
          <div className="lg:col-span-7">
            <AutoScrollProductTrack
              products={bestSellers}
              variant="arch"
              speed={0.75}
              cardWidthClass="w-[260px] sm:w-[278px]"
            />
            <div className="mt-7 flex items-center justify-between gap-4">
              <Link href="/shop?bestSeller=true" className="btn-luxury-primary">
                Shop Best Sellers <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#89546F]">
                Hover card for 3D light · Click to inspect
              </span>
            </div>
          </div>

          {/* Right Live Interactive 3D Collector Spotlight Bottle */}
          <div className="lg:col-span-5">
            <div className="relative aspect-square overflow-hidden rounded-[32px] border border-[#210D1D]/15 bg-[#210D1D] shadow-2xl">
              <PerfumeViewerCanvas
                labelTitle="OUD ROYAL NOIR"
                labelSubtitle="BEST SELLER · 50ML"
                liquidColor="#873316"
                attenuationColor="#BE612A"
                rimLightColor="#F2D18A"
                particleColor="#EDE1C9"
                bottleScale={1.06}
                interactiveOrbit
                showParticles
              />
              <div className="pointer-events-none absolute left-4 top-4 rounded-full border border-[#EDE1C9]/25 bg-[#210D1D]/80 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#EDE1C9]">
                360° Interactive Reserve
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. GSAP + SCROLLTRIGGER 3D SCROLL STORYTELLING */}
      <ScrollStory3DSection />

      {/* 6. INTERACTIVE 3D SCENT FINDER (7 Families + Matching Products) */}
      <ScentFinder3D products={allProductsForDiscovery} />

      {/* 7. NEW ARRIVALS EDITORIAL LAYOUT */}
      <section className="luxury-container py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#89546F]">
              Fresh from the Atelier
            </p>
            <h2 className="mt-1 font-serif-display text-3xl font-normal uppercase tracking-[0.06em] text-[#210D1D] sm:text-4xl">
              New Arrivals
            </h2>
          </div>
          <Link
            href="/shop?sort=newest"
            className="text-xs font-semibold uppercase tracking-[0.18em] text-[#481B35] underline underline-offset-4 hover:text-[#210D1D]"
          >
            Explore New Launches →
          </Link>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {newArrivals.slice(0, 4).map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} variant="arch" />
          ))}
        </div>
      </section>

      {/* 8. TESTIMONIAL EXPERIENCE */}
      <section className="border-y border-[#210D1D]/10 bg-[#EFE6D4]/30 py-20 lg:py-24">
        <div className="luxury-container">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="text-center"
          >
            <p className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#89546F]">
              <span className="h-px w-6 bg-[#210D1D]/20" />
              <span>Testimonials</span>
              <span className="h-px w-6 bg-[#210D1D]/20" />
            </p>
            <h2 className="mt-4 font-serif-display text-3xl font-normal leading-tight text-[#210D1D] sm:text-5xl">
              Honest words,
              <br />
              <em className="italic text-[#481B35]">meaningful impressions</em>
            </h2>
          </motion.div>

          <div className="mt-14 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Testimonial Card */}
            <div className="lg:col-span-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`left-${leftReview.id}-${reviewIdx}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.35 }}
                  whileHover={{ y: -4 }}
                  className="rounded-3xl border border-[#210D1D]/15 bg-white p-7 shadow-sm transition-shadow hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif-display text-4xl leading-none text-[#210D1D]">
                      &ldquo;
                    </span>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: leftReview.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-[#89546F] text-[#89546F]" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#210D1D]/75">
                    {leftReview.comment}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-[#210D1D]/10 pt-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-luxe-gradient flex h-9 w-9 items-center justify-center rounded-full font-serif-display text-xs text-[#F7F2E5]">
                        {leftReview.customerName.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#210D1D]">
                          {leftReview.customerName}
                        </p>
                        <p className="text-[10px] uppercase tracking-[0.14em] text-[#89546F]">
                          Verified Collector
                        </p>
                      </div>
                    </div>
                    <Link
                      href={`/product/${leftReview.product.slug}`}
                      className="text-[11px] font-medium text-[#481B35] underline underline-offset-4"
                    >
                      {leftReview.product.name}
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Center Prev/Next Collector Ring + Interactive 3D Flacon */}
            <div className="flex flex-col items-center lg:col-span-4">
              <div className="relative h-[320px] w-[260px] overflow-hidden rounded-t-[999px] rounded-b-[32px] border border-[#210D1D]/20 bg-[#210D1D] shadow-2xl">
                <PerfumeViewerCanvas
                  labelTitle={leftReview.product.name}
                  labelSubtitle="COLLECTOR CHOICE"
                  liquidColor="#963D20"
                  attenuationColor="#C96D36"
                  bottleScale={0.94}
                  interactiveOrbit={false}
                  showParticles
                />
              </div>

              <div className="mt-6 flex items-center gap-3">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() =>
                    setReviewIdx((i) => (i - 1 + safeReviews.length) % safeReviews.length)
                  }
                  aria-label="Previous testimonial"
                  className="bg-luxe-gradient flex h-10 w-10 items-center justify-center rounded-full text-[#F7F2E5] shadow-md"
                >
                  <ChevronLeft className="h-4 w-4" />
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setReviewIdx((i) => (i + 1) % safeReviews.length)}
                  aria-label="Next testimonial"
                  className="bg-luxe-gradient flex h-10 w-10 items-center justify-center rounded-full text-[#F7F2E5] shadow-md"
                >
                  <ChevronRight className="h-4 w-4" />
                </motion.button>
              </div>
            </div>

            {/* Right Testimonial Card */}
            <div className="lg:col-span-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`right-${rightReview.id}-${reviewIdx}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.35 }}
                  whileHover={{ y: -4 }}
                  className="rounded-3xl border border-[#210D1D]/15 bg-white p-7 shadow-sm transition-shadow hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif-display text-4xl leading-none text-[#210D1D]">
                      &ldquo;
                    </span>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: rightReview.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-[#89546F] text-[#89546F]" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#210D1D]/75">
                    {rightReview.comment}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-[#210D1D]/10 pt-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-luxe-gradient flex h-9 w-9 items-center justify-center rounded-full font-serif-display text-xs text-[#F7F2E5]">
                        {rightReview.customerName.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#210D1D]">
                          {rightReview.customerName}
                        </p>
                        <p className="text-[10px] uppercase tracking-[0.14em] text-[#89546F]">
                          Verified Collector
                        </p>
                      </div>
                    </div>
                    <Link
                      href={`/product/${rightReview.product.slug}`}
                      className="text-[11px] font-medium text-[#481B35] underline underline-offset-4"
                    >
                      {rightReview.product.name}
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 9. LUXURY NEWSLETTER SECTION ("STAY CONNECTED TO ELEGANCE IN EVERY DROP.") */}
      <section className="relative overflow-hidden bg-[#F7F2E5] pt-16 pb-12 lg:pt-24">
        <div className="luxury-container relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <p className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#89546F]">
              <span className="h-px w-6 bg-[#210D1D]/20" />
              <span>Atelier Circle</span>
              <span className="h-px w-6 bg-[#210D1D]/20" />
            </p>
            <h2 className="mt-4 font-serif-display text-3xl font-normal leading-tight text-[#210D1D] sm:text-5xl">
              STAY CONNECTED TO
              <br />
              <em className="italic text-[#481B35]">ELEGANCE IN EVERY DROP.</em>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#210D1D]/70">
              Join the Luxeauric Atelier Circle for private reserve releases, scent stories, early access offers, and complimentary discovery notes.
            </p>

            <form
              onSubmit={handleNewsletter}
              className="mt-7 flex max-w-lg flex-col gap-3 sm:flex-row sm:items-center"
            >
              <div className="flex flex-1 items-center gap-2.5 rounded-full border border-[#210D1D]/15 bg-white px-5 py-3 shadow-xs transition-all focus-within:border-[#481B35] focus-within:shadow-md">
                <Mail className="h-4 w-4 text-[#89546F]" strokeWidth={1.6} />
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-transparent text-sm text-[#210D1D] placeholder:text-[#210D1D]/45 focus:outline-none"
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                disabled={newsletterStatus.type === "loading"}
                className="btn-luxury-primary shrink-0 px-8"
              >
                {newsletterStatus.type === "loading" ? "Subscribing..." : "Subscribe"}
              </motion.button>
            </form>

            <AnimatePresence>
              {newsletterStatus.type === "success" && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-[#210D1D]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#481B35]" />
                  {newsletterStatus.message}
                </motion.p>
              )}
              {newsletterStatus.type === "error" && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-3 text-xs text-red-700"
                >
                  {newsletterStatus.message}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right Interactive 3D Newsletter Flacon Stage */}
          <motion.div
            initial={{ opacity: 0, x: 24, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65 }}
            className="relative flex items-center justify-center lg:col-span-6"
          >
            <div className="relative h-[340px] w-full max-w-[540px] overflow-hidden rounded-[36px] border border-[#EDE1C9] bg-[#210D1D] shadow-2xl sm:h-[380px]">
              <PerfumeViewerCanvas
                labelTitle="ATELIER CIRCLE"
                labelSubtitle="PRIVATE RESERVE"
                liquidColor="#965632"
                attenuationColor="#CE8853"
                rimLightColor="#FFE9BF"
                particleColor="#EDE1C9"
                bottleScale={1.02}
                interactiveOrbit
                showParticles
              />
              <div className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-[#210D1D]/85 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#EDE1C9] backdrop-blur-md">
                Complimentary Welcome · {formatINR(3150)} Starting Reserve
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
