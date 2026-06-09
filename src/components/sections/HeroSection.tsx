"use client";

import { motion } from "framer-motion";
import { BRAND } from "@/lib/constants";
import { EASINGS } from "@/lib/constants";

const container = {
  animate: {
    transition: { staggerChildren: 0.18, delayChildren: 0.3 },
  },
};

const item = {
  initial: { opacity: 0, y: 40 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASINGS.easeOutQuad },
  },
};

const brandMark = {
  initial: { opacity: 0, scale: 0.85 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.2, ease: EASINGS.easeOutBack },
  },
};

export default function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/hero-cacao-pod.png')",
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-negro/60 via-negro/30 to-negro/80" />

      {/* Content */}
      <motion.div
        className="relative z-20 flex flex-col items-center text-center px-6"
        variants={container}
        initial="initial"
        animate="animate"
      >
        {/* Brand mark — cacao pod silhouette */}
        <motion.div variants={brandMark} className="mb-8">
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            fill="none"
            className="text-oro"
          >
            <ellipse cx="24" cy="26" rx="12" ry="16" stroke="currentColor" strokeWidth="1.5" />
            <path d="M18 18 Q24 8 30 18" stroke="currentColor" strokeWidth="1.5" />
            <line x1="24" y1="18" x2="24" y2="10" stroke="currentColor" strokeWidth="1" />
          </svg>
        </motion.div>

        <motion.h1
          variants={item}
          className="font-serif font-black text-[clamp(3rem,8vw,7rem)] text-oro tracking-[-0.02em] leading-none"
        >
          {BRAND.name}
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 font-sans font-medium text-[13px] tracking-[0.15em] uppercase text-pergamino/80"
        >
          Colombia. Single Origin. Nothing Else.
        </motion.p>

        <motion.p
          variants={item}
          className="mt-4 font-serif text-[15px] italic text-oro/60"
        >
          {BRAND.oneSentence}
        </motion.p>
      </motion.div>
    </section>
  );
}
