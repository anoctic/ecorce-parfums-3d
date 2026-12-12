"use client";

import React, { useEffect, useRef, useState } from "react";
import { COPY } from "@/data/fragrances";
import { useStore } from "@/store/useStore";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
}

export function Preloader() {
  const preloaderDone = useStore((s) => s.preloaderDone);
  const setPreloaderDone = useStore((s) => s.setPreloaderDone);
  const lang = useStore((s) => s.lang);
  const t = COPY[lang];

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0);
  const [blooming, setBlooming] = useState(false);
  const pressingRef = useRef(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const particlesRef = useRef<Particle[]>([]);
  const progressRef = useRef(0);

  useEffect(() => {
    if (preloaderDone) return;
    pointerRef.current = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let rafId = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (pressingRef.current && progressRef.current < 100) {
        progressRef.current = Math.min(100, progressRef.current + 1.45);
        setProgress(Math.round(progressRef.current));

        // Emit mist particles from nozzle
        for (let i = 0; i < 6; i++) {
          const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.1;
          const speed = 2.5 + Math.random() * 5.5;
          particlesRef.current.push({
            x: pointerRef.current.x,
            y: pointerRef.current.y - 36,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: 10 + Math.random() * 26,
            alpha: 0.45,
            life: 0,
            maxLife: 40 + Math.random() * 35,
          });
        }

        if (progressRef.current >= 100) {
          setBlooming(true);
          setTimeout(() => setPreloaderDone(true), 520);
        }
      }

      // Advect mist particles
      particlesRef.current = particlesRef.current.filter((p) => p.life < p.maxLife);
      for (const p of particlesRef.current) {
        p.life++;
        p.x += p.vx + Math.sin(p.life * 0.12) * 0.6;
        p.y += p.vy;
        p.vx *= 0.97;
        p.vy *= 0.97;
        p.size += 0.7;

        const fade = 1 - p.life / p.maxLife;
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
        grad.addColorStop(0, `rgba(238, 228, 218, ${p.alpha * fade})`);
        grad.addColorStop(1, "rgba(238, 228, 218, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [preloaderDone, setPreloaderDone]);

  if (preloaderDone) return null;

  const circumference = 2 * Math.PI * 42;
  const strokeOffset = circumference - (progress / 100) * circumference;

  return (
    <div
      onPointerDown={(e) => {
        pressingRef.current = true;
        pointerRef.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerMove={(e) => {
        pointerRef.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerUp={() => {
        pressingRef.current = false;
      }}
      onPointerLeave={() => {
        pressingRef.current = false;
      }}
      className={`fixed inset-0 z-50 bg-[#2b1416] text-[#eee4da] select-none flex flex-col items-center justify-center transition-all duration-500 cursor-crosshair ${
        blooming ? "bg-[#f6f0ea] opacity-0 scale-105" : "opacity-100"
      }`}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
      />

      <div className="relative z-10 flex flex-col items-center text-center pointer-events-none">
        <span className="text-[11px] tracking-[0.28em] text-[#c9a04e] mb-6">
          MAISON DE PARFUM · GRASSE
        </span>

        {/* Bottle silhouette + spray ring */}
        <div className="relative w-32 h-32 flex items-center justify-center mb-6">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="42"
              stroke="rgba(238,228,218,0.16)"
              strokeWidth="1.5"
              fill="none"
            />
            <circle
              cx="50"
              cy="50"
              r="42"
              stroke="#c9a04e"
              strokeWidth="2"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={strokeOffset}
              className="transition-all duration-75"
            />
          </svg>
          <svg
            width="36"
            height="46"
            viewBox="0 0 36 46"
            fill="none"
            className="absolute text-[#eee4da]"
          >
            <circle cx="18" cy="8" r="5" fill="#c9a04e" />
            <rect x="14" y="13" width="8" height="4" fill="#eee4da" />
            <rect
              x="7"
              y="18"
              width="22"
              height="24"
              rx="6"
              stroke="#eee4da"
              strokeWidth="1.8"
            />
            <rect
              x="11"
              y="24"
              width="14"
              height="12"
              rx="2"
              fill="rgba(201,160,78,0.3)"
            />
          </svg>
        </div>

        <h1 className="font-serif-display text-4xl md:text-5xl tracking-[0.18em] mb-2">
          ÉCORCE
        </h1>
        <p className="font-serif-display italic text-lg text-[#eee4da]/75 mb-8">
          Ten extraits distilled from bark, resin &amp; skin.
        </p>

        <div className="px-6 py-2.5 rounded-full border border-[#eee4da]/30 text-[11px] tracking-[0.22em] uppercase">
          {t.holdToSpray} · {progress}%
        </div>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          setBlooming(true);
          setTimeout(() => setPreloaderDone(true), 350);
        }}
        className="relative z-20 mt-10 text-[11px] tracking-[0.2em] uppercase text-[#eee4da]/55 hover:text-[#c9a04e] underline underline-offset-4 cursor-pointer"
      >
        {t.enterMaison} →
      </button>
    </div>
  );
}
