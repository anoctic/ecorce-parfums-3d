"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useStore } from "@/store/useStore";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const viewMode = useStore((s) => s.viewMode);
  const setScrollVelocity = useStore((s) => s.setScrollVelocity);

  useEffect(() => {
    if (viewMode !== "product") {
      setScrollVelocity(0);
      return;
    }

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", (e: { velocity: number }) => {
      ScrollTrigger.update();
      setScrollVelocity(e.velocity);
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [viewMode, setScrollVelocity]);

  return <>{children}</>;
}
