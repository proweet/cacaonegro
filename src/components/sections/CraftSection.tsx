"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { EASINGS } from "@/lib/constants";

const imageVar = {
  hidden: { opacity: 0, x: 120 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: "spring" as const, stiffness: 60, damping: 16, mass: 1 },
  },
};

const textContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.25, delayChildren: 0.15 },
  },
};

const textBlock = {
  hidden: { opacity: 0, clipPath: "inset(0 0 100% 0)" },
  visible: {
    opacity: 1,
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 0.8, ease: EASINGS.easeInOutCubic },
  },
};

export default function CraftSection() {
  return (
    <section id="craft" className="relative py-32 px-6 md:px-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Text — left */}
        <motion.div
          variants={textContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-15%" }}
        >
          <motion.h2
            variants={textBlock}
            className="font-serif font-bold text-[clamp(2rem,3.5vw,3rem)] text-oro mb-8"
          >
            Eight hands. Every bar signed.
          </motion.h2>

          <motion.p
            variants={textBlock}
            className="font-sans text-[17px] leading-relaxed text-pergamino/80"
          >
            Marble tables from Boyacá. Copper kettles from Medellín.
            Bogotá molds. Every bar initialed by the hand that pulled it.
          </motion.p>

          <motion.p
            variants={textBlock}
            className="font-sans text-[14px] italic text-oro/50 mt-6 tracking-wider"
          >
            8 hands. 1 signature.
          </motion.p>
        </motion.div>

        {/* Image — right */}
        <motion.div
          className="relative aspect-[4/3] overflow-hidden"
          variants={imageVar}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-15%" }}
        >
          <Image
            src="/images/craft-hands.png"
            alt="Artisan hand spreading tempered chocolate on Colombian marble with copper spatula"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-l from-negro/30 via-transparent to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
