"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, OrbitControls, Sparkles } from "@react-three/drei";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Sparkles as SparkleIcon } from "lucide-react";
import type { ProductDTO } from "@/types/store";
import { AutoScrollProductTrack } from "@/components/product/AutoScrollProductTrack";
import { FRAGRANCE_3D_THEMES, type Fragrance3DTheme } from "./fragrance3DThemes";
import { LuxuryPerfumeBottle3D } from "./LuxuryPerfumeBottle3D";
import { AtelierStudioEnvironment } from "./PerfumeViewerCanvas";
import { useViewport3D } from "./useViewport3D";

const FAMILY_ORDER = ["OUD", "WOODY", "FLORAL", "CITRUS", "FRESH", "ORIENTAL", "GOURMAND"];

function IngredientOrbitCluster({
  theme,
  reducedMotion,
}: {
  theme: Fragrance3DTheme;
  reducedMotion: boolean;
}) {
  const clusterRef = useRef<THREE.Group>(null);

  const offsets = useMemo(
    () => [
      { pos: [-1.55, 0.72, 0.25] as [number, number, number], scale: 1.0, speed: 1.4 },
      { pos: [1.62, 0.52, -0.2] as [number, number, number], scale: 0.85, speed: 1.7 },
      { pos: [-1.3, -0.82, 0.35] as [number, number, number], scale: 0.75, speed: 1.3 },
      { pos: [1.45, -0.78, 0.4] as [number, number, number], scale: 0.95, speed: 1.6 },
    ],
    []
  );

  useFrame((_, delta) => {
    if (clusterRef.current && !reducedMotion) {
      clusterRef.current.rotation.y += delta * 0.22;
    }
  });

  const renderShape = () => {
    switch (theme.ingredientShape) {
      case "floral":
        return <torusKnotGeometry args={[0.14, 0.04, 48, 8]} />;
      case "citrus":
        return <sphereGeometry args={[0.16, 20, 20]} />;
      case "fresh":
        return <octahedronGeometry args={[0.17, 0]} />;
      case "woody":
        return <cylinderGeometry args={[0.09, 0.11, 0.34, 8]} />;
      case "gourmand":
        return <dodecahedronGeometry args={[0.16, 0]} />;
      case "oriental":
        return <coneGeometry args={[0.14, 0.28, 6]} />;
      default:
        return <icosahedronGeometry args={[0.17, 0]} />;
    }
  };

  return (
    <group ref={clusterRef}>
      {offsets.map((item, idx) => (
        <Float
          key={`${theme.key}-${idx}`}
          speed={reducedMotion ? 0 : item.speed}
          rotationIntensity={0.7}
          floatIntensity={0.5}
        >
          <mesh position={item.pos} scale={item.scale} rotation={[idx * 0.6, idx * 0.4, 0]}>
            {renderShape()}
            <meshStandardMaterial
              color={idx % 2 === 0 ? theme.particleColor : theme.liquidColor}
              metalness={idx % 2 === 0 ? 0.75 : 0.35}
              roughness={0.22}
              emissive={theme.liquidColor}
              emissiveIntensity={0.18}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export function ScentFinder3D({
  products,
}: {
  products: ProductDTO[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeFamily, setActiveFamily] = useState("OUD");
  const [inView, setInView] = useState(false);
  const { isMobile, reducedMotion, webglSupported, dpr } = useViewport3D();

  useEffect(() => {
    const el = sectionRef.current;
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

  const theme = FRAGRANCE_3D_THEMES[activeFamily] || FRAGRANCE_3D_THEMES.OUD;
  const matches = useMemo(
    () =>
      products
        .filter((p) => p.fragranceFamily.toUpperCase() === activeFamily)
        .slice(0, 8),
    [products, activeFamily]
  );

  return (
    <section
      ref={sectionRef}
      id="fragrance-discovery"
      className="border-y border-[#210D1D]/10 bg-[#EFE6D4]/35 py-20 lg:py-24"
    >
      <div className="luxury-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <p className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#89546F]">
            <span className="h-px w-6 bg-[#210D1D]/20" />
            <span>Interactive 3D Scent Finder</span>
            <span className="h-px w-6 bg-[#210D1D]/20" />
          </p>
          <h2 className="mt-3 font-serif-display text-3xl font-normal uppercase tracking-[0.06em] text-[#210D1D] sm:text-4xl">
            Discover by Fragrance Notes
          </h2>
        </motion.div>

        {/* 7 Olfactory Family Buttons */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
          {FAMILY_ORDER.map((famKey) => {
            const meta = FRAGRANCE_3D_THEMES[famKey];
            const active = activeFamily === famKey;
            return (
              <motion.button
                key={famKey}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveFamily(famKey)}
                className={`relative rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                  active
                    ? "border-[#210D1D] text-[#F7F2E5]"
                    : "border-[#210D1D]/20 bg-white text-[#210D1D] hover:border-[#481B35]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="active3DNotePill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="bg-luxe-gradient absolute inset-0 rounded-full shadow-sm"
                  />
                )}
                <span className="relative z-10">{meta.label}</span>
              </motion.button>
            );
          })}
        </div>

        {/* 3D Olfactory Environment + Description Panel */}
        <div
          className="mt-8 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[32px] border border-[#210D1D]/20 p-6 text-[#F7F2E5] shadow-2xl transition-all duration-700 lg:grid-cols-12 lg:p-10"
          style={{ background: theme.bgGradient }}
        >
          {/* Left: Dynamic 3D Bottle + Animated Botanical Ingredient Orbit */}
          <div className="relative h-[320px] w-full sm:h-[360px] lg:col-span-5">
            {webglSupported ? (
              inView && (
                <Canvas
                  dpr={dpr}
                  camera={{ position: [0, 0.35, 4.7], fov: 38 }}
                  gl={{ antialias: true, alpha: true }}
                >
                  <Suspense fallback={null}>
                    <AtelierStudioEnvironment rimLightColor={theme.rimLightColor} />
                    <LuxuryPerfumeBottle3D
                      labelTitle={theme.label}
                      labelSubtitle="ACCORD STUDY"
                      liquidColor={theme.liquidColor}
                      attenuationColor={theme.attenuationColor}
                      capColor={theme.capAccent}
                      scale={0.96}
                      autoRotateSpeed={reducedMotion ? 0 : 0.35}
                      floatIntensity={reducedMotion ? 0 : 0.1}
                    />
                    <IngredientOrbitCluster theme={theme} reducedMotion={reducedMotion} />
                    {!reducedMotion && (
                      <Sparkles
                        count={isMobile ? 16 : 36}
                        scale={[5, 4, 4]}
                        size={2.3}
                        speed={0.4}
                        color={theme.particleColor}
                      />
                    )}
                    <ContactShadows
                      position={[0, -1.38, 0]}
                      opacity={0.48}
                      scale={4.8}
                      blur={2.4}
                      far={3}
                      color="#0C030A"
                    />
                    <OrbitControls
                      enablePan={false}
                      enableZoom={false}
                      minPolarAngle={Math.PI / 3.2}
                      maxPolarAngle={Math.PI / 1.8}
                    />
                  </Suspense>
                </Canvas>
              )
            ) : (
              <div className="flex h-full items-center justify-center rounded-3xl border border-[#EDE1C9]/20 p-6 text-center">
                <p className="font-serif-display text-3xl italic text-[#EDE1C9]">
                  {theme.label} Accord
                </p>
              </div>
            )}
          </div>

          {/* Right: Accord Dossier & CTA */}
          <div className="lg:col-span-7 lg:pl-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={theme.key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32 }}
              >
                <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#EDE1C9]">
                  <SparkleIcon className="h-3.5 w-3.5" />
                  <span>{theme.ingredientLabel}</span>
                </p>
                <h3 className="mt-3 font-serif-display text-3xl font-normal italic text-[#F7F2E5] sm:text-4xl">
                  {theme.label} Family
                </h3>
                <p className="mt-2 font-serif-display text-lg text-[#EDE1C9]">
                  {theme.notes}
                </p>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#F7F2E5]/80">
                  {theme.mood} Each extra-concentrated composition pairs rare botanical absolutes with crystal clarity and 10–16 hour longevity.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/shop?family=${activeFamily}`}
                    className="btn-luxury-gold"
                  >
                    View {theme.label} Collection <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#EDE1C9]/70">
                    {matches.length} Matching Creations Below
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Matching Fragrances Track */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`matches-${activeFamily}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-8"
          >
            <AutoScrollProductTrack products={matches} variant="arch" speed={0.68} />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
