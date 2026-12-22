"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
  Sparkles,
} from "@react-three/drei";
import { LuxuryPerfumeBottle3D } from "./LuxuryPerfumeBottle3D";
import { useViewport3D } from "./useViewport3D";

export function AtelierStudioEnvironment({
  rimLightColor = "#F2D18A",
}: {
  rimLightColor?: string;
}) {
  return (
    <>
      <ambientLight intensity={0.42} color="#F7F2E5" />
      <directionalLight
        position={[4.5, 6, 4.5]}
        intensity={1.65}
        color="#FFF5DF"
        castShadow
      />
      <pointLight position={[-3.5, 2.5, -2.5]} intensity={1.8} color={rimLightColor} />
      <pointLight position={[2.8, -1.8, 2.4]} intensity={1.1} color="#A87891" />
      <Environment resolution={256}>
        {/* Top warm champagne studio softbox */}
        <Lightformer
          form="rect"
          intensity={3.2}
          color="#FFF3D9"
          scale={[10, 4, 1]}
          position={[0, 6, 2]}
          rotation={[Math.PI / 2.3, 0, 0]}
        />
        {/* Left sharp glass edge specular strip */}
        <Lightformer
          form="rect"
          intensity={4.2}
          color="#F7F2E5"
          scale={[2, 10, 1]}
          position={[-5, 1, 2]}
          rotation={[0, Math.PI / 2.2, 0]}
        />
        {/* Right deep burgundy velvet bounce light */}
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#A87891"
          scale={[3, 8, 1]}
          position={[5, 0.5, -1]}
          rotation={[0, -Math.PI / 2, 0]}
        />
        {/* Front golden rim strip */}
        <Lightformer
          form="ring"
          intensity={1.8}
          color={rimLightColor}
          scale={[5, 5, 1]}
          position={[0, -3.5, 4]}
          rotation={[-Math.PI / 3, 0, 0]}
        />
      </Environment>
    </>
  );
}

interface PerfumeViewerCanvasProps {
  labelTitle?: string;
  labelSubtitle?: string;
  liquidColor?: string;
  attenuationColor?: string;
  rimLightColor?: string;
  particleColor?: string;
  bottleScale?: number;
  interactiveOrbit?: boolean;
  showParticles?: boolean;
  className?: string;
  fallbackText?: string;
}

/**
 * Reusable interactive 3D Bottle Stage using IntersectionObserver so WebGL contexts
 * mount only when near viewport (preventing Chrome context limits).
 */
export function PerfumeViewerCanvas({
  labelTitle = "LUXEAURIC",
  labelSubtitle = "EXTRAIT DE PARFUM",
  liquidColor = "#8E3A17",
  attenuationColor = "#B85D2A",
  rimLightColor = "#F2D18A",
  particleColor = "#E8C680",
  bottleScale = 1,
  interactiveOrbit = true,
  showParticles = true,
  className = "h-full w-full",
  fallbackText,
}: PerfumeViewerCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const { isMobile, reducedMotion, webglSupported, dpr } = useViewport3D();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "220px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (!webglSupported) {
    return (
      <div
        ref={containerRef}
        className={`flex flex-col items-center justify-center rounded-3xl bg-[#210D1D] p-6 text-center text-[#EDE1C9] ${className}`}
      >
        <p className="font-serif-display text-2xl italic">{labelTitle}</p>
        <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#EDE1C9]/70">
          {fallbackText || labelSubtitle}
        </p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {inView && (
        <Canvas
          shadows={!isMobile}
          dpr={dpr}
          camera={{ position: [0, 0.45, 4.7], fov: 38 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <Suspense fallback={null}>
            <AtelierStudioEnvironment rimLightColor={rimLightColor} />
            <LuxuryPerfumeBottle3D
              labelTitle={labelTitle}
              labelSubtitle={labelSubtitle}
              liquidColor={liquidColor}
              attenuationColor={attenuationColor}
              scale={bottleScale}
              autoRotateSpeed={reducedMotion ? 0 : 0.35}
              floatIntensity={reducedMotion ? 0 : 0.1}
              liquidSlosh={!reducedMotion}
            />
            {showParticles && !reducedMotion && (
              <Sparkles
                count={isMobile ? 16 : 34}
                scale={[5.2, 4.2, 4.2]}
                size={2.2}
                speed={0.35}
                opacity={0.75}
                color={particleColor}
              />
            )}
            <ContactShadows
              position={[0, -1.35, 0]}
              opacity={0.48}
              scale={5}
              blur={2.4}
              far={3}
              color="#12050E"
            />
            {interactiveOrbit && (
              <OrbitControls
                enablePan={false}
                enableZoom
                minDistance={3.1}
                maxDistance={7.0}
                minPolarAngle={Math.PI / 3.4}
                maxPolarAngle={Math.PI / 1.75}
                autoRotate={false}
              />
            )}
          </Suspense>
        </Canvas>
      )}
    </div>
  );
}
