import * as THREE from "three";
import type { Fragrance } from "@/data/fragrances";

const labelCache = new Map<string, THREE.CanvasTexture>();
let woodTextureCache: THREE.CanvasTexture | null = null;
let travertineTextureCache: THREE.CanvasTexture | null = null;

export function createBottleLabelTexture(fragrance: Fragrance): THREE.CanvasTexture {
  const cached = labelCache.get(fragrance.id);
  if (cached) return cached;

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 384;
  const ctx = canvas.getContext("2d")!;

  // Warm-tinted label stock so filmic tone mapping doesn't bleach it
  ctx.fillStyle = fragrance.labelBg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle paper fiber noise
  for (let i = 0; i < 1800; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    ctx.fillStyle =
      Math.random() > 0.5 ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)";
    ctx.fillRect(x, y, 2, 2);
  }

  // Outer & inner hairline border
  ctx.strokeStyle = fragrance.labelText;
  ctx.globalAlpha = 0.45;
  ctx.lineWidth = 3;
  ctx.strokeRect(18, 18, canvas.width - 36, canvas.height - 36);
  ctx.globalAlpha = 0.2;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(26, 26, canvas.width - 52, canvas.height - 52);
  ctx.globalAlpha = 1;

  ctx.fillStyle = fragrance.labelText;
  ctx.textAlign = "center";

  // Brand header
  ctx.font = "600 20px Georgia, serif";
  ctx.fillText("É C O R C E", canvas.width / 2, 74);

  ctx.globalAlpha = 0.7;
  ctx.font = "500 11px sans-serif";
  ctx.fillText("MAISON DE PARFUM · GRASSE", canvas.width / 2, 98);
  ctx.globalAlpha = 1;

  // Fragrance Name (two-line italic serif)
  ctx.font = "italic 600 54px Georgia, serif";
  const parts = fragrance.name.split(" ");
  if (parts.length >= 2) {
    const first = parts[0];
    const rest = parts.slice(1).join(" ");
    ctx.fillText(first, canvas.width / 2, 178);
    ctx.fillText(rest, canvas.width / 2, 236);
  } else {
    ctx.fillText(fragrance.name, canvas.width / 2, 208);
  }

  // Divider
  ctx.globalAlpha = 0.35;
  ctx.fillRect(canvas.width / 2 - 60, 268, 120, 1.5);
  ctx.globalAlpha = 1;

  // Footer details
  ctx.font = "600 12px sans-serif";
  ctx.fillText(
    `N° ${fragrance.number}  ·  EXTRAIT DE PARFUM`,
    canvas.width / 2,
    302
  );
  ctx.globalAlpha = 0.65;
  ctx.font = "500 11px sans-serif";
  ctx.fillText("100 ML · 3.4 FL.OZ.", canvas.width / 2, 328);
  ctx.globalAlpha = 1;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  labelCache.set(fragrance.id, texture);
  return texture;
}

export function createWoodTexture(): THREE.CanvasTexture {
  if (woodTextureCache) return woodTextureCache;

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, "#6d4c37");
  grad.addColorStop(0.5, "#5a3c2a");
  grad.addColorStop(1, "#7b5842");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Horizontal walnut grain streaks
  for (let y = 0; y < 512; y += 2) {
    const alpha = 0.04 + Math.sin(y * 0.08) * 0.03 + Math.random() * 0.04;
    ctx.fillStyle = `rgba(32, 18, 10, ${alpha.toFixed(3)})`;
    ctx.fillRect(0, y, 512, 1 + Math.random() * 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  woodTextureCache = tex;
  return tex;
}

export function createTravertineTexture(): THREE.CanvasTexture {
  if (travertineTextureCache) return travertineTextureCache;

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#dfd2bf";
  ctx.fillRect(0, 0, 512, 512);

  // Sedimentary bands
  for (let y = 0; y < 512; y += 4) {
    ctx.fillStyle =
      Math.sin(y * 0.05) > 0
        ? "rgba(186, 168, 142, 0.2)"
        : "rgba(245, 238, 226, 0.25)";
    ctx.fillRect(0, y, 512, 3);
  }

  // Travertine pores
  for (let i = 0; i < 420; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const w = 2 + Math.random() * 14;
    const h = 1 + Math.random() * 3;
    ctx.fillStyle = "rgba(128, 110, 88, 0.28)";
    ctx.fillRect(x, y, w, h);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  travertineTextureCache = tex;
  return tex;
}
