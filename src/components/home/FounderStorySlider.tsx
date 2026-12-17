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
      <div className="relative overflow-hidden rounded-[32px] border border-[#F7F2E5]/60 bg-plum-deep/90 px-6 py-10 text-ivory shadow-[0_26px_60px_-20px_rgba(33,13,29,0.45)] sm:px-12 sm:py-14 lg:px-16">
        {/* Ethereal Atmospheric Sky Backdrop + Soft Plum Veil */}
        <Image
          src="/images/hero-ether-backdrop.jpg"
          alt="Luxeauric Atelier atmospheric dusk"
          fill
          sizes="100vw"
          className="pointer-events-none object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(33,13,29,0.88) 0%, rgba(72,27,53,0.72) 52%, rgba(137,84,111,0.58) 100%)",
          }}
        />
        {/* Delicate Orbital Halo Ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full border border-[#F7F2E5]/25"
        />

        {/* Oversized Watermark Typography Behind */}
        <p className="pointer-events-none relative z-10 select-none font-serif-display text-4xl font-medium uppercase tracking-[0.1em] text-[#F7F2E5]/20 sm:text-6xl lg:text-7xl">
          {slide.watermark}
        </p>

        <div className="relative z-10 mt-4 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Frosted Glass Bio Capsule */}
          <div className="lg:col-span-6">
            <div className="rounded-[26px] border border-[#F7F2E5]/30 bg-[#F7F2E5]/15 p-6 backdrop-blur-md sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-champagne">
                {slide.role}
              </p>
              <h2 className="mt-2 font-serif-display text-3xl italic uppercase tracking-[0.04em] text-[#F7F2E5] sm:text-4xl lg:text-5xl">
                {slide.name}
              </h2>
              <p className="mt-4 max-w-lg text-xs leading-relaxed tracking-[0.04em] text-[#F7F2E5]/90 sm:text-sm">
                {slide.quote}
              </p>
            </div>
          </div>

          {/* Right Inline Video / Portrait Facade */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto aspect-[16/11] w-full max-w-[460px] overflow-hidden rounded-[26px] border border-[#F7F2E5]/45 bg-plum-deep shadow-2xl">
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
                  <div className="absolute bottom-4 left-4 inline-flex items-center gap-3 rounded-full bg-plum-deep/55 py-1.5 pl-1.5 pr-5 text-[#F7F2E5] backdrop-blur-md transition-all group-hover:bg-plum-deep/85">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F2E5] text-plum-deep shadow-lg transition-transform duration-300 group-hover:scale-105">
                      <Play className="ml-0.5 h-4 w-4 fill-plum-deep" />
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em]">
                      PLAY FILM
                    </span>
                  </div>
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
