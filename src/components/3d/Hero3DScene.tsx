"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Sparkles } from "@react-three/drei";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles as SparkleIcon } from "lucide-react";
import { LuxuryPerfumeBottle3D } from "./LuxuryPerfumeBottle3D";
import { AtelierStudioEnvironment } from "./PerfumeViewerCanvas";
import { useViewport3D } from "./useViewport3D";

const MARQUEE_WORDS = [
  "LUXURY",
  "OUD",
  "CALM",
  "BOTANICAL",
  "EXTRAIT",
  "MOMENT",
];

function HeroCameraAndLightRig({
  scrollProgressRef,
  mouseRef,
  reducedMotion,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}) {
  const { camera } = useThree();
  const sweepLightRef = useRef<THREE.SpotLight>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const p = scrollProgressRef.current;

    // Subtle mouse parallax + GSAP scroll-controlled cinematic camera move
    const targetX = (reducedMotion ? 0 : mouseRef.current.x * 0.42) + Math.sin(p * Math.PI * 0.7) * 0.9;
    const targetY = 0.42 + (reducedMotion ? 0 : mouseRef.current.y * 0.24) - p * 0.35;
    const targetZ = 4.65 - p * 0.75;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.06);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.06);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.06);
    camera.lookAt(0, 0.08, 0);

    // Sweeping studio gold light passing across crystal bevels
    if (sweepLightRef.current && !reducedMotion) {
      sweepLightRef.current.position.x = Math.sin(t * 0.55) * 4.5;
      sweepLightRef.current.position.z = 3.2 + Math.cos(t * 0.55) * 1.4;
    }
  });

  return (
    <spotLight
      ref={sweepLightRef}
      position={[2.5, 4, 3.8]}
      angle={0.45}
      penumbra={0.9}
      intensity={3.4}
      color="#FFE8B8"
      castShadow
    />
  );
}

