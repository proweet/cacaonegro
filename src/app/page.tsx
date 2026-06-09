"use client";

import TemperingArc from "@/components/TemperingArc";
import Nav from "@/components/Nav";
import HeroSection from "@/components/sections/HeroSection";
import OriginSection from "@/components/sections/OriginSection";
import ProcessSection from "@/components/sections/ProcessSection";
import TastingSection from "@/components/sections/TastingSection";
import CraftSection from "@/components/sections/CraftSection";
import CtaSection from "@/components/sections/CtaSection";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  return (
    <>
      <TemperingArc />
      <div className="content-layer">
        <Nav />
        <main>
          <HeroSection />
          <OriginSection />
          <ProcessSection />
          <TastingSection />
          <CraftSection />
          <CtaSection />
        </main>
        <BackToTop />
      </div>
    </>
  );
}
