"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { AtelierStudioEnvironment } from "./PerfumeViewerCanvas";
import { useViewport3D } from "./useViewport3D";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1250;
    const start = performance.now();
    let raf = 0;

    const frame = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <p ref={ref} className="font-serif-display text-4xl italic text-[#210D1D] sm:text-5xl">
      {val}
      {suffix}
    </p>
  );
}

function BotanicalSculptureGroup({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  const petalGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.42);
    shape.bezierCurveTo(0.28, -0.2, 0.34, 0.25, 0, 0.48);
    shape.bezierCurveTo(-0.34, 0.25, -0.28, -0.2, 0, -0.42);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.02,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });
    geo.computeVertexNormals();
    return geo;
  }, []);

  const petals = useMemo(
    () => [
      { pos: [-1.2, 0.75, -0.3] as [number, number, number], rot: [0.4, 0.5, 0.3] as [number, number, number], color: "#E8BDC9", scale: 0.72 },
      { pos: [1.3, 0.45, 0.2] as [number, number, number], rot: [-0.3, -0.4, 0.7] as [number, number, number], color: "#F2D1C2", scale: 0.8 },
      { pos: [-0.9, -0.85, 0.4] as [number, number, number], rot: [0.6, 0.2, -0.5] as [number, number, number], color: "#D4B375", scale: 0.6 },
      { pos: [1.05, -0.75, -0.4] as [number, number, number], rot: [0.2, 0.7, 0.4] as [number, number, number], color: "#E5B4C2", scale: 0.66 },
      { pos: [0.15, 1.25, -0.5] as [number, number, number], rot: [-0.5, 0.2, 0.1] as [number, number, number], color: "#EDE1C9", scale: 0.56 },
    ],
    []
  );

  useFrame((_, delta) => {
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y += delta * 0.16;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Sculpted Gold Botanical Ring */}
      <mesh rotation={[Math.PI / 5, 0.3, 0]}>
        <torusGeometry args={[1.05, 0.025, 16, 64]} />
        <meshStandardMaterial color="#C6A66B" metalness={0.94} roughness={0.16} />
      </mesh>
      <mesh rotation={[-Math.PI / 4, -0.4, 0.2]}>
        <torusGeometry args={[1.32, 0.015, 12, 64]} />
        <meshStandardMaterial color="#89546F" metalness={0.65} roughness={0.28} />
      </mesh>

      {/* Luminous Resin Drop Core */}
      <Float speed={reducedMotion ? 0 : 1.6} rotationIntensity={0.4} floatIntensity={0.4}>
        <mesh>
          <octahedronGeometry args={[0.42, 2]} />
          <meshPhysicalMaterial
            color="#C98A54"
            transmission={0.86}
            thickness={1.2}
            ior={1.5}
            roughness={0.08}
            clearcoat={1}
          />
        </mesh>
      </Float>

      {/* Floating 3D Botanical Flower Petals */}
      {petals.map((p, i) => (
        <Float
          key={i}
          speed={reducedMotion ? 0 : 1.2 + i * 0.18}
          rotationIntensity={0.5}
          floatIntensity={0.55}
        >
          <mesh
            geometry={petalGeo}
            position={p.pos}
            rotation={p.rot}
            scale={p.scale}
          >
            <meshPhysicalMaterial
              color={p.color}
              roughness={0.28}
              metalness={0.12}
              clearcoat={0.6}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

const STORY_IMAGES = [
  {
    src: "/images/story-atelier.jpg",
    caption: "90-Day Dark Amphora Maceration",
  },
  {
    src: "/images/editorial-blossom-silk.jpg",
    caption: "May-Harvested Grasse Centifolia Rose",
  },
  {
    src: "/images/bottle-oud.jpg",
    caption: "Wild Assam Agarwood & Brushed Brass",
  },
];

export function Story3DScene({ storyBody }: { storyBody?: string }) {
  const containerRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [storyImgIdx, setStoryImgIdx] = useState(0);
  const { isMobile, reducedMotion, webglSupported, dpr } = useViewport3D();

  useEffect(() => {
    const t = setInterval(() => {
      setStoryImgIdx((i) => (i + 1) % STORY_IMAGES.length);
    }, 4500);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "220px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-[#F7F2E5] py-20 text-[#210D1D] lg:py-28"
    >
      <div className="luxury-container relative z-10">
        {/* Centered Header + Preserved Editorial Brand Story */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#89546F]">
            <span className="h-px w-6 bg-[#210D1D]/20" />
            <span>About Us</span>
            <span className="h-px w-6 bg-[#210D1D]/20" />
          </p>

          <h2 className="mx-auto mt-4 max-w-2xl font-serif-display text-3xl font-normal leading-tight text-[#210D1D] sm:text-5xl">
            MORE THAN A PERFUME.
            <br />
            <em className="italic text-[#481B35]">IT IS A PERSONAL SIGNATURE.</em>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#210D1D]/75">
            {storyBody ||
              "Luxeauric Atelier creates fragrances that become part of your story. Macerated ninety days in dark amphorae using noble botanicals from Grasse and Kannauj, every flacon balances modern artistry with timeless craftsmanship."}
          </p>
        </motion.div>

        {/* Split Interactive 3D Botanical Sculpture + Transitioning Atelier Photography */}
        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: 3D Floating Petals & Botanical Sculpture */}
          <div className="relative h-[320px] overflow-hidden rounded-3xl border border-[#210D1D]/15 bg-[#210D1D] shadow-xl sm:h-[380px] lg:col-span-5">
            {webglSupported ? (
              inView && (
                <Canvas
                  dpr={dpr}
                  camera={{ position: [0, 0.2, 4.1], fov: 40 }}
                  gl={{ antialias: true, alpha: true }}
                >
                  <Suspense fallback={null}>
                    <AtelierStudioEnvironment rimLightColor="#F5D7E0" />
                    <BotanicalSculptureGroup reducedMotion={reducedMotion} />
                    {!reducedMotion && (
                      <Sparkles
                        count={isMobile ? 16 : 30}
                        scale={[4, 3.2, 3]}
                        size={2}
                        speed={0.35}
                        color="#EDE1C9"
                      />
                    )}
                  </Suspense>
                </Canvas>
              )
            ) : (
              <Image
                src="/images/editorial-blossom-silk.jpg"
                alt="Luxeauric Botanicals"
                fill
                sizes="420px"
                className="object-cover"
              />
            )}
            <div className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-[#F7F2E5]/90 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#210D1D]">
              Grasse &amp; Kannauj Botanicals · 3D Orbit
            </div>
          </div>

          {/* Center: Animated Counters */}
          <div className="grid grid-cols-2 gap-8 text-center lg:col-span-3 lg:grid-cols-1 lg:gap-7">
            <div>
              <AnimatedCounter target={50} suffix="+" />
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#89546F]">
                Unique Scents
              </p>
            </div>
            <div>
              <AnimatedCounter target={98} suffix="%" />
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#89546F]">
                Satisfaction Rate
              </p>
            </div>
            <div>
              <AnimatedCounter target={25} suffix="k+" />
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#89546F]">
                Happy Collectors
              </p>
            </div>
            <div>
              <AnimatedCounter target={12} />
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#89546F]">
                Luxury Collections
              </p>
            </div>
          </div>

          {/* Right: Cinematic Transitioning Atelier Story Frame */}
          <div className="lg:col-span-4">
            <div className="relative h-[320px] overflow-hidden rounded-3xl border border-[#210D1D]/15 bg-[#EFE6D4] shadow-xl sm:h-[380px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={STORY_IMAGES[storyImgIdx].src}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={STORY_IMAGES[storyImgIdx].src}
                    alt={STORY_IMAGES[storyImgIdx].caption}
                    fill
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#210D1D]/90 via-[#210D1D]/45 to-transparent p-5 text-[#F7F2E5]">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#EDE1C9]">
                  Atelier Craft
                </p>
                <p className="mt-1 font-serif-display text-lg italic">
                  {STORY_IMAGES[storyImgIdx].caption}
                </p>
              </div>
            </div>

            <div className="mt-5 text-center lg:text-left">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#481B35] underline underline-offset-4 hover:text-[#210D1D]"
              >
                Read Our Story <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
