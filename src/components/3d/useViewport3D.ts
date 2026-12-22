"use client";

import { useEffect, useState } from "react";

export interface Viewport3DCapabilities {
  mounted: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  webglSupported: boolean;
  dpr: [number, number];
}

export function useViewport3D(): Viewport3DCapabilities {
  const [caps, setCaps] = useState<Viewport3DCapabilities>({
    mounted: false,
    isMobile: false,
    reducedMotion: false,
    webglSupported: false,
    dpr: [1, 1.5],
  });

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let webgl = true;
    try {
      const canvas = document.createElement("canvas");
      webgl = !!(
        window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
      );
    } catch {
      webgl = false;
    }

    const update = () => {
      const isMobile = mobileQuery.matches;
      const reducedMotion = motionQuery.matches;
      setCaps({
        mounted: true,
        isMobile,
        reducedMotion,
        webglSupported: webgl,
        dpr: isMobile ? [1, 1.25] : [1, 1.75],
      });
    };

    update();
    mobileQuery.addEventListener("change", update);
    motionQuery.addEventListener("change", update);
    return () => {
      mobileQuery.removeEventListener("change", update);
      motionQuery.removeEventListener("change", update);
    };
  }, []);

  return caps;
}
