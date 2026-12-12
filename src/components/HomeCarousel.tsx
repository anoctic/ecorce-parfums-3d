"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { COPY, FRAGRANCES } from "@/data/fragrances";
import { useStore } from "@/store/useStore";

export function HomeCarousel() {
  const activeIndex = useStore((s) => s.activeIndex);
  const setActiveIndex = useStore((s) => s.setActiveIndex);
  const selectFragrance = useStore((s) => s.selectFragrance);
  const lang = useStore((s) => s.lang);
  const t = COPY[lang];

  const [targetIndex, setTargetIndex] = useState(activeIndex);
  const targetRef = useRef(activeIndex);
  const dragRef = useRef({ active: false, startX: 0, startIndex: 0, moved: 0 });
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100, show: false });

  const clampedIndex = Math.max(
    0,
    Math.min(FRAGRANCES.length - 1, Math.round(activeIndex))
  );
  const activeFragrance = FRAGRANCES[clampedIndex];

  // Smoothly interpolate activeIndex toward targetRef
  useEffect(() => {
    let raf = 0;
    const step = () => {
      const curr = useStore.getState().activeIndex;
      const diff = targetRef.current - curr;
      if (Math.abs(diff) > 0.001) {
        setActiveIndex(curr + diff * 0.14);
      } else if (curr !== targetRef.current) {
        setActiveIndex(targetRef.current);
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [setActiveIndex]);

  const goTo = (idx: number) => {
    const next = Math.max(0, Math.min(FRAGRANCES.length - 1, idx));
    targetRef.current = next;
    setTargetIndex(next);
  };

  // Keyboard ← → navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goTo(Math.round(targetRef.current) + 1);
      if (e.key === "ArrowLeft") goTo(Math.round(targetRef.current) - 1);
      if (e.key === "Enter") {
        selectFragrance(FRAGRANCES[Math.round(targetRef.current)], true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectFragrance]);

  // Wheel navigation
  const wheelTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const handleWheel = (e: React.WheelEvent) => {
    const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    const next = Math.max(
      0,
      Math.min(FRAGRANCES.length - 1, targetRef.current + delta * 0.0022)
    );
    targetRef.current = next;
    setTargetIndex(Math.round(next));

    if (wheelTimeout.current) clearTimeout(wheelTimeout.current);
    wheelTimeout.current = setTimeout(() => {
      goTo(Math.round(targetRef.current));
    }, 160);
  };

  const allNotes = [
    ...activeFragrance.topNotes,
    ...activeFragrance.heartNotes,
    ...activeFragrance.baseNotes,
  ]
    .map((n) => n.toUpperCase())
    .join(" · ");

  // 16-point star seal path matching screenshot 01
  const starPoints = (() => {
    const cx = 500;
    const cy = 500;
    const outer = 475;
    const inner = 375;
    const spikes = 16;
    let d = "";
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outer : inner;
      const angle = (i * Math.PI) / spikes - Math.PI / 2;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      d += `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)} `;
    }
    return d + "Z";
  })();

  return (
    <section
      onWheel={handleWheel}
      onPointerDown={(e) => {
        dragRef.current = {
          active: true,
          startX: e.clientX,
          startIndex: targetRef.current,
          moved: 0,
        };
      }}
      onPointerMove={(e) => {
        if (e.pointerType === "mouse") {
          setCursorPos({ x: e.clientX, y: e.clientY, show: true });
        }
        if (!dragRef.current.active) return;
        const dx = e.clientX - dragRef.current.startX;
        dragRef.current.moved = Math.abs(dx);
        const next = Math.max(
          0,
          Math.min(
            FRAGRANCES.length - 1,
            dragRef.current.startIndex - dx * 0.0055
          )
        );
        targetRef.current = next;
        setTargetIndex(Math.round(next));
      }}
      onPointerUp={() => {
        if (!dragRef.current.active) return;
        dragRef.current.active = false;
        goTo(Math.round(targetRef.current));
      }}
      onPointerLeave={() => {
        setCursorPos((c) => ({ ...c, show: false }));
        if (dragRef.current.active) {
          dragRef.current.active = false;
          goTo(Math.round(targetRef.current));
        }
      }}
      className="relative w-screen h-[100dvh] overflow-hidden paper-grain select-none touch-none transition-colors duration-700"
      style={{ backgroundColor: activeFragrance.moodBg }}
    >
      {/* Floating [View] cursor pill (desktop mouse only) */}
      {cursorPos.show && (
        <div
          className="hidden md:block fixed z-40 pointer-events-none px-3.5 py-1 rounded-full bg-[#2b1416] text-[#eee4da] text-[10px] tracking-[0.2em] uppercase shadow-md transition-opacity"
          style={{
            left: cursorPos.x + 16,
            top: cursorPos.y - 12,
          }}
        >
          {t.viewPill}
        </div>
      )}

      {/* Left editorial copy + 10 progress dashes */}
      <div className="absolute top-20 sm:top-28 left-4 sm:left-6 md:left-10 z-20 max-w-[240px] sm:max-w-xs">
        <p className="text-[9px] sm:text-[10px] tracking-[0.24em] uppercase text-[#6e1a1e] font-semibold mb-1.5 sm:mb-2">
          {t.collection}
        </p>
        <h2 className="font-serif-display text-base sm:text-lg md:text-xl leading-snug text-[#2b1416]">
          {t.heroLead1}
          <br />
          {t.heroLead2}{" "}
          <span className="italic text-[#b3261e]">{t.heroLeadItalic}</span>
        </h2>

        {/* 10 Dashes */}
        <div className="flex items-center gap-1 sm:gap-1.5 mt-3 sm:mt-4">
          {FRAGRANCES.map((f, idx) => (
            <button
              key={f.id}
              onClick={(e) => {
                e.stopPropagation();
                goTo(idx);
              }}
              aria-label={`Select ${f.name}`}
              className={`h-[2.5px] transition-all cursor-pointer ${
                idx === clampedIndex
                  ? "w-6 bg-[#b3261e]"
                  : "w-3 bg-[#2b1416]/25 hover:bg-[#2b1416]/60"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Right location & hint */}
      <div className="hidden md:block absolute top-28 right-10 z-20 text-right">
        <p className="text-[10px] tracking-[0.24em] uppercase text-[#6e1a1e] font-semibold mb-1.5">
          GRASSE — FRANCE
        </p>
        <p className="text-xs text-[#2b1416]/60">{t.scrollHint}</p>
      </div>

      {/* Giant Oxblood Star Seal at bottom center (matching screenshot 01) */}
      <div className="absolute left-1/2 -translate-x-1/2 -bottom-[42vw] sm:-bottom-[36vw] md:-bottom-[27vw] w-[138vw] sm:w-[112vw] md:w-[68vw] aspect-square z-10 pointer-events-none">
        <svg viewBox="0 0 1000 1000" className="w-full h-full drop-shadow-2xl">
          <defs>
            <path
              id="manifestoCircle"
              d="M 500, 500 m -310, 0 a 310,310 0 1,1 620,0 a 310,310 0 1,1 -620,0"
            />
            <path
              id="notesCircle"
              d="M 500, 500 m -225, 0 a 225,225 0 1,1 450,0 a 225,225 0 1,1 -450,0"
            />
          </defs>

          {/* Star Seal Body */}
          <path
            d={starPoints}
            fill={activeFragrance.sealColor}
            stroke="#c9a04e"
            strokeWidth="2.5"
            className="transition-colors duration-700"
          />

          {/* Inner concentric gold rings */}
          <circle
            cx="500"
            cy="500"
            r="260"
            fill="none"
            stroke="#c9a04e"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <circle
            cx="500"
            cy="500"
            r="205"
            fill="none"
            stroke="#c9a04e"
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeDasharray="3 9"
          />

          {/* Rotating Manifesto Text */}
          <g className="animate-slow-spin" style={{ transformOrigin: "500px 500px" }}>
            <text
              fill="#eee4da"
              fillOpacity="0.92"
              fontSize="30"
              fontWeight="600"
              letterSpacing="0.18em"
              className="font-serif-display"
            >
              <textPath href="#manifestoCircle" startOffset="0%">
                WE MACERATE · WE WAIT · WE REMEMBER · WE DISTILL · WE MACERATE · WE WAIT ·
              </textPath>
            </text>
          </g>

          {/* Counter-rotating active fragrance notes */}
          <g
            className="animate-slow-spin-reverse"
            style={{ transformOrigin: "500px 500px" }}
          >
            <text
              fill="#c9a04e"
              fontSize="12"
              fontWeight="600"
              letterSpacing="0.24em"
            >
              <textPath href="#notesCircle" startOffset="0%">
                {allNotes} · {allNotes} ·
              </textPath>
            </text>
          </g>
        </svg>
      </div>

      {/* Center clickable hitbox over the active 3D bottle */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          if (dragRef.current.moved < 8) {
            selectFragrance(activeFragrance, true);
          }
        }}
        aria-label={`Open ${activeFragrance.name}`}
        className="absolute left-1/2 top-[43%] -translate-x-1/2 -translate-y-1/2 z-35 w-52 h-72 cursor-pointer bg-transparent"
      />

      {/* Bottom Center Seal Typography + Controls */}
      <div className="absolute bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center text-center text-[#eee4da] w-full max-w-lg px-4">
        <span className="text-[10px] sm:text-[11px] tracking-[0.26em] text-[#c9a04e] mb-1">
          N° {activeFragrance.number} / 10
        </span>
        <h1 className="font-serif-display italic text-3xl sm:text-4xl md:text-5xl text-white drop-shadow-sm">
          {activeFragrance.name}
        </h1>
        <p className="text-[9px] sm:text-[10px] tracking-[0.24em] uppercase text-[#eee4da]/80 mt-1 sm:mt-1.5 mb-3.5 sm:mb-5">
          {lang === "fr" ? activeFragrance.familyFr : activeFragrance.family}
        </p>

        <div className="flex items-center gap-6">
          <button
            onClick={(e) => {
              e.stopPropagation();
              goTo(targetIndex - 1);
            }}
            disabled={clampedIndex === 0}
            className="w-9 h-9 rounded-full border border-[#eee4da]/30 flex items-center justify-center hover:border-[#c9a04e] hover:text-[#c9a04e] disabled:opacity-30 transition-colors cursor-pointer"
            aria-label="Previous fragrance"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              selectFragrance(activeFragrance, true);
            }}
            className="text-[10px] tracking-[0.26em] uppercase font-semibold hover:text-[#c9a04e] transition-colors cursor-pointer"
          >
            {t.scrollToDiscover}
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              goTo(targetIndex + 1);
            }}
            disabled={clampedIndex === FRAGRANCES.length - 1}
            className="w-9 h-9 rounded-full border border-[#eee4da]/30 flex items-center justify-center hover:border-[#c9a04e] hover:text-[#c9a04e] disabled:opacity-30 transition-colors cursor-pointer"
            aria-label="Next fragrance"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
