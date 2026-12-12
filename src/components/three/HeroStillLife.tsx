"use client";

import React, { useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import { createTravertineTexture } from "./textures";

/**
 * Still-life travertine plinth with dried leaves, gardenia blossom, cloves, and dried plum
 * rendered beneath the hero bottle on the Product Hero section (matching screenshot 02).
 */
export function HeroStillLife({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  const travertineTex = useMemo(() => createTravertineTexture(), []);

  return (
    <group position={position} scale={scale}>
      {/* Travertine stone plinth */}
      <RoundedBox
        args={[3.6, 1.15, 2.1]}
        radius={0.08}
        smoothness={4}
        position={[0, -1.24, 0]}
        receiveShadow
      >
        <meshStandardMaterial
          map={travertineTex}
          color="#e5d7c4"
          roughness={0.82}
          metalness={0.02}
        />
      </RoundedBox>

      {/* Warm glow under bottle */}
      <pointLight
        position={[0, -0.5, 0.4]}
        color="#ffbe76"
        intensity={1.8}
        distance={3.2}
      />

      {/* Dried autumn leaves */}
      {[
        { pos: [-1.05, -0.45, -0.25], rot: [0.2, 0.3, 0.55], s: 0.72 },
        { pos: [1.18, -0.35, -0.2], rot: [-0.15, -0.4, -0.48], s: 0.85 },
        { pos: [-1.45, -0.62, 0.35], rot: [0.7, 0.2, 1.1], s: 0.62 },
        { pos: [0.95, -0.62, 0.45], rot: [0.8, -0.3, -0.8], s: 0.68 },
        { pos: [0.65, -0.42, -0.45], rot: [0.1, 0.5, -0.35], s: 0.6 },
      ].map((leaf, i) => (
        <mesh
          key={i}
          position={leaf.pos as [number, number, number]}
          rotation={leaf.rot as [number, number, number]}
          scale={[leaf.s * 0.55, leaf.s * 1.15, 0.04]}
          castShadow
        >
          <sphereGeometry args={[0.5, 16, 12]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#8e3e1f" : "#732d17"}
            roughness={0.78}
          />
        </mesh>
      ))}

      {/* White gardenia flower */}
      <group position={[0.62, -0.58, 0.68]} rotation={[-0.3, 0.2, 0]}>
        {[0, 1, 2, 3, 4, 5].map((petal) => {
          const angle = (petal / 6) * Math.PI * 2;
          return (
            <mesh
              key={petal}
              position={[Math.cos(angle) * 0.14, 0.02, Math.sin(angle) * 0.14]}
              rotation={[0.45, -angle, 0]}
              scale={[0.16, 0.04, 0.22]}
            >
              <sphereGeometry args={[1, 12, 10]} />
              <meshStandardMaterial color="#fbf8f3" roughness={0.45} />
            </mesh>
          );
        })}
        <mesh position={[0, 0.05, 0]}>
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshStandardMaterial color="#e8c36e" roughness={0.5} />
        </mesh>
      </group>

      {/* Dried plum */}
      <mesh position={[-0.65, -0.56, 0.62]} scale={[0.16, 0.14, 0.15]}>
        <dodecahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color="#4a2729" roughness={0.85} />
      </mesh>

      {/* Cloves */}
      {[
        [-0.36, -0.64, 0.75, 0.4],
        [-0.28, -0.64, 0.82, -0.7],
        [0.92, -0.64, 0.72, 1.1],
      ].map(([x, y, z, r], idx) => (
        <mesh
          key={idx}
          position={[x, y, z]}
          rotation={[Math.PI / 2, 0, r]}
        >
          <cylinderGeometry args={[0.015, 0.008, 0.14, 8]} />
          <meshStandardMaterial color="#3b1d14" roughness={0.75} />
        </mesh>
      ))}
    </group>
  );
}
