"use client";

import React, { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { FRAGRANCES } from "@/data/fragrances";
import { useStore } from "@/store/useStore";
import { BottleMesh } from "./BottleMesh";
import { HeroStillLife } from "./HeroStillLife";
import { bottleRegistry } from "./BottleRegistry";

function screenToWorld(
  screenX: number,
  screenY: number,
  camera: THREE.Camera,
  size: { width: number; height: number }
) {
  const ndcX = (screenX / size.width) * 2 - 1;
  const ndcY = -(screenY / size.height) * 2 + 1;
  const vec = new THREE.Vector3(ndcX, ndcY, 0.5);
  vec.unproject(camera);
  const dir = vec.sub(camera.position).normalize();
  const distance = -camera.position.z / dir.z;
  return camera.position.clone().add(dir.multiplyScalar(distance));
}

function HomeCarouselBottles() {
  const activeIndex = useStore((s) => s.activeIndex);
  const viewMode = useStore((s) => s.viewMode);
  const groupRefs = useRef<(THREE.Group | null)[]>([]);
  const { viewport } = useThree();

  useFrame(({ clock }) => {
    if (viewMode !== "home") return;

    const t = clock.getElapsedTime();
    const isMobile = viewport.width < 5.2;
    const spacing = isMobile ? 2.05 : 3.05;
    const rise = isMobile ? 0.36 : 0.72;

    FRAGRANCES.forEach((_, i) => {
      const grp = groupRefs.current[i];
      if (!grp) return;

      const d = i - activeIndex;
      // Diagonal arc: bottom-left -> top-right (PSEUDOCODE.md §3)
      const x = d * spacing;
      const y = d * rise - Math.pow(d * 0.32, 2) * 0.25 + (isMobile ? -0.05 : 0.15);
      const z = -Math.abs(d) * 1.1;

      const targetScale =
        Math.max(0.42, 1.0 - Math.abs(d) * 0.16) * (isMobile ? 0.68 : 1.05);

      grp.position.x = THREE.MathUtils.lerp(grp.position.x, x, 0.14);
      grp.position.y = THREE.MathUtils.lerp(
        grp.position.y,
        y + Math.sin(t * 1.2 + i) * 0.04,
        0.14
      );
      grp.position.z = THREE.MathUtils.lerp(grp.position.z, z, 0.14);
      grp.scale.setScalar(THREE.MathUtils.lerp(grp.scale.x, targetScale, 0.14));

      // Gentle turn toward center
      const targetRotY = -d * 0.22 + (Math.abs(d) < 0.3 ? Math.sin(t * 0.8) * 0.08 : 0);
      grp.rotation.y = THREE.MathUtils.lerp(grp.rotation.y, targetRotY, 0.1);
      grp.rotation.z = THREE.MathUtils.lerp(grp.rotation.z, -d * 0.04, 0.1);

      grp.visible = Math.abs(d) < 4.5;
    });
  });

  if (viewMode !== "home") return null;

  return (
    <group>
      {FRAGRANCES.map((f, i) => (
        <group
          key={f.id}
          ref={(el) => {
            groupRefs.current[i] = el;
          }}
        >
          <BottleMesh fragrance={f} />
        </group>
      ))}
    </group>
  );
}

function ProductHeroBottle() {
  const viewMode = useStore((s) => s.viewMode);
  const selectedFragrance = useStore((s) => s.selectedFragrance);
  const productScrollProgress = useStore((s) => s.productScrollProgress);
  const bottleRef = useRef<THREE.Group>(null);
  const stillLifeRef = useRef<THREE.Group>(null);
  const { camera, size, viewport } = useThree();

  useFrame(({ clock }) => {
    if (viewMode !== "product" || !bottleRef.current) return;

    const t = clock.getElapsedTime();
    const placeholders = bottleRegistry.getAll();

    // Find the placeholder closest to the vertical center of the viewport
    let bestTarget: {
      worldPos: THREE.Vector3;
      scale: number;
      pose: string;
      dist: number;
      rect: DOMRect;
    } | null = null;

    const viewCenterY = size.height * 0.5;

    for (const p of placeholders) {
      const rect = p.element.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > size.height + 120) continue;

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dist = Math.abs(centerY - viewCenterY);

      if (!bestTarget || dist < bestTarget.dist) {
        const worldPos = screenToWorld(centerX, centerY, camera, size);
        const worldHeight = (rect.height / size.height) * viewport.height;
        const scale = (worldHeight / 1.85) * (p.scaleMultiplier ?? 1);
        bestTarget = { worldPos, scale, pose: p.pose, dist, rect };
      }
    }

    if (bestTarget) {
      bottleRef.current.visible = true;
      bottleRef.current.position.lerp(bestTarget.worldPos, 0.18);
      bottleRef.current.scale.setScalar(
        THREE.MathUtils.lerp(bottleRef.current.scale.x, bestTarget.scale, 0.18)
      );

      // Pose-driven rotation (PSEUDOCODE.md §5)
      let targetRotY = Math.sin(t * 0.7) * 0.08;
      let targetRotX = 0;

      if (bestTarget.pose === "story") {
        targetRotY = productScrollProgress * Math.PI * 4;
      } else if (bestTarget.pose === "tunnel") {
        targetRotY = productScrollProgress * Math.PI * 6;
        targetRotX = Math.sin(t * 1.5) * 0.12;
      } else if (bestTarget.pose === "composition") {
        targetRotY = t * 0.35;
      } else if (bestTarget.pose === "dock") {
        targetRotY = 0;
      }

      bottleRef.current.rotation.y = THREE.MathUtils.lerp(
        bottleRef.current.rotation.y,
        targetRotY,
        0.1
      );
      bottleRef.current.rotation.x = THREE.MathUtils.lerp(
        bottleRef.current.rotation.x,
        targetRotX,
        0.1
      );

      // Show still life plinth only when in hero pose
      if (stillLifeRef.current) {
        stillLifeRef.current.visible = bestTarget.pose === "hero";
        stillLifeRef.current.position.copy(bottleRef.current.position);
        stillLifeRef.current.scale.setScalar(bottleRef.current.scale.x);
      }
    } else {
      bottleRef.current.visible = false;
      if (stillLifeRef.current) stillLifeRef.current.visible = false;
    }
  });

  if (viewMode !== "product") return null;

  return (
    <>
      <group ref={stillLifeRef} visible={false}>
        <HeroStillLife position={[0, 0, -0.05]} />
      </group>
      <group ref={bottleRef}>
        <BottleMesh fragrance={selectedFragrance} />
      </group>
    </>
  );
}

