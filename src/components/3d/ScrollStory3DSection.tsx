"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Float, Sparkles } from "@react-three/drei";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { LuxuryPerfumeBottle3D } from "./LuxuryPerfumeBottle3D";
import { AtelierStudioEnvironment } from "./PerfumeViewerCanvas";
import { useViewport3D } from "./useViewport3D";

const STORY_ACTS = [
  {
    act: "Chapter I · First Mist",
    title: "Luminous Top Notes",
    notes: "Calabrian Bergamot · Kashmiri Saffron · Pink Pepper",
    description:
      "At initial contact, sunlit Calabrian bergamot and crimson Kashmiri saffron awaken above the beveled crystal shoulder.",
    bg: "#2B1520",
    liquid: "#A66A24",
    particle: "#FCE29A",
  },
  {
    act: "Chapter II · 90-Day Heart",
    title: "Macerated Floral Soul",
    notes: "Grasse Centifolia Rose · Madurai Jasmine · Orris Butter",
    description:
      "Ninety days in dark glass amphorae marry wild Indian jasmine with velvety May rose, softening into luminous warmth.",
    bg: "#3D182F",
    liquid: "#9E4662",
    particle: "#F5D7E0",
  },
  {
    act: "Chapter III · Noble Base",
    title: "Aged Agarwood & Resin",
    notes: "Assam Oud · Mysore Sandalwood · Madagascar Vanilla",
    description:
      "Rich smoky agarwood, creamy Mysore sandalwood, and dark benzoin resin anchor an unmistakable sixteen-hour sillage.",
    bg: "#210D1D",
    liquid: "#782C13",
    particle: "#E8C680",
  },
];

function ScrollStoryRig({
  progressRef,
  activeAct,
  reducedMotion,
}: {
  progressRef: React.MutableRefObject<number>;
  activeAct: number;
  reducedMotion: boolean;
}) {
  const { camera } = useThree();
  const ingredientsRef = useRef<THREE.Group>(null);
  const actMeta = STORY_ACTS[activeAct] || STORY_ACTS[0];

  useFrame((state) => {
    const p = progressRef.current;
    const t = state.clock.elapsedTime;

    // GSAP scroll-controlled 3D camera zoom & natural orbit
    const angle = p * Math.PI * 1.45;
    const radius = THREE.MathUtils.lerp(4.9, 3.85, Math.sin(p * Math.PI));
    const camY = THREE.MathUtils.lerp(0.9, -0.15, p);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, Math.sin(angle) * radius * 0.55, 0.08);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, Math.cos(angle * 0.45) * radius, 0.08);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, camY, 0.08);
    camera.lookAt(0, 0.05, 0);

    if (ingredientsRef.current && !reducedMotion) {
      ingredientsRef.current.rotation.y = p * Math.PI * 2 + t * 0.14;
      ingredientsRef.current.position.y = Math.sin(t * 0.9) * 0.08;
    }
  });

  return (
    <>
      <AtelierStudioEnvironment rimLightColor={actMeta.particle} />
      <LuxuryPerfumeBottle3D
        labelTitle="OUD IMPÉRIAL"
        labelSubtitle="3-ACT PYRAMID"
        liquidColor={actMeta.liquid}
        attenuationColor={actMeta.particle}
        scale={1.05}
        autoRotateSpeed={0}
        externalRotationY={progressRef.current * Math.PI * 1.8}
        floatIntensity={reducedMotion ? 0 : 0.09}
        liquidSlosh={!reducedMotion}
      />

      {/* Orbiting Sculptural Fragrance Ingredients Revealed on Scroll */}
      <group ref={ingredientsRef}>
        <Float speed={1.5} floatIntensity={0.35}>
          <mesh position={[-1.65, 0.65, 0.3]} rotation={[0.4, 0.4, 0.2]}>
            <octahedronGeometry args={[0.18, 0]} />
            <meshStandardMaterial color="#E6CE9D" metalness={0.85} roughness={0.2} />
          </mesh>
        </Float>
        <Float speed={1.8} floatIntensity={0.4}>
          <mesh position={[1.7, -0.35, 0.45]}>
            <sphereGeometry args={[0.15, 24, 24]} />
            <meshPhysicalMaterial
              color={actMeta.liquid}
              transmission={0.6}
              roughness={0.12}
              thickness={0.6}
            />
          </mesh>
        </Float>
        <Float speed={1.3} floatIntensity={0.3}>
          <mesh position={[1.25, 0.95, -0.4]} rotation={[Math.PI / 3, 0.2, 0.4]}>
            <torusGeometry args={[0.24, 0.035, 16, 36]} />
            <meshStandardMaterial color="#C6A66B" metalness={0.92} roughness={0.15} />
          </mesh>
        </Float>
        <Float speed={1.6} floatIntensity={0.35}>
          <mesh position={[-1.35, -0.85, -0.25]} rotation={[0.2, 0.8, 0.5]}>
            <dodecahedronGeometry args={[0.16, 0]} />
            <meshStandardMaterial color="#89546F" metalness={0.5} roughness={0.25} />
          </mesh>
        </Float>
      </group>

      {!reducedMotion && (
        <Sparkles
          count={32}
          scale={[5, 4, 4]}
          size={2.2}
          speed={0.3}
          color={actMeta.particle}
        />
      )}

      <ContactShadows
        position={[0, -1.45, 0]}
        opacity={0.5}
        scale={5}
        blur={2.4}
        far={3}
        color="#0D030A"
      />
    </>
  );
}

