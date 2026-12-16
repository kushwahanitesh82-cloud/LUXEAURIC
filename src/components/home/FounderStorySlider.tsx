"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

const STORY_SLIDES = [
  {
    id: "perfumer",
    watermark: "MASTER PERFUMER",
    name: "CLAIRE MOREAU",
    role: "NOSE & FORMULATION DIRECTOR · GRASSE",
    quote:
      "EVERY LUXEAURIC EXTRAIT RESTS FOR NINETY DAYS IN DARK AMPHORAE SO RARE ASSAM OUD, SAFFRON, AND GRASSE ROSE BECOME A SECOND SKIN.",
    poster: "/images/story-atelier.jpg",
    video: "/videos/atelier-story-1.mp4",
  },
  {
    id: "founder",
    watermark: "ATELIER FOUNDER",
    name: "NITESH KUSHWAHA",
    role: "CREATIVE DIRECTOR · LUXEAURIC ATELIER",
    quote:
      "WE FOUNDED LUXEAURIC ATELIER TO UNITE PARISIAN HAUTE PARFUMERIE WITH INDIA'S NOBLE BOTANICAL HERITAGE — BOLD, ENDURING, UNFORGETTABLE.",
    poster: "/images/cat-her.jpg",
    video: "/videos/atelier-story-2.mp4",
  },
];

export function FounderStorySlider() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const slide = STORY_SLIDES[slideIdx];

  const switchSlide = (idx: number) => {
    setSlideIdx(idx);
    setPlaying(false);
  };

  return (
    <section className="luxury-container py-12 lg:py-16">
      <div className="bg-luxe-gradient relative overflow-hidden rounded-3xl px-6 py-10 text-ivory shadow-xl sm:px-12 sm:py-14 lg:px-16">
        {/* Oversized Watermark Typography Behind */}
        <p className="pointer-events-none select-none font-serif-display text-4xl font-bold uppercase tracking-[0.12em] text-champagne/15 sm:text-6xl lg:text-7xl">
          {slide.watermark}
        </p>

        <div className="relative z-10 mt-2 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Bio Copy */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-champagne">
              {slide.role}
            </p>
            <h2 className="mt-2 font-serif-display text-3xl uppercase tracking-[0.04em] text-ivory sm:text-4xl lg:text-5xl">
              {slide.name}
            </h2>
            <p className="mt-5 max-w-lg text-xs font-medium uppercase leading-relaxed tracking-[0.14em] text-ivory/85 sm:text-sm">
              {slide.quote}
            </p>
          </div>

          {/* Right Inline Video / Portrait Facade */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto aspect-[16/11] w-full max-w-[460px] overflow-hidden rounded-2xl border border-champagne/40 bg-plum-deep shadow-2xl">
              {playing ? (
                <video
                  key={slide.video}
                  src={slide.video}
                  poster={slide.poster}
                  autoPlay
                  loop
                  controls
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label={`Play ${slide.name} atelier film`}
                  className="group relative block h-full w-full"
                >
                  <Image
                    src={slide.poster}
                    alt={`${slide.name} — ${slide.role}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 460px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-plum-deep/30 transition-colors group-hover:bg-plum-deep/20" />
                  <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-plum-deep shadow-xl transition-transform duration-300 group-hover:scale-110">
                    <Play className="ml-1 h-6 w-6 fill-plum-deep" />
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2 Horizontal Pill Pagination Indicators */}
      <div className="mt-5 flex items-center justify-center gap-2.5">
        {STORY_SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => switchSlide(idx)}
            aria-label={`View ${s.name}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              slideIdx === idx
                ? "w-10 bg-plum-deep"
                : "w-3 bg-plum-mauve/40 hover:bg-plum-mauve"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
