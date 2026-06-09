"use client";

import { motion } from "framer-motion";
import { BRAND, EASINGS } from "@/lib/constants";

const sectionVar = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8, ease: EASINGS.easeOutQuad },
  },
};

const innerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const child = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASINGS.easeOutQuad },
  },
};

export default function CtaSection() {
  return (
    <section id="cta" className="relative py-40 px-6 bg-negro">
      <motion.div
        className="relative z-10 max-w-md mx-auto text-center"
        variants={sectionVar}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%", amount: 0.2 }}
      >
        <motion.div
          variants={innerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2
            variants={child}
            className="font-serif font-black text-[clamp(2.5rem,4vw,4rem)] text-white leading-none"
          >
            Taste the mountain.
          </motion.h2>

          <motion.p
            variants={child}
            className="mt-6 font-sans text-[18px] text-white/60 leading-relaxed"
          >
            Four bars. One origin. Sierra Nevada to your door.
          </motion.p>

          <motion.div variants={child} className="mt-10 mb-10">
            <div className="w-12 h-px bg-oro mx-auto" />
          </motion.div>

          <motion.div variants={child}>
            <motion.a
              href="#"
              className="inline-flex items-center justify-center h-14 px-10 rounded-full bg-oro text-negro font-sans font-bold text-[14px] tracking-[0.1em] uppercase"
              whileHover={{
                scale: 1.03,
                backgroundColor: "#D4B36E",
                transition: { type: "spring" as const, stiffness: 400, damping: 25, mass: 0.5 },
              }}
              whileTap={{
                scale: 0.97,
                transition: { type: "spring" as const, stiffness: 600, damping: 15, mass: 0.3 },
              }}
              style={{ willChange: "transform" }}
            >
              Shop the Bars
            </motion.a>
          </motion.div>

          <motion.p
            variants={child}
            className="mt-6 font-sans text-[12px] text-white/30 tracking-wider"
          >
            Free shipping on orders over $60.
          </motion.p>

          <motion.p
            variants={child}
            className="mt-20 font-sans text-[11px] text-white/20 tracking-wider"
          >
            {BRAND.name} · {BRAND.location} · {BRAND.email}
          </motion.p>
        </motion.div>
      </motion.div>
    </section>
  );
}