export function Hero3DScene({
  heroSubheadline,
}: {
  heroSubheadline?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);
  const { isMobile, reducedMotion, webglSupported, dpr } = useViewport3D();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (typeof IntersectionObserver !== "undefined") {
      const obs = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { rootMargin: "200px 0px" }
      );
      obs.observe(el);
    }

    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current = {
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: -((e.clientY - rect.top) / rect.height - 0.5) * 2,
    };
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#210D1D] text-[#F7F2E5]"
    >
      {/* Atmospheric Burgundy & Warm Champagne Studio Backdrops */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 68% 44%, rgba(168,120,145,0.34) 0%, rgba(72,27,53,0.72) 44%, rgba(33,13,29,0.98) 82%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-[420px] w-[420px] rounded-full bg-[#EDE1C9]/15 blur-[110px]"
      />

      {/* Full-Screen Cinematic Hero Grid */}
      <div className="luxury-container relative z-10 grid min-h-[calc(100vh-88px)] grid-cols-1 items-center gap-6 pt-28 pb-14 lg:grid-cols-12 lg:py-24">
        {/* Left: Editorial Haute Parfumerie Typography */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="text-center lg:col-span-6 lg:text-left"
        >
          <p className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.34em] text-[#EDE1C9]">
            <span className="h-px w-7 bg-[#EDE1C9]/50" />
            <span>LUXEAURIC ATELIER</span>
            <span className="h-px w-7 bg-[#EDE1C9]/50" />
          </p>

          <h1 className="mt-6 font-serif-display text-4xl font-normal uppercase leading-[0.98] tracking-[-0.015em] text-[#F7F2E5] sm:text-6xl lg:text-[4.3rem]">
            <span className="block">MADE TO</span>
            <span className="block">STICK IN YOUR</span>
            <span className="block italic text-[#EDE1C9]">MEMORY.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-[#F7F2E5]/80 sm:text-base lg:mx-0">
            {heroSubheadline ||
              "Discover fragrances that define your personality and leave a lasting impression."}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
              <Link
                href="/shop"
                className="btn-luxury-gold px-8 py-4 text-xs tracking-[0.22em]"
              >
                SHOP COLLECTION
              </Link>
            </motion.div>
            <motion.div whileHover={{ x: 3 }}>
              <a
                href="#fragrance-discovery"
                className="inline-flex items-center gap-2 rounded-full border border-[#EDE1C9]/40 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F7F2E5] transition-colors hover:border-[#EDE1C9] hover:bg-[#EDE1C9]/10"
              >
                EXPLORE FRAGRANCES <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </motion.div>
          </div>

          <p className="mt-8 text-[10px] uppercase tracking-[0.28em] text-[#EDE1C9]/60">
            Grasse &amp; Kannauj · 90-Day Macerated Extraits · Interactive 3D Flacon
          </p>
        </motion.div>

        {/* Right: Primary 3D Sculpted Luxury Crystal Bottle Canvas */}
        <div className="relative h-[430px] w-full sm:h-[520px] lg:col-span-6 lg:h-[610px]">
          {/* Soft Arch Halo Behind 3D Flacon */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[64%] -translate-x-1/2 -translate-y-1/2 rounded-t-[999px] rounded-b-[40px] border border-[#EDE1C9]/20 bg-gradient-to-b from-[#EDE1C9]/12 via-[#89546F]/10 to-transparent"
          />

          {webglSupported ? (
            inView && (
              <Canvas
                shadows={!isMobile}
                dpr={dpr}
                camera={{ position: [0, 0.42, 4.65], fov: 37 }}
                gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
              >
                <Suspense fallback={null}>
                  <AtelierStudioEnvironment rimLightColor="#F2D18A" />
                  <HeroCameraAndLightRig
                    scrollProgressRef={scrollProgressRef}
                    mouseRef={mouseRef}
                    reducedMotion={reducedMotion}
                  />
                  <LuxuryPerfumeBottle3D
                    labelTitle="OUD IMPÉRIAL"
                    labelSubtitle="EXTRAIT DE PARFUM"
                    liquidColor="#8E3A17"
                    attenuationColor="#C66B2C"
                    capColor="#D8BA7C"
                    scale={isMobile ? 0.96 : 1.08}
                    autoRotateSpeed={reducedMotion ? 0 : 0.25}
                    floatIntensity={reducedMotion ? 0 : 0.12}
                    liquidSlosh={!reducedMotion}
                  />
                  {!reducedMotion && (
                    <Sparkles
                      count={isMobile ? 22 : 48}
                      scale={[5.8, 4.6, 4.6]}
                      size={2.5}
                      speed={0.3}
                      opacity={0.78}
                      color="#EDE1C9"
                    />
                  )}
                  <ContactShadows
                    position={[0, -1.45, 0]}
                    opacity={0.55}
                    scale={5.4}
                    blur={2.5}
                    far={3}
                    color="#0C030A"
                  />
                </Suspense>
              </Canvas>
            )
          ) : (
            <div className="relative mx-auto h-full w-[320px] overflow-hidden rounded-t-[999px] rounded-b-3xl border border-[#EDE1C9]/25">
              <Image
                src="/images/hero-stepped-oud.jpg"
                alt="LUXEAURIC Oud Impérial crystal bottle"
                fill
                priority
                sizes="320px"
                className="object-cover"
              />
            </div>
          )}

          <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-[#EDE1C9]/25 bg-[#210D1D]/70 px-4 py-1.5 text-[9px] uppercase tracking-[0.24em] text-[#EDE1C9] backdrop-blur-md">
            Move cursor for 3D parallax · Scroll to discover
          </div>
        </div>
      </div>

      {/* Continuous Botanical Word Marquee */}
      <div className="relative z-10 border-t border-[#EDE1C9]/15 bg-[#190816]/85 py-3.5">
        <div className="animate-luxe-marquee flex items-center whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.28em] text-[#EDE1C9]/85">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS].map(
            (word, idx) => (
              <span key={idx} className="inline-flex items-center">
                <SparkleIcon className="mx-6 h-3.5 w-3.5 text-[#C6A66B]" />
                <span>{word}</span>
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
