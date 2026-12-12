"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, Check, Copy, Sparkles } from "lucide-react";
import {
  CAMPAIGN_PHOTOS,
  COPY,
  FRAGRANCES,
  type CampaignCategory,
} from "@/data/fragrances";
import { useStore } from "@/store/useStore";
import { BottlePlaceholderBox } from "./BottlePlaceholderBox";

gsap.registerPlugin(ScrollTrigger);

export function ProductExperience() {
  const fragrance = useStore((s) => s.selectedFragrance);
  const selectFragrance = useStore((s) => s.selectFragrance);
  const setViewMode = useStore((s) => s.setViewMode);
  const addToBag = useStore((s) => s.addToBag);
  const lang = useStore((s) => s.lang);
  const scrollVelocity = useStore((s) => s.scrollVelocity);
  const setProductScrollProgress = useStore(
    (s) => s.setProductScrollProgress
  );

  const t = COPY[lang];

  const [size, setSize] = useState<"50ml" | "100ml">("100ml");
  const [tunnelProgress, setTunnelProgress] = useState(42);
  const [activeMovement, setActiveMovement] = useState<"TOP" | "HEART" | "BASE">("HEART");
  const [photoFilter, setPhotoFilter] = useState<CampaignCategory>("ALL");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Draggable arcs state
  const [extraitOffset, setExtraitOffset] = useState(0);
  const extraitDrag = useRef({ active: false, startX: 0, startOffset: 0, moved: 0 });

  const [photoOffset, setPhotoOffset] = useState(0);
  const photoDrag = useRef({ active: false, startX: 0, startOffset: 0, moved: 0, vel: 0 });

  const tunnelRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const ctaCanvasRef = useRef<HTMLCanvasElement>(null);
  const ctaParticles = useRef<
    { x: number; y: number; vx: number; vy: number; r: number; a: number }[]
  >([]);

  // ScrollTrigger for overall progress & tunnel counter
  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          setProductScrollProgress(self.progress);
        },
      });

      if (tunnelRef.current) {
        ScrollTrigger.create({
          trigger: tunnelRef.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            setTunnelProgress(Math.round(self.progress * 100));
          },
        });
      }

      // Story words stagger reveal
      gsap.utils.toArray<HTMLElement>(".story-word").forEach((el, idx) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0.15 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            delay: (idx % 6) * 0.04,
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, [fragrance.id, setProductScrollProgress]);

  // Footer mist canvas
  useEffect(() => {
    const canvas = ctaCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let raf = 0;

    const resize = () => {
      if (!canvas.parentElement) return;
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctaParticles.current = ctaParticles.current.filter((p) => p.a > 0.01);
      for (const p of ctaParticles.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.r += 0.35;
        p.a *= 0.96;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, `rgba(201, 160, 78, ${p.a * 0.45})`);
        g.addColorStop(1, "rgba(201, 160, 78, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const otherExtraits = useMemo(
    () => FRAGRANCES.filter((f) => f.id !== fragrance.id),
    [fragrance.id]
  );

  // Put "YOURS" dock in the middle (index 4 of 9) like screenshot 03
  const arcSlots = useMemo(() => {
    const left = otherExtraits.slice(0, 4);
    const right = otherExtraits.slice(4);
    return [...left, { isDock: true as const }, ...right];
  }, [otherExtraits]);

  const filteredPhotos = useMemo(() => {
    if (photoFilter === "ALL") return CAMPAIGN_PHOTOS;
    return CAMPAIGN_PHOTOS.filter((p) => p.category === photoFilter);
  }, [photoFilter]);

  const allNotes = [
    ...fragrance.topNotes,
    ...fragrance.heartNotes,
    ...fragrance.baseNotes,
  ];
  const allNotesRingText = allNotes.map((n) => n.toUpperCase()).join(" · ");

  const tunnelWords = [
    ...allNotes.map((n) => n.toUpperCase()),
    fragrance.name.toUpperCase(),
    "EXTRAIT",
    "GRASSE",
  ];

  const skewDeg = Math.max(-8, Math.min(8, scrollVelocity * 0.35));

  return (
    <div
      className="relative w-full text-[#2b1416] paper-grain"
      style={{ backgroundColor: fragrance.moodBg }}
    >
      {/* ============================================================
          SECTION 1: PRODUCT HERO (Screenshot 02)
      ============================================================ */}
      <section className="relative min-h-[100dvh] w-full overflow-hidden flex flex-col justify-between px-5 sm:px-6 md:px-12 pt-24 md:pt-28 pb-6 md:pb-8 bg-gradient-to-br from-[#eadbc9] via-[#f5ece1] to-[#e4d3be]">
        {/* Swaying Leaf Shadows */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-25">
          <svg
            viewBox="0 0 800 600"
            className="w-full h-full animate-leaf-sway blur-[6px]"
          >
            <g fill="#5c4033">
              <ellipse cx="140" cy="120" rx="110" ry="38" transform="rotate(-24 140 120)" />
              <ellipse cx="260" cy="70" rx="95" ry="32" transform="rotate(15 260 70)" />
              <ellipse cx="90" cy="240" rx="120" ry="42" transform="rotate(8 90 240)" />
              <ellipse cx="640" cy="140" rx="130" ry="40" transform="rotate(-32 640 140)" />
              <ellipse cx="720" cy="280" rx="110" ry="36" transform="rotate(20 720 280)" />
              <ellipse cx="600" cy="390" rx="120" ry="38" transform="rotate(-14 600 390)" />
            </g>
          </svg>
        </div>

        {/* Floating Campaign Polaroids in Right Lane (never overlapping bottle) */}
        <div className="hidden lg:block pointer-events-none absolute right-14 top-24 z-10 space-y-5">
          <div className="w-40 bg-white p-2 pb-3 shadow-lg rotate-6 rounded-xs">
            <img
              src={CAMPAIGN_PHOTOS[1].imageUrl}
              alt={CAMPAIGN_PHOTOS[1].title}
              className="w-full h-36 object-cover"
            />
            <div className="flex items-center justify-between mt-2 text-[9px] text-[#2b1416]/70">
              <span className="font-serif-display italic">
                N° 02 · {CAMPAIGN_PHOTOS[1].title}
              </span>
              <span className="tracking-widest uppercase">CAMPAIGN</span>
            </div>
          </div>
          <div className="w-44 bg-white p-2 pb-3 shadow-lg -rotate-2 -translate-x-10 rounded-xs">
            <img
              src={CAMPAIGN_PHOTOS[5].imageUrl}
              alt={CAMPAIGN_PHOTOS[5].title}
              className="w-full h-40 object-cover"
            />
            <div className="flex items-center justify-between mt-2 text-[9px] text-[#2b1416]/70">
              <span className="font-serif-display italic">
                N° 06 · {CAMPAIGN_PHOTOS[5].title}
              </span>
              <span className="tracking-widest uppercase">NIGHT</span>
            </div>
          </div>
        </div>

        {/* Main Hero Grid */}
        <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8 my-auto">
          {/* Left Editorial Title Lockup (below bottle on mobile) */}
          <div className="order-2 lg:order-1 lg:col-span-5 space-y-4 md:space-y-5">
            <button
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "instant" });
                setViewMode("home");
              }}
              className="inline-flex items-center gap-2 text-[10px] tracking-[0.22em] uppercase text-[#6e1a1e] hover:text-[#b3261e] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {t.backToCarousel}
            </button>

            <div className="relative">
              <div className="flex items-start gap-2 sm:gap-3">
                <h1 className="font-condensed text-5xl sm:text-7xl md:text-[7.5rem] leading-[0.82] tracking-tight text-[#6e1a1e] uppercase">
                  {fragrance.nameLine1}
                </h1>
                <span className="text-[11px] sm:text-xs font-mono text-[#2b1416]/70 pt-1 sm:pt-2">
                  N°{fragrance.number}
                </span>
              </div>
              <p className="font-serif-display italic font-bold text-4xl sm:text-6xl md:text-[6.2rem] leading-[0.88] text-[#b3261e] -mt-1 sm:-mt-2">
                {fragrance.nameLine2}
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <span className="w-10 h-[1px] bg-[#2b1416]/40" />
              <span className="text-[10px] tracking-[0.26em] uppercase text-[#2b1416]/80 font-semibold">
                {lang === "fr" ? fragrance.familyFr : fragrance.family}
              </span>
            </div>

            <div>
              <p className="font-serif-display italic text-2xl md:text-3xl text-[#2b1416]">
                {lang === "fr" ? fragrance.taglineFr : fragrance.tagline}
              </p>
              <p className="text-sm text-[#2b1416]/75 mt-2 max-w-sm leading-relaxed">
                {lang === "fr" ? fragrance.descriptionFr : fragrance.description}
              </p>
            </div>

            {/* Stamp Seal + Composed In */}
            <div className="flex items-center gap-4 pt-2">
              <div className="w-16 h-16 rounded-full border border-dashed border-[#6e1a1e]/50 flex items-center justify-center relative">
                <div className="w-10 h-10 rounded-full bg-[#6e1a1e] text-[#eee4da] flex items-center justify-center font-serif-display text-xs font-bold">
                  {fragrance.number}
                </div>
              </div>
              <div>
                <p className="text-[9px] tracking-[0.26em] uppercase text-[#6e1a1e] font-semibold">
                  {t.composedIn}
                </p>
                <p className="font-serif-display text-lg">
                  Grasse — <span className="italic text-[#b3261e]">France</span>
                </p>
                <p className="text-[11px] text-[#2b1416]/70">
                  {fragrance.topNotes[0]} ♦ {fragrance.heartNotes[0]} ♦{" "}
                  {fragrance.baseNotes[0]}
                </p>
              </div>
            </div>

            {/* Size & Add to Bag */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <div className="flex rounded-full border border-[#2b1416]/25 p-1 bg-[#f6f0ea]/70">
                {(["50ml", "100ml"] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold tracking-wider transition-colors cursor-pointer ${
                      size === s
                        ? "bg-[#2b1416] text-[#eee4da]"
                        : "text-[#2b1416]/70"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <button
                onClick={() => addToBag(fragrance, size)}
                className="px-7 py-3 rounded-full bg-[#6e1a1e] text-[#eee4da] text-[11px] font-semibold tracking-[0.22em] uppercase hover:bg-[#b3261e] transition-colors cursor-pointer shadow-md"
              >
                {t.addToBag} — €{" "}
                {size === "50ml" ? fragrance.price50ml : fragrance.price100ml}
              </button>
            </div>
          </div>

          {/* Center Bottle Placeholder (on top on mobile) */}
          <div className="order-1 lg:order-2 lg:col-span-4 flex items-center justify-center">
            <BottlePlaceholderBox
              id="hero-bottle"
              pose="hero"
              scaleMultiplier={isMobile ? 0.92 : 1.15}
              className="w-48 h-60 sm:w-64 sm:h-80 md:w-80 md:h-96"
            />
          </div>

          <div className="hidden lg:block lg:order-3 lg:col-span-3" />
        </div>

        {/* Bottom Metadata Bar */}
        <div className="relative z-20 flex items-center justify-between text-[10px] tracking-[0.26em] uppercase text-[#2b1416]/75 pt-4">
          <span>N° {fragrance.number} / 10</span>
          <span>EXTRAIT — {fragrance.concentration}</span>
        </div>
      </section>

      {/* ============================================================
          SECTION 2: STORY & VELOCITY MARQUEE
      ============================================================ */}
      <section
        ref={storyRef}
        className="relative py-20 md:py-36 px-5 sm:px-6 md:px-12 overflow-hidden border-t border-[#2b1416]/10"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-6 space-y-4 md:space-y-6">
            <span className="text-[10px] tracking-[0.28em] uppercase text-[#6e1a1e] font-semibold">
              THE STORY · N°{fragrance.number}
            </span>
            <p className="font-serif-display text-2xl sm:text-3xl md:text-4xl leading-snug text-[#2b1416]">
              {(lang === "fr" ? fragrance.storyFr : fragrance.story)
                .split(" ")
                .map((word, idx) => (
                  <span
                    key={idx}
                    className="story-word inline-block mr-2"
                  >
                    {word}
                  </span>
                ))}
            </p>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6 flex justify-center">
            <BottlePlaceholderBox
              id="story-bottle"
              pose="story"
              scaleMultiplier={isMobile ? 0.9 : 1.1}
              className="w-48 h-64 sm:w-60 sm:h-80"
            />
          </div>
        </div>

        {/* Velocity-reactive leaning marquee */}
        <div
          className="mt-20 border-y border-[#2b1416]/15 py-4 overflow-hidden transition-transform duration-150"
          style={{ transform: `skewX(${skewDeg}deg)` }}
        >
          <div className="animate-marquee whitespace-nowrap font-serif-display italic text-2xl md:text-3xl text-[#6e1a1e]/85">
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i} className="mx-6">
                ♦ {fragrance.name} ♦ {fragrance.concentration} Extrait de Parfum ♦
                Macerated in Grasse ♦ {fragrance.family}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 3: OTHER EXTRAITS (Screenshot 03)
      ============================================================ */}
      <section className="relative py-16 md:py-32 overflow-hidden">
        <div className="px-5 sm:px-6 md:px-12 flex flex-wrap items-end justify-between gap-4 mb-8 md:mb-12">
          <div className="flex items-baseline gap-3 sm:gap-4">
            <h2 className="font-condensed text-4xl sm:text-6xl md:text-8xl leading-none text-[#6e1a1e] uppercase">
              {t.otherExtraits1}
            </h2>
            <span className="font-serif-display italic font-bold text-4xl sm:text-6xl md:text-8xl leading-none text-[#b3261e]">
              {t.otherExtraits2}
            </span>
          </div>

          <button
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "instant" });
              setViewMode("home");
            }}
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase text-[#2b1416] hover:text-[#b3261e] border-b border-[#2b1416]/30 pb-1 cursor-pointer"
          >
            {t.viewWholeCollection} <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Draggable Perspective Arc */}
        <div
          onPointerDown={(e) => {
            extraitDrag.current = {
              active: true,
              startX: e.clientX,
              startOffset: extraitOffset,
              moved: 0,
            };
          }}
          onPointerMove={(e) => {
            if (!extraitDrag.current.active) return;
            const dx = e.clientX - extraitDrag.current.startX;
            extraitDrag.current.moved = Math.abs(dx);
            setExtraitOffset(
              Math.max(-3.5, Math.min(3.5, extraitDrag.current.startOffset + dx * 0.004))
            );
          }}
          onPointerUp={() => {
            extraitDrag.current.active = false;
          }}
          onPointerLeave={() => {
            extraitDrag.current.active = false;
          }}
          className="relative h-[360px] sm:h-[420px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none touch-pan-y overflow-hidden"
        >
          {arcSlots.map((slot, i) => {
            const centerIndex = 4;
            const d = i - centerIndex + extraitOffset;
            const x = d * (isMobile ? 190 : 245);
            const y = Math.pow(d, 2) * (isMobile ? 7 : 10);
            const rotY = -d * 9;
            const scale = Math.max(0.72, 1 - Math.abs(d) * 0.06);

            if ("isDock" in slot) {
              return (
                <div
                  key="dock"
                  style={{
                    transform: `translate3d(${x}px, ${y}px, 0) perspective(1000px) rotateY(${rotY}deg) scale(${scale})`,
                  }}
                  className="absolute w-44 h-64 sm:w-52 sm:h-72 rounded-sm border border-dashed border-[#2b1416]/40 bg-[#f6f0ea]/60 p-3 sm:p-4 flex flex-col justify-between transition-transform duration-150"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#2b1416]/70">
                    <span>N° {fragrance.number}</span>
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: fragrance.dotColor }}
                    />
                  </div>
                  <BottlePlaceholderBox
                    id="dock-bottle"
                    pose="dock"
                    scaleMultiplier={0.78}
                    className="w-full h-40"
                  />
                  <div className="text-center">
                    <span className="text-[9px] tracking-[0.26em] uppercase text-[#2b1416]/55 block mb-1">
                      {t.yours}
                    </span>
                    <p className="font-serif-display italic text-lg">
                      {fragrance.name}
                    </p>
                    <p className="text-[10px] text-[#2b1416]/55">
                      {t.wearingNow}
                    </p>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={slot.id}
                onClick={() => {
                  if (extraitDrag.current.moved < 8) {
                    selectFragrance(slot, true);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
                style={{
                  transform: `translate3d(${x}px, ${y}px, 0) perspective(1000px) rotateY(${rotY}deg) scale(${scale})`,
                }}
                className="absolute w-48 h-72 sm:w-56 sm:h-80 rounded-sm bg-[#e7d6c6] border border-[#2b1416]/10 p-3 sm:p-4 flex flex-col justify-between shadow-md hover:shadow-xl transition-all duration-150 cursor-pointer"
              >
                <div className="flex items-center justify-between text-[10px] font-mono text-[#2b1416]/75">
                  <span>N° {slot.number}</span>
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: slot.dotColor }}
                  />
                </div>

                {/* Stylized mini bottle preview */}
                <div className="flex-1 flex items-center justify-center">
                  <div className="relative flex flex-col items-center">
                    <div
                      className="w-7 h-6 rounded-sm mb-0.5"
                      style={{
                        backgroundColor:
                          slot.capStyle === "woodSphere"
                            ? "#6d4c37"
                            : slot.capStyle === "travertineBlock"
                            ? "#dfd2bf"
                            : slot.capStyle === "whiteSquare"
                            ? "#f2ede4"
                            : "#1b1414",
                        borderRadius:
                          slot.capStyle === "woodSphere" ? "9999px" : "2px",
                      }}
                    />
                    <div className="w-4 h-1.5 bg-[#c9a04e]" />
                    <div
                      className="w-20 h-24 rounded-lg border border-white/60 shadow-inner flex items-center justify-center p-2"
                      style={{
                        background: `linear-gradient(135deg, ${slot.liquidColor}dd, ${slot.liquidColor}88)`,
                      }}
                    >
                      <div
                        className="w-full py-1.5 px-1 text-center text-[8px] font-serif-display italic shadow-xs"
                        style={{
                          backgroundColor: slot.labelBg,
                          color: slot.labelText,
                        }}
                      >
                        {slot.name}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-end justify-between pt-2">
                  <div>
                    <p className="font-serif-display text-lg leading-tight">
                      {slot.name}
                    </p>
                    <p className="text-[10px] text-[#2b1416]/60">
                      {lang === "fr" ? slot.familyFr : slot.family}
                    </p>
                  </div>
                  <span className="text-[10px] font-mono text-[#2b1416]/70">
                    from € {slot.price100ml}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Curved bottom marquee */}
        <div className="mt-6 overflow-hidden border-t border-[#2b1416]/10 pt-4">
          <div className="animate-marquee whitespace-nowrap font-serif-display italic text-lg text-[#6e1a1e]/85">
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i} className="mx-4">
                Grasse ♦ Ten extraits ♦ Distilled from bark, resin &amp; skin ♦
                Maison de parfum — Grasse ♦
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 4: INTO THE SCENT — 3D WORD TUNNEL (Screenshot 04)
      ============================================================ */}
      <section
        ref={tunnelRef}
        className="relative h-[140vh] md:h-[165vh] w-full overflow-hidden"
      >
        <div className="sticky top-0 h-[100dvh] w-full flex items-center justify-center overflow-hidden">
          {/* Concentric rings */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {[220, 380, 560, 760, 980].map((sizePx) => (
              <div
                key={sizePx}
                className="absolute rounded-full border border-[#2b1416]/10"
                style={{ width: sizePx, height: sizePx }}
              />
            ))}
          </div>

          {/* Floating Tunnel Words */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {tunnelWords.map((word, idx) => {
              const angle = (idx / tunnelWords.length) * Math.PI * 2;
              const phase = ((tunnelProgress / 100 + idx * 0.14) % 1);
              const radius = (isMobile ? 55 : 90) + phase * (isMobile ? 185 : 420);
              const x = Math.cos(angle) * radius * (isMobile ? 0.95 : 1.35);
              const y = Math.sin(angle) * radius * (isMobile ? 0.85 : 0.72);
              const scale = (isMobile ? 0.45 : 0.55) + phase * (isMobile ? 0.75 : 1.35);
              const opacity = phase < 0.15 ? phase * 6 : phase > 0.85 ? (1 - phase) * 6 : 1;

              return (
                <span
                  key={`${word}-${idx}`}
                  style={{
                    transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
                    opacity,
                  }}
                  className="absolute font-condensed italic text-3xl sm:text-4xl md:text-6xl text-[#6e1a1e] tracking-tight"
                >
                  {word}
                </span>
              );
            })}

            {/* Two floating polaroids in tunnel */}
            <div
              style={{
                transform: `translate3d(${-160 - tunnelProgress * 0.9}px, ${
                  -60 + tunnelProgress * 0.4
                }px, 0) rotate(-6deg)`,
              }}
              className="hidden md:block absolute w-28 bg-white p-1.5 shadow-lg"
            >
              <img
                src={CAMPAIGN_PHOTOS[6].imageUrl}
                alt="Skin"
                className="w-full h-24 object-cover"
              />
            </div>
            <div
              style={{
                transform: `translate3d(${140 + tunnelProgress * 0.9}px, ${
                  -140 - tunnelProgress * 0.3
                }px, 0) rotate(8deg)`,
              }}
              className="hidden md:block absolute w-32 bg-white p-1.5 shadow-lg"
            >
              <img
                src={CAMPAIGN_PHOTOS[5].imageUrl}
                alt="Silk"
                className="w-full h-28 object-cover"
              />
            </div>
          </div>

          {/* Center Bottle flying through tunnel */}
          <BottlePlaceholderBox
            id="tunnel-bottle"
            pose="tunnel"
            scaleMultiplier={1.15}
            className="w-56 h-80 z-20"
          />

          {/* Bottom status bar */}
          <div className="absolute bottom-8 left-6 md:left-12 text-[10px] tracking-[0.26em] uppercase text-[#6e1a1e] font-semibold">
            {t.intoTheScent}
          </div>
          <div className="absolute bottom-8 right-6 md:right-12 font-serif-display text-3xl text-[#6e1a1e]">
            {String(tunnelProgress).padStart(3, "0")}{" "}
            <span className="text-sm text-[#2b1416]/55">/ 100</span>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 5: THE COMPOSITION (Screenshot 05)
      ============================================================ */}
      <section className="relative min-h-screen py-16 md:py-24 px-5 sm:px-6 md:px-12 flex flex-col justify-between overflow-hidden">
        {/* Header */}
        <div className="max-w-xl">
          <p className="text-[10px] tracking-[0.28em] uppercase text-[#6e1a1e] font-semibold mb-2">
            {t.theComposition}
          </p>
          <h2 className="font-condensed text-4xl sm:text-5xl md:text-6xl leading-[0.88] text-[#2b1416] uppercase">
            {t.threeMovements1}
          </h2>
          <p className="font-serif-display italic font-bold text-3xl sm:text-4xl md:text-5xl text-[#b3261e]">
            {t.threeMovements2}
          </p>
        </div>

        {/* Center Orbit + Notes */}
        <div className="relative my-8 md:my-12 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
          {/* Left: Top Notes */}
          <div className="order-2 lg:order-1 lg:col-span-3 space-y-3">
            <div className="flex items-center gap-2 text-[10px] tracking-[0.24em] uppercase text-[#6e1a1e] font-semibold">
              <span className="font-serif-display">I</span>
              <span>{t.topNotes}</span>
            </div>
            <div className="h-[1px] bg-[#2b1416]/20" />
            <div className="font-serif-display italic text-2xl sm:text-3xl leading-snug space-y-0.5">
              {fragrance.topNotes.map((n) => (
                <p key={n}>{n}</p>
              ))}
            </div>
            <p className="text-xs text-[#2b1416]/55">{t.topTiming}</p>

            {/* Polaroid in left lane */}
            <div className="hidden lg:block w-36 bg-white p-1.5 pb-2.5 shadow-md rotate-2 mt-6">
              <img
                src={CAMPAIGN_PHOTOS[6].imageUrl}
                alt={CAMPAIGN_PHOTOS[6].title}
                className="w-full h-28 object-cover"
              />
              <p className="font-serif-display italic text-[10px] mt-1.5">
                N° 07 · {CAMPAIGN_PHOTOS[6].title}
              </p>
            </div>
          </div>

          {/* Center: Bottle + Rotating Circular Note Ring */}
          <div className="order-1 lg:order-2 lg:col-span-6 relative flex items-center justify-center py-4 md:py-8">
            <svg
              viewBox="0 0 500 500"
              className="w-[270px] h-[270px] sm:w-[360px] sm:h-[360px] md:w-[460px] md:h-[460px] animate-slow-spin pointer-events-none"
            >
              <defs>
                <path
                  id="compOrbit"
                  d="M 250, 250 m -205, 0 a 205,205 0 1,1 410,0 a 205,205 0 1,1 -410,0"
                />
              </defs>
              <circle
                cx="250"
                cy="250"
                r="180"
                fill="none"
                stroke="#6e1a1e"
                strokeOpacity="0.22"
                strokeDasharray="3 6"
              />
              <text
                fill="#6e1a1e"
                fontSize="11"
                fontWeight="600"
                letterSpacing="0.34em"
              >
                <textPath href="#compOrbit" startOffset="0%">
                  {allNotesRingText} · {allNotesRingText} ·
                </textPath>
              </text>
            </svg>

            <BottlePlaceholderBox
              id="composition-bottle"
              pose="composition"
              scaleMultiplier={isMobile ? 0.92 : 1.15}
              className="absolute w-40 h-56 sm:w-52 sm:h-72"
            />
          </div>

          {/* Right: Heart & Base Notes */}
          <div className="order-3 lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-6 lg:space-y-10 text-left lg:text-right">
            <div className="space-y-2">
              <div className="flex items-center lg:justify-end gap-2 text-[10px] tracking-[0.24em] uppercase text-[#6e1a1e] font-semibold">
                <span className="font-serif-display">II</span>
                <span>{t.heartNotes}</span>
              </div>
              <div className="h-[1px] bg-[#2b1416]/20" />
              <div className="font-serif-display italic text-2xl sm:text-3xl leading-snug">
                {fragrance.heartNotes.map((n) => (
                  <p key={n}>{n}</p>
                ))}
              </div>
              <p className="text-xs text-[#2b1416]/55">{t.heartTiming}</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center lg:justify-end gap-2 text-[10px] tracking-[0.24em] uppercase text-[#6e1a1e] font-semibold">
                <span className="font-serif-display">III</span>
                <span>{t.baseNotes}</span>
              </div>
              <div className="h-[1px] bg-[#2b1416]/20" />
              <div className="font-serif-display italic text-2xl sm:text-3xl leading-snug">
                {fragrance.baseNotes.map((n) => (
                  <p key={n}>{n}</p>
                ))}
              </div>
              <p className="text-xs text-[#2b1416]/55">{t.baseTiming}</p>
            </div>
          </div>
        </div>

        {/* Bottom Movement Tabs */}
        <div className="max-w-md mx-auto w-full">
          <div className="flex items-center justify-between text-[10px] tracking-[0.26em] uppercase mb-2">
            {(["TOP", "HEART", "BASE"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setActiveMovement(m)}
                className={`cursor-pointer transition-colors ${
                  activeMovement === m
                    ? "text-[#6e1a1e] font-bold"
                    : "text-[#2b1416]/45"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
          <div className="h-[2px] bg-[#2b1416]/15 relative">
            <div
              className="h-full bg-[#6e1a1e] transition-all duration-300"
              style={{
                width: "33.33%",
                marginLeft:
                  activeMovement === "TOP"
                    ? "0%"
                    : activeMovement === "HEART"
                    ? "33.33%"
                    : "66.66%",
              }}
            />
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 6: WORN & WANTED (Screenshot 06)
      ============================================================ */}
      <section className="relative py-16 md:py-24 overflow-hidden border-t border-[#2b1416]/10">
        <div className="px-5 sm:px-6 md:px-12 flex flex-wrap items-end justify-between gap-4 md:gap-6 mb-8 md:mb-12">
          <div className="flex items-baseline gap-3 sm:gap-4">
            <h2 className="font-condensed text-4xl sm:text-6xl md:text-8xl leading-none text-[#2b1416] uppercase">
              {t.wornAndWanted1}
            </h2>
            <span className="font-serif-display italic font-bold text-4xl sm:text-6xl md:text-8xl leading-none text-[#b3261e]">
              &amp; {t.wornAndWanted2}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["ALL", "ATELIER", "CAMPAIGN", "NIGHT", "SKIN"] as const).map(
              (cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setPhotoFilter(cat);
                    setPhotoOffset(0);
                  }}
                  className={`px-4 py-1.5 rounded-full text-[10px] tracking-[0.2em] uppercase border transition-colors cursor-pointer ${
                    photoFilter === cat
                      ? "bg-[#6e1a1e] text-[#eee4da] border-[#6e1a1e]"
                      : "border-[#2b1416]/25 text-[#2b1416]/75 hover:border-[#6e1a1e]"
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>
        </div>

        {/* Draggable Photo Arc */}
        <div
          onPointerDown={(e) => {
            photoDrag.current = {
              active: true,
              startX: e.clientX,
              startOffset: photoOffset,
              moved: 0,
              vel: 0,
            };
          }}
          onPointerMove={(e) => {
            if (!photoDrag.current.active) return;
            const dx = e.clientX - photoDrag.current.startX;
            photoDrag.current.moved = Math.abs(dx);
            setPhotoOffset(
              Math.max(-3, Math.min(3, photoDrag.current.startOffset + dx * 0.004))
            );
          }}
          onPointerUp={() => {
            photoDrag.current.active = false;
          }}
          onPointerLeave={() => {
            photoDrag.current.active = false;
          }}
          className="relative h-[360px] sm:h-[420px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none touch-pan-y overflow-hidden"
        >
          {filteredPhotos.map((photo, idx) => {
            const center = (filteredPhotos.length - 1) / 2;
            const d = idx - center + photoOffset;
            const x = d * (isMobile ? 190 : 240);
            const y = Math.pow(d, 2) * (isMobile ? 6 : 8);
            const rotY = -d * 10;
            const scale = Math.max(0.76, 1 - Math.abs(d) * 0.05);

            return (
              <div
                key={photo.id}
                style={{
                  transform: `translate3d(${x}px, ${y}px, 0) perspective(1000px) rotateY(${rotY}deg) scale(${scale})`,
                }}
                className="absolute w-48 h-68 sm:w-56 sm:h-80 rounded-sm overflow-hidden shadow-xl transition-transform duration-150 group"
              >
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 text-[#eee4da]">
                  <span className="text-[9px] tracking-[0.24em] uppercase text-[#c9a04e] block">
                    {photo.category}
                  </span>
                  <p className="font-serif-display italic text-xl">
                    {photo.title}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Marquee */}
        <div className="mt-8 overflow-hidden">
          <div className="animate-marquee whitespace-nowrap font-serif-display italic text-lg text-[#6e1a1e]/85">
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i} className="mx-4">
                ♦ Worn on skin ♦ Shot in Grasse ♦ Campaign N°1 ♦ Rouge &amp; oxblood ♦
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 7: CONTACT CTA & GIANT WORDMARK FOOTER
      ============================================================ */}
      <footer
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          ctaParticles.current.push({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            vx: (Math.random() - 0.5) * 1.4,
            vy: -0.6 - Math.random() * 1.2,
            r: 12 + Math.random() * 18,
            a: 0.65,
          });
        }}
        className="relative bg-[#2b1416] text-[#eee4da] pt-24 pb-8 px-6 md:px-12 overflow-hidden"
      >
        <canvas
          ref={ctaCanvasRef}
          className="absolute inset-0 pointer-events-none"
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <p className="text-[10px] tracking-[0.28em] uppercase text-[#c9a04e]">
            {t.contactEyebrow}
          </p>
          <div className="flex items-baseline justify-center gap-4">
            <h2 className="font-condensed text-6xl md:text-8xl uppercase leading-none">
              {t.contactTitle1}
            </h2>
            <span className="font-serif-display italic text-6xl md:text-8xl text-[#b3261e]">
              {t.contactTitle2}
            </span>
          </div>

          {/* Magnetic Orb CTA */}
          <div className="pt-4 flex flex-col items-center gap-4">
            <button
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const parentRect =
                  e.currentTarget.closest("footer")!.getBoundingClientRect();
                for (let i = 0; i < 24; i++) {
                  const angle = (i / 24) * Math.PI * 2;
                  ctaParticles.current.push({
                    x: rect.left - parentRect.left + rect.width / 2,
                    y: rect.top - parentRect.top + rect.height / 2,
                    vx: Math.cos(angle) * (1.5 + Math.random() * 2.5),
                    vy: Math.sin(angle) * (1.5 + Math.random() * 2.5),
                    r: 16 + Math.random() * 20,
                    a: 0.9,
                  });
                }
                navigator.clipboard?.writeText("bonjour@ecorce-parfums.fr");
                setCopiedEmail(true);
                setTimeout(() => setCopiedEmail(false), 2500);
              }}
              className="group relative w-36 h-36 rounded-full bg-[#6e1a1e] hover:bg-[#b3261e] text-[#eee4da] flex flex-col items-center justify-center gap-1.5 shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer border border-[#c9a04e]/40"
            >
              {copiedEmail ? (
                <Check className="w-5 h-5 text-[#c9a04e]" />
              ) : (
                <Sparkles className="w-5 h-5 text-[#c9a04e]" />
              )}
              <span className="text-[10px] tracking-[0.2em] uppercase font-semibold px-3">
                {copiedEmail ? t.emailCopied : t.copyEmail}
              </span>
            </button>

            <button
              onClick={() => {
                navigator.clipboard?.writeText("bonjour@ecorce-parfums.fr");
                setCopiedEmail(true);
                setTimeout(() => setCopiedEmail(false), 2500);
              }}
              className="inline-flex items-center gap-2 text-sm text-[#eee4da]/75 hover:text-[#c9a04e] cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              bonjour@ecorce-parfums.fr
            </button>
          </div>
        </div>

        {/* Giant Wordmark Footer */}
        <div className="relative z-10 mt-20 border-t border-[#eee4da]/12 pt-8 flex flex-col items-center">
          <div className="font-serif-display text-[17vw] leading-[0.82] tracking-tight text-[#eee4da]/12 select-none">
            ÉCORCE
          </div>
          <div className="w-full flex flex-wrap items-center justify-between gap-4 text-[10px] tracking-[0.22em] uppercase text-[#eee4da]/50 mt-6">
            <span>© ÉCORCE · MAISON DE PARFUM · GRASSE</span>
            <span>UI SHOWCASE · DUMMY COMMERCE</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
