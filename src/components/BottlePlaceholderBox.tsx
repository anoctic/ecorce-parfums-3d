"use client";

import React, { useEffect, useRef } from "react";
import {
  bottleRegistry,
  type BottlePlaceholder,
} from "./three/BottleRegistry";

export function BottlePlaceholderBox({
  id,
  pose,
  scaleMultiplier = 1,
  className = "",
}: {
  id: string;
  pose: BottlePlaceholder["pose"];
  scaleMultiplier?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    bottleRegistry.register({
      id,
      element: el,
      visible: true,
      pose,
      scaleMultiplier,
    });
    return () => bottleRegistry.unregister(id);
  }, [id, pose, scaleMultiplier]);

  return <div ref={ref} className={className} aria-hidden="true" />;
}
