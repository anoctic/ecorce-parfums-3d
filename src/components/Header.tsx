"use client";

import React from "react";
import { ShoppingBag } from "lucide-react";
import { useStore } from "@/store/useStore";

export function Header() {
  const lang = useStore((s) => s.lang);
  const setLang = useStore((s) => s.setLang);
  const viewMode = useStore((s) => s.viewMode);
  const setViewMode = useStore((s) => s.setViewMode);
  const setMenuOpen = useStore((s) => s.setMenuOpen);
  const setBagOpen = useStore((s) => s.setBagOpen);
  const bag = useStore((s) => s.bag);

  const totalItems = bag.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 sm:px-6 md:px-10 py-3.5 md:py-5 pointer-events-none">
      {/* Left: EN / FR Pill */}
      <div className="pointer-events-auto flex items-center rounded-full border border-[#2b1416]/20 bg-[#f6f0ea]/85 backdrop-blur-sm p-0.5 sm:p-1 shadow-xs">
        <button
          onClick={() => setLang("en")}
          className={`px-2 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider transition-colors cursor-pointer ${
            lang === "en"
              ? "bg-[#6e1a1e] text-[#eee4da]"
              : "text-[#2b1416]/70 hover:text-[#2b1416]"
          }`}
        >
          EN
        </button>
        <button
          onClick={() => setLang("fr")}
          className={`px-2 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider transition-colors cursor-pointer ${
            lang === "fr"
              ? "bg-[#6e1a1e] text-[#eee4da]"
              : "text-[#2b1416]/70 hover:text-[#2b1416]"
          }`}
        >
          FR
        </button>
      </div>

      {/* Center: Brand Logo */}
      <button
        onClick={() => {
          if (viewMode === "product") {
            window.scrollTo({ top: 0, behavior: "instant" });
            setViewMode("home");
          }
        }}
        className="pointer-events-auto flex flex-col items-center group cursor-pointer"
        title="Return to Collection"
      >
        <svg
          width="18"
          height="22"
          viewBox="0 0 18 22"
          fill="none"
          className="mb-0.5 sm:mb-1 text-[#6e1a1e] transition-transform group-hover:scale-110 w-4 h-5 sm:w-[18px] sm:h-[22px]"
        >
          <rect
            x="6.5"
            y="1"
            width="5"
            height="3.5"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <rect
            x="3"
            y="6"
            width="12"
            height="14"
            rx="3.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="9" cy="13" r="2" fill="currentColor" />
        </svg>
        <span className="text-[11px] sm:text-[12px] tracking-[0.24em] sm:tracking-[0.26em] font-semibold text-[#6e1a1e]">
          ÉCORCE
        </span>
        <span className="font-serif-display italic text-[10px] sm:text-[11px] text-[#2b1416]/80 -mt-0.5">
          Parfums
        </span>
      </button>

      {/* Right: MENU pill + Bag icon */}
      <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2.5">
        <button
          onClick={() => setMenuOpen(true)}
          className="px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full border border-[#2b1416]/25 bg-[#f6f0ea]/85 backdrop-blur-sm text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] sm:tracking-[0.18em] text-[#2b1416] hover:border-[#6e1a1e] hover:text-[#6e1a1e] transition-colors cursor-pointer"
        >
          MENU
        </button>
        <button
          onClick={() => setBagOpen(true)}
          className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#6e1a1e] text-[#eee4da] flex items-center justify-center hover:bg-[#b3261e] transition-colors cursor-pointer shadow-sm"
          aria-label="Shopping Bag"
        >
          <ShoppingBag className="w-4 h-4" />
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#2b1416] text-[#eee4da] text-[9px] font-bold flex items-center justify-center">
            {totalItems}
          </span>
        </button>
      </div>
    </header>
  );
}
