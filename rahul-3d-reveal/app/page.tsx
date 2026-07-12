"use client";

import { useRef } from "react";
import { HeroSection } from "@/components/HeroSection";
import { ContentSections } from "@/components/ContentSections";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  // Hero is one viewport tall; scroll progress through that height drives the
  // tile-dissolve handoff into the portfolio content below.
  useScrollProgress(typeof window !== "undefined" ? window.innerHeight : 800);

  return (
    <main>
      <div ref={heroRef}>
        <HeroSection />
      </div>
      <ContentSections />
    </main>
  );
}
