"use client";

import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";

export interface LuxuryPerfumeBottle3DProps {
  labelTitle?: string;
  labelSubtitle?: string;
  liquidColor?: string;
  attenuationColor?: string;
  capColor?: string;
  scale?: number;
  autoRotateSpeed?: number;
  floatIntensity?: number;
  liquidSlosh?: boolean;
  externalRotationY?: number;
  externalTiltX?: number;
}

/**
 * Sculpted Haute-Parfumerie Crystal Perfume Flacon rendered with physical glass refraction,
 * beveled architectural shoulders, moving internal elixir liquid, brushed champagne-gold collar
 * & stepped cap, internal atomizer dip tube, and embossed obsidian-gold plaque.
 */
export function LuxuryPerfumeBottle3D({
  labelTitle = "OUD IMPÉRIAL",
  labelSubtitle = "EXTRAIT DE PARFUM",
  liquidColor = "#8E3A17",
  attenuationColor = "#B85D2A",
  capColor = "#D4B375",
  scale = 1,
  autoRotateSpeed = 0.28,
  floatIntensity = 0.14,
  liquidSlosh = true,
  externalRotationY,
  externalTiltX,
}: LuxuryPerfumeBottle3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const liquidRef = useRef<THREE.Mesh>(null);
  const liquidTopRef = useRef<THREE.Mesh>(null);

  // Architectural beveled octagonal bottle body geometry
  const { outerBodyGeo, innerLiquidGeo, plaqueGeo } = useMemo(() => {
    const createChamferedRectShape = (w: number, d: number, bevel: number) => {
      const hw = w / 2;
      const hd = d / 2;
      const s = new THREE.Shape();
      s.moveTo(-hw + bevel, -hd);
      s.lineTo(hw - bevel, -hd);
      s.lineTo(hw, -hd + bevel);
      s.lineTo(hw, hd - bevel);
      s.lineTo(hw - bevel, hd);
      s.lineTo(-hw + bevel, hd);
      s.lineTo(-hw, hd - bevel);
      s.lineTo(-hw, -hd + bevel);
      s.closePath();
      return s;
    };

    // Outer heavy French crystal glass prism
    const outerShape = createChamferedRectShape(1.56, 0.88, 0.22);
    const outer = new THREE.ExtrudeGeometry(outerShape, {
      depth: 1.92,
      bevelEnabled: true,
      bevelThickness: 0.11,
      bevelSize: 0.09,
      bevelSegments: 4,
      curveSegments: 8,
    });
    outer.rotateX(-Math.PI / 2);
    outer.translate(0, -0.96, 0);
    outer.computeVertexNormals();

    // Inner perfume liquid cavity with authentic glass wall thickness margin
    const innerShape = createChamferedRectShape(1.3, 0.65, 0.16);
    const inner = new THREE.ExtrudeGeometry(innerShape, {
      depth: 1.46,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 3,
    });
    inner.rotateX(-Math.PI / 2);
    inner.translate(0, -0.76, 0);
    inner.computeVertexNormals();

    // Front recessed metallic-bordered label plaque
    const plaqueShape = createChamferedRectShape(0.98, 1.06, 0.06);
    const plaque = new THREE.ExtrudeGeometry(plaqueShape, {
      depth: 0.025,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.01,
      bevelSegments: 2,
    });
    plaque.computeVertexNormals();

    return { outerBodyGeo: outer, innerLiquidGeo: inner, plaqueGeo: plaque };
  }, []);

  // Stepped faceted luxury gold cap geometry
  const capLatheGeo = useMemo(() => {
    const points = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.38, 0.0),
      new THREE.Vector2(0.38, 0.06),
      new THREE.Vector2(0.44, 0.09),
      new THREE.Vector2(0.46, 0.42),
      new THREE.Vector2(0.42, 0.48),
      new THREE.Vector2(0.33, 0.56),
      new THREE.Vector2(0.0, 0.58),
    ];
    return new THREE.LatheGeometry(points, 12);
  }, []);

  useFrame((state, delta) => {
    const root = rootRef.current;
    if (!root) return;
    const t = state.clock.elapsedTime;

    // Smooth ambient float
    root.position.y = Math.sin(t * 1.15) * floatIntensity;

    if (typeof externalRotationY === "number") {
      root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, externalRotationY, 0.08);
    } else if (autoRotateSpeed !== 0) {
      root.rotation.y += delta * autoRotateSpeed;
    }

    if (typeof externalTiltX === "number") {
      root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, externalTiltX, 0.08);
    } else {
      root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, Math.sin(t * 0.65) * 0.04, 0.05);
    }

    // Subtle internal elixir liquid meniscus slosh
    if (liquidSlosh && liquidRef.current && liquidTopRef.current) {
      const waveX = Math.sin(t * 1.7) * 0.025;
      const waveZ = Math.cos(t * 1.4) * 0.025;
      liquidRef.current.rotation.x = waveX;
      liquidRef.current.rotation.z = waveZ;
      liquidTopRef.current.rotation.x = -Math.PI / 2 + waveX * 1.3;
      liquidTopRef.current.rotation.y = waveZ * 1.3;
    }
  });

  const displayName = labelTitle.toUpperCase().slice(0, 20);

  return (
    <group ref={rootRef} scale={scale}>
      {/* Heavy Sculpted Crystal Glass Body */}
      <mesh geometry={outerBodyGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#FDF8F2"
          transmission={0.93}
          opacity={1}
          transparent
          thickness={1.45}
          ior={1.54}
          roughness={0.05}
          metalness={0.02}
          clearcoat={1}
          clearcoatRoughness={0.04}
          attenuationColor={attenuationColor}
          attenuationDistance={3.2}
          envMapIntensity={2.0}
          reflectivity={0.95}
        />
      </mesh>

      {/* Thick Solid Crystal Punt Base Catching Champagne Caustics */}
      <mesh position={[0, -0.89, 0]}>
        <boxGeometry args={[1.28, 0.16, 0.64]} />
        <meshPhysicalMaterial
          color="#F7EFE2"
          transmission={0.86}
          thickness={0.9}
          ior={1.56}
          roughness={0.08}
          envMapIntensity={1.8}
        />
      </mesh>

      {/* Inner Luminous Elixir Perfume Liquid */}
      <mesh ref={liquidRef} geometry={innerLiquidGeo}>
        <meshPhysicalMaterial
          color={liquidColor}
          transmission={0.62}
          transparent
          opacity={0.92}
          thickness={1.1}
          ior={1.36}
          roughness={0.08}
          attenuationColor={attenuationColor}
          attenuationDistance={1.1}
          envMapIntensity={1.4}
        />
      </mesh>

      {/* Subtle Meniscus Highlight Plane on Top of Liquid */}
      <mesh ref={liquidTopRef} position={[0, 0.68, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.18, 0.56]} />
        <meshStandardMaterial
          color={attenuationColor}
          emissive={liquidColor}
          emissiveIntensity={0.28}
          roughness={0.12}
          metalness={0.3}
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Fine Internal Crystal Atomizer Dip Tube */}
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.018, 0.016, 1.88, 12]} />
        <meshPhysicalMaterial
          color="#EDE1C9"
          transmission={0.75}
          transparent
          opacity={0.55}
          roughness={0.1}
        />
      </mesh>

      {/* Brushed Champagne Gold Neck Collar */}
      <mesh position={[0, 1.14, 0]} castShadow>
        <cylinderGeometry args={[0.25, 0.28, 0.24, 32]} />
        <meshStandardMaterial
          color={capColor}
          metalness={0.96}
          roughness={0.14}
          envMapIntensity={1.9}
        />
      </mesh>

      {/* Deep Burgundy Atelier Ring Accent */}
      <mesh position={[0, 1.24, 0]}>
        <torusGeometry args={[0.255, 0.022, 16, 40]} />
        <meshStandardMaterial color="#210D1D" metalness={0.45} roughness={0.25} />
      </mesh>

      {/* Stepped Faceted Metallic Gold Crown Cap */}
      <mesh geometry={capLatheGeo} position={[0, 1.27, 0]} castShadow>
        <meshStandardMaterial
          color={capColor}
          metalness={0.97}
          roughness={0.12}
          envMapIntensity={2.1}
        />
      </mesh>

      {/* Chamfered Champagne Gold Plaque Frame */}
      <mesh geometry={plaqueGeo} position={[0, 0.04, 0.515]}>
        <meshStandardMaterial
          color={capColor}
          metalness={0.94}
          roughness={0.18}
          envMapIntensity={1.8}
        />
      </mesh>

      {/* Deep Plum-Obsidian Embossed Label Face */}
      <mesh position={[0, 0.04, 0.542]}>
        <planeGeometry args={[0.88, 0.96]} />
        <meshStandardMaterial
          color="#210D1D"
          metalness={0.28}
          roughness={0.38}
        />
      </mesh>

      {/* Embossed Gold Typography on Front Plaque */}
      <Text
        position={[0, 0.34, 0.55]}
        fontSize={0.075}
        letterSpacing={0.18}
        color="#EDE1C9"
        anchorX="center"
        anchorY="middle"
      >
        LUXEAURIC
      </Text>
      <Text
        position={[0, 0.24, 0.55]}
        fontSize={0.04}
        letterSpacing={0.28}
        color="#C6A66B"
        anchorX="center"
        anchorY="middle"
      >
        ATELIER
      </Text>

      {/* Hairline Gold Divider */}
      <mesh position={[0, 0.14, 0.55]}>
        <planeGeometry args={[0.42, 0.008]} />
        <meshStandardMaterial color="#C6A66B" metalness={0.9} roughness={0.2} />
      </mesh>

      <Text
        position={[0, -0.02, 0.55]}
        fontSize={displayName.length > 13 ? 0.068 : 0.082}
        maxWidth={0.78}
        textAlign="center"
        letterSpacing={0.08}
        color="#F7F2E5"
        anchorX="center"
        anchorY="middle"
      >
        {displayName}
      </Text>

      <Text
        position={[0, -0.26, 0.55]}
        fontSize={0.036}
        letterSpacing={0.2}
        color="#D9BA82"
        anchorX="center"
        anchorY="middle"
      >
        {labelSubtitle.toUpperCase()}
      </Text>
    </group>
  );
}
