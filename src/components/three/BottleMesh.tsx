"use client";

import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";
import type { Fragrance } from "@/data/fragrances";
import {
  createBottleLabelTexture,
  createTravertineTexture,
  createWoodTexture,
} from "./textures";

interface BottleMeshProps {
  fragrance: Fragrance;
  scale?: number;
}

export function BottleMesh({ fragrance, scale = 1 }: BottleMeshProps) {
  const labelTex = useMemo(
    () => createBottleLabelTexture(fragrance),
    [fragrance]
  );
  const woodTex = useMemo(() => createWoodTexture(), []);
  const travertineTex = useMemo(() => createTravertineTexture(), []);

  const glassMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#fffcf8"),
        transmission: 0.9,
        opacity: 1,
        transparent: true,
        roughness: 0.06,
        metalness: 0.0,
        ior: 1.52,
        thickness: 0.65,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
        attenuationColor: new THREE.Color("#f5ebe0"),
        attenuationDistance: 2.2,
        envMapIntensity: 1.3,
      }),
    []
  );

  const liquidMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(fragrance.liquidColor),
        roughness: 0.12,
        metalness: 0.02,
        transmission: 0.35,
        transparent: true,
        opacity: 0.94,
        ior: 1.36,
        thickness: 0.4,
      }),
    [fragrance.liquidColor]
  );

  const goldMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#d4af5a"),
        metalness: 0.92,
        roughness: 0.18,
      }),
    []
  );

  // Determine body dimensions & label Z offset based on shape
  const shapeConfig = useMemo(() => {
    switch (fragrance.bottleShape) {
      case "round":
        return {
          bodyType: "round" as const,
          neckY: 0.62,
          capY: 0.98,
          labelPos: [0, -0.04, 0.42] as [number, number, number],
          labelSize: [0.64, 0.46] as [number, number],
        };
      case "square":
        return {
          bodyType: "square" as const,
          neckY: 0.66,
          capY: 1.0,
          labelPos: [0, -0.02, 0.43] as [number, number, number],
          labelSize: [0.76, 0.56] as [number, number],
        };
      case "tall":
        return {
          bodyType: "tall" as const,
          neckY: 0.88,
          capY: 1.22,
          labelPos: [0, 0.04, 0.31] as [number, number, number],
          labelSize: [0.56, 0.72] as [number, number],
        };
      case "cylinder":
        return {
          bodyType: "cylinder" as const,
          neckY: 0.74,
          capY: 1.08,
          labelPos: [0, 0.0, 0.46] as [number, number, number],
          labelSize: [0.64, 0.54] as [number, number],
        };
      case "faceted":
      default:
        return {
          bodyType: "faceted" as const,
          neckY: 0.72,
          capY: 1.06,
          labelPos: [0, 0.0, 0.43] as [number, number, number],
          labelSize: [0.6, 0.52] as [number, number],
        };
    }
  }, [fragrance.bottleShape]);

  return (
    <group scale={scale}>
      {/* BODY */}
      {shapeConfig.bodyType === "round" && (
        <group>
          <RoundedBox
            args={[1.28, 1.12, 0.82]}
            radius={0.38}
            smoothness={8}
            material={glassMaterial}
            castShadow
            receiveShadow
          />
          <RoundedBox
            args={[1.1, 0.92, 0.66]}
            radius={0.32}
            smoothness={6}
            position={[0, -0.04, 0]}
            material={liquidMaterial}
          />
        </group>
      )}

      {shapeConfig.bodyType === "square" && (
        <group>
          <RoundedBox
            args={[1.34, 1.18, 0.84]}
            radius={0.12}
            smoothness={6}
            material={glassMaterial}
            castShadow
            receiveShadow
          />
          <RoundedBox
            args={[1.14, 0.94, 0.68]}
            radius={0.08}
            smoothness={4}
            position={[0, -0.05, 0]}
            material={liquidMaterial}
          />
        </group>
      )}

      {shapeConfig.bodyType === "tall" && (
        <group>
          <RoundedBox
            args={[0.82, 1.62, 0.6]}
            radius={0.08}
            smoothness={6}
            material={glassMaterial}
            castShadow
            receiveShadow
          />
          <RoundedBox
            args={[0.66, 1.32, 0.44]}
            radius={0.05}
            smoothness={4}
            position={[0, -0.06, 0]}
            material={liquidMaterial}
          />
        </group>
      )}

      {shapeConfig.bodyType === "cylinder" && (
        <group>
          <mesh material={glassMaterial} castShadow receiveShadow>
            <cylinderGeometry args={[0.52, 0.52, 1.34, 48]} />
          </mesh>
          <mesh position={[0, -0.06, 0]} material={liquidMaterial}>
            <cylinderGeometry args={[0.44, 0.44, 1.08, 40]} />
          </mesh>
        </group>
      )}

      {shapeConfig.bodyType === "faceted" && (
        <group>
          <mesh material={glassMaterial} castShadow receiveShadow>
            <cylinderGeometry args={[0.56, 0.52, 1.3, 8]} />
          </mesh>
          <mesh position={[0, -0.06, 0]} material={liquidMaterial}>
            <cylinderGeometry args={[0.46, 0.43, 1.04, 8]} />
          </mesh>
        </group>
      )}

      {/* GOLD COLLAR & NECK */}
      <mesh position={[0, shapeConfig.neckY, 0]} material={goldMaterial}>
        <cylinderGeometry args={[0.16, 0.18, 0.16, 32]} />
      </mesh>
      <mesh
        position={[0, shapeConfig.neckY + 0.1, 0]}
        material={goldMaterial}
      >
        <cylinderGeometry args={[0.21, 0.21, 0.08, 32]} />
      </mesh>

      {/* CAP */}
      {fragrance.capStyle === "woodSphere" && (
        <mesh position={[0, shapeConfig.capY + 0.12, 0]} castShadow>
          <sphereGeometry args={[0.36, 40, 40]} />
          <meshStandardMaterial
            map={woodTex}
            roughness={0.42}
            metalness={0.05}
          />
        </mesh>
      )}

      {fragrance.capStyle === "whiteSquare" && (
        <RoundedBox
          args={[0.58, 0.46, 0.46]}
          radius={0.05}
          smoothness={4}
          position={[0, shapeConfig.capY + 0.06, 0]}
          castShadow
        >
          <meshStandardMaterial color="#f2ede4" roughness={0.35} />
        </RoundedBox>
      )}

      {fragrance.capStyle === "travertineBlock" && (
        <RoundedBox
          args={[0.68, 0.44, 0.48]}
          radius={0.03}
          smoothness={4}
          position={[0, shapeConfig.capY + 0.05, 0]}
          castShadow
        >
          <meshStandardMaterial
            map={travertineTex}
            roughness={0.65}
            metalness={0.02}
          />
        </RoundedBox>
      )}

      {fragrance.capStyle === "blackSquare" && (
        <RoundedBox
          args={[0.48, 0.48, 0.44]}
          radius={0.03}
          smoothness={4}
          position={[0, shapeConfig.capY + 0.06, 0]}
          castShadow
        >
          <meshStandardMaterial color="#181414" roughness={0.22} metalness={0.15} />
        </RoundedBox>
      )}

      {fragrance.capStyle === "blackCylinder" && (
        <mesh position={[0, shapeConfig.capY + 0.05, 0]} castShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.44, 36]} />
          <meshStandardMaterial color="#1b1817" roughness={0.28} metalness={0.1} />
        </mesh>
      )}

      {/* FRONT LABEL */}
      {shapeConfig.bodyType === "cylinder" ? (
        <mesh position={[0, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <cylinderGeometry
            args={[0.525, 0.525, 0.56, 32, 1, true, -0.65, 1.3]}
          />
          <meshStandardMaterial
            map={labelTex}
            roughness={0.55}
            metalness={0.02}
          />
        </mesh>
      ) : (
        <mesh position={shapeConfig.labelPos}>
          <planeGeometry args={shapeConfig.labelSize} />
          <meshStandardMaterial
            map={labelTex}
            roughness={0.55}
            metalness={0.02}
          />
        </mesh>
      )}
    </group>
  );
}
