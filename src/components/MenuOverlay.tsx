"use client";

import React from "react";
import { X, ArrowUpRight } from "lucide-react";
import { FRAGRANCES } from "@/data/fragrances";
import { useStore } from "@/store/useStore";

export function MenuOverlay() {
  const isMenuOpen = useStore((s) => s.isMenuOpen);
  const setMenuOpen = useStore((s) => s.setMenuOpen);
  const selectFragrance = useStore((s) => s.selectFragrance);
  const setViewMode = useStore((s) => s.setViewMode);
  const lang = useStore((s) => s.lang);

  if (!isMenuOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#2b1416] text-[#eee4da] flex flex-col justify-between p-6 md:p-12 overflow-y-auto">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] tracking-[0.24em] text-[#c9a04e] uppercase">
            MAISON DE PARFUM · GRASSE
          </span>
          <h2 className="font-serif-display italic text-2xl mt-1">
            Écorce — Collection N°1
          </h2>
        </div>
        <button
          onClick={() => setMenuOpen(false)}
          className="w-11 h-11 rounded-full border border-[#eee4da]/25 flex items-center justify-center hover:bg-[#eee4da] hover:text-[#2b1416] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 my-10 max-w-5xl">
        {FRAGRANCES.map((f) => (
          <button
            key={f.id}
            onClick={() => {
              selectFragrance(f, true);
              setMenuOpen(false);
              window.scrollTo({ top: 0, behavior: "instant" });
            }}
            className="group flex items-baseline justify-between border-b border-[#eee4da]/12 py-3 text-left hover:border-[#c9a04e] transition-colors cursor-pointer"
          >
            <div className="flex items-baseline gap-4">
              <span className="text-xs font-mono text-[#c9a04e]">
                N° {f.number}
              </span>
              <span className="font-serif-display text-2xl md:text-3xl group-hover:italic group-hover:text-[#eee4da] transition-all">
                {f.name}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#eee4da]/60 group-hover:text-[#c9a04e]">
              <span>{lang === "fr" ? f.familyFr : f.family}</span>
              <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#eee4da]/15 pt-6 text-xs tracking-widest uppercase text-[#eee4da]/60">
        <button
          onClick={() => {
            setViewMode("home");
            setMenuOpen(false);
          }}
          className="hover:text-[#c9a04e] cursor-pointer"
        >
          ← Carousel Home
        </button>
        <span>14 Rue Jean Ossola · 06130 Grasse, France</span>
        <span>UI Study · Dummy Commerce</span>
      </div>
    </div>
  );
}
