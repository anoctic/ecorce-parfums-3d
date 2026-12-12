"use client";

import { create } from "zustand";
import { FRAGRANCES, type Fragrance } from "@/data/fragrances";

export interface BagItem {
  fragrance: Fragrance;
  size: "50ml" | "100ml";
  quantity: number;
}

interface EcorceState {
  lang: "en" | "fr";
  setLang: (lang: "en" | "fr") => void;

  preloaderDone: boolean;
  setPreloaderDone: (done: boolean) => void;

  viewMode: "home" | "product";
  setViewMode: (mode: "home" | "product") => void;

  // Continuous carousel index (e.g. 7.0 = Cuir Brûlé)
  activeIndex: number;
  setActiveIndex: (index: number) => void;

  selectedFragrance: Fragrance;
  selectFragrance: (fragrance: Fragrance, openProduct?: boolean) => void;

  isMenuOpen: boolean;
  setMenuOpen: (open: boolean) => void;

  isBagOpen: boolean;
  setBagOpen: (open: boolean) => void;

  bag: BagItem[];
  addToBag: (fragrance: Fragrance, size?: "50ml" | "100ml") => void;
  removeFromBag: (id: string, size: "50ml" | "100ml") => void;
  clearBag: () => void;

  // Scroll progress across product page (0..1)
  productScrollProgress: number;
  setProductScrollProgress: (p: number) => void;

  // Scroll velocity for marquee skew
  scrollVelocity: number;
  setScrollVelocity: (v: number) => void;
}

export const useStore = create<EcorceState>((set) => ({
  lang: "en",
  setLang: (lang) => set({ lang }),

  preloaderDone: false,
  setPreloaderDone: (preloaderDone) => set({ preloaderDone }),

  viewMode: "home",
  setViewMode: (viewMode) => set({ viewMode }),

  // Start on N°08 Cuir Brûlé (index 7) just like screenshot 01
  activeIndex: 7,
  setActiveIndex: (activeIndex) => set({ activeIndex }),

  selectedFragrance: FRAGRANCES[7],
  selectFragrance: (fragrance, openProduct = true) =>
    set({
      selectedFragrance: fragrance,
      activeIndex: FRAGRANCES.findIndex((f) => f.id === fragrance.id),
      viewMode: openProduct ? "product" : "home",
    }),

  isMenuOpen: false,
  setMenuOpen: (isMenuOpen) => set({ isMenuOpen }),

  isBagOpen: false,
  setBagOpen: (isBagOpen) => set({ isBagOpen }),

  bag: [],
  addToBag: (fragrance, size = "100ml") =>
    set((state) => {
      const existing = state.bag.find(
        (item) => item.fragrance.id === fragrance.id && item.size === size
      );
      if (existing) {
        return {
          bag: state.bag.map((item) =>
            item.fragrance.id === fragrance.id && item.size === size
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
          isBagOpen: true,
        };
      }
      return {
        bag: [...state.bag, { fragrance, size, quantity: 1 }],
        isBagOpen: true,
      };
    }),
  removeFromBag: (id, size) =>
    set((state) => ({
      bag: state.bag.filter(
        (item) => !(item.fragrance.id === id && item.size === size)
      ),
    })),
  clearBag: () => set({ bag: [] }),

  productScrollProgress: 0,
  setProductScrollProgress: (productScrollProgress) =>
    set({ productScrollProgress }),

  scrollVelocity: 0,
  setScrollVelocity: (scrollVelocity) => set({ scrollVelocity }),
}));