export function ScrollStory3DSection() {
  const wrapperRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const [activeAct, setActiveAct] = useState(0);
  const [inView, setInView] = useState(false);
  const { isMobile, reducedMotion, webglSupported, dpr } = useViewport3D();

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    if (typeof IntersectionObserver !== "undefined") {
      const obs = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { rootMargin: "250px 0px" }
      );
      obs.observe(el);
    }

    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top center",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        progressRef.current = self.progress;
        const idx = self.progress < 0.34 ? 0 : self.progress < 0.68 ? 1 : 2;
        setActiveAct((prev) => (prev === idx ? prev : idx));
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  const currentAct = STORY_ACTS[activeAct];

  return (
    <section
      ref={wrapperRef}
      className="relative text-[#F7F2E5] transition-colors duration-700"
      style={{ backgroundColor: currentAct.bg }}
    >
      <div className="luxury-container py-16 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Sticky 3D Camera Choreography Viewport */}
          <div className="lg:sticky lg:top-28 lg:col-span-6 lg:h-[540px]">
            <div className="relative h-[380px] w-full overflow-hidden rounded-[32px] border border-[#EDE1C9]/20 bg-[#170713]/75 shadow-2xl sm:h-[460px] lg:h-full">
              {webglSupported ? (
                inView && (
                  <Canvas
                    shadows={!isMobile}
                    dpr={dpr}
                    camera={{ position: [0, 0.7, 4.9], fov: 38 }}
                    gl={{ antialias: true, alpha: true }}
                  >
                    <Suspense fallback={null}>
                      <ScrollStoryRig
                        progressRef={progressRef}
                        activeAct={activeAct}
                        reducedMotion={reducedMotion}
                      />
                    </Suspense>
                  </Canvas>
                )
              ) : (
                <div className="flex h-full items-center justify-center p-8 text-center">
                  <p className="font-serif-display text-2xl italic text-[#EDE1C9]">
                    {currentAct.title}
                  </p>
                </div>
              )}

              <div className="pointer-events-none absolute left-5 top-5 rounded-full border border-[#EDE1C9]/30 bg-[#210D1D]/80 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#EDE1C9]">
                {currentAct.act}
              </div>
              <div className="pointer-events-none absolute bottom-4 right-5 text-[10px] uppercase tracking-[0.2em] text-[#EDE1C9]/65">
                Scroll to evolve notes
              </div>
            </div>
          </div>

          {/* Right Scroll-Triggered Olfactory Chapters */}
          <div className="space-y-8 lg:col-span-6 lg:py-8">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#EDE1C9]">
                3D Olfactory Journey
              </p>
              <h2 className="mt-3 font-serif-display text-3xl font-normal leading-tight text-[#F7F2E5] sm:text-5xl">
                Every bottle unfolds
                <br />
                <em className="italic text-[#EDE1C9]">in three timeless acts</em>
              </h2>
            </div>

            {STORY_ACTS.map((item, idx) => {
              const isCurrent = idx === activeAct;
              return (
                <motion.div
                  key={item.act}
                  onClick={() => setActiveAct(idx)}
                  initial={{ opacity: 0.65, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5 }}
                  className={`cursor-pointer rounded-3xl border p-6 transition-all duration-500 sm:p-8 ${
                    isCurrent
                      ? "border-[#EDE1C9]/60 bg-[#F7F2E5]/10 shadow-xl"
                      : "border-[#EDE1C9]/15 bg-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#EDE1C9]">
                    {item.act}
                  </p>
                  <h3 className="mt-2 font-serif-display text-2xl italic text-[#F7F2E5]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#EDE1C9]/85">
                    {item.notes}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#F7F2E5]/75">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}

            <div className="pt-2">
              <Link href="/product/oud-imperial" className="btn-luxury-gold">
                Reserve Oud Impérial <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