export function UnifiedCanvas() {
  const preloaderDone = useStore((s) => s.preloaderDone);

  if (!preloaderDone) return null;

  return (
    <div className="fixed inset-0 z-30 pointer-events-none">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7.2], fov: 36 }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
      >
        <ambientLight intensity={0.75} color="#fff7ee" />
        <directionalLight
          position={[4, 6, 5]}
          intensity={1.6}
          color="#fff4e4"
          castShadow
        />
        <directionalLight
          position={[-5, 2, 3]}
          intensity={0.75}
          color="#ffe6d4"
        />

        {/* Procedural Studio HDRI so glass refracts cleanly offline/online */}
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 4, 0, 0]}>
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#fff6ea"
              scale={[8, 4, 1]}
              position={[0, 4, 3]}
            />
            <Lightformer
              form="rect"
              intensity={1.6}
              color="#eee4da"
              scale={[6, 6, 1]}
              position={[-5, 0, 2]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.8}
              color="#fff0e0"
              scale={[6, 6, 1]}
              position={[5, 1, 2]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="ring"
              intensity={0.9}
              color="#c9a04e"
              scale={4}
              position={[0, -4, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
            />
          </group>
        </Environment>

        <HomeCarouselBottles />
        <ProductHeroBottle />
      </Canvas>
    </div>
  );
}
