"use client";

import dynamic from "next/dynamic";
import { useStore } from "@/store/useStore";
import { Header } from "@/components/Header";
import { MenuOverlay } from "@/components/MenuOverlay";
import { BagDrawer } from "@/components/BagDrawer";
import { Preloader } from "@/components/Preloader";
import { HomeCarousel } from "@/components/HomeCarousel";
import { ProductExperience } from "@/components/ProductExperience";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

const UnifiedCanvas = dynamic(
  () =>
    import("@/components/three/UnifiedCanvas").then((m) => m.UnifiedCanvas),
  { ssr: false }
);

export default function Page() {
  const viewMode = useStore((s) => s.viewMode);

  return (
    <SmoothScrollProvider>
      <main className="relative min-h-screen w-full overflow-x-hidden">
        <Preloader />
        <Header />
        <MenuOverlay />
        <BagDrawer />

        {/* Single fixed WebGL canvas that never unmounts (bottles always on top of DOM text) */}
        <UnifiedCanvas />

        {viewMode === "home" ? <HomeCarousel /> : <ProductExperience />}
      </main>
    </SmoothScrollProvider>
  );
}
