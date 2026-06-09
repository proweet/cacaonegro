"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { EASINGS } from "@/lib/constants";

const headline = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: EASINGS.easeOutQuad },
  },
};

const bodyContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const bodyLine = {
  hidden: { opacity: 0, clipPath: "inset(0 100% 0 0)" },
  visible: {
    opacity: 1,
    clipPath: "inset(0 0% 0 0)",
    transition: { duration: 0.5, ease: EASINGS.easeInOutCubic },
  },
};

const imageVar = {
  hidden: { opacity: 0, x: 80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: EASINGS.easeOutQuad, delay: 0.3 },
  },
};

const ORIGIN_LINES = [
  "Arhuaco families hand-select pods at 1,200 meters.",
  "Volcanic soil. 6-day fermentation in cedar boxes",
  "under banana leaves. Raised-bed drying.",
];

export default function OriginSection() {
  return (
    <section id="origin" className="relative py-32 px-6 md:px-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Text */}
        <div>
          <motion.h2
            className="font-serif font-bold text-[clamp(2rem,3.5vw,3rem)] text-oro mb-8"
            variants={headline}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-20%" }}
          >
            Arhuaco hands. Volcanic soil. Cedar.
          </motion.h2>

          <motion.div
            variants={bodyContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-20%" }}
          >
            {ORIGIN_LINES.map((line, i) => (
              <motion.p
                key={i}
                variants={bodyLine}
                className="font-sans text-[17px] leading-relaxed text-pergamino/80 mb-2"
              >
                {line}
              </motion.p>
            ))}
            <motion.p
              variants={bodyLine}
              className="font-sans text-[14px] italic text-oro/50 mt-6 tracking-wider"
            >
              6 days. 1,200 meters. 8 families.
            </motion.p>
          </motion.div>
        </div>

        {/* Image */}
        <motion.div
          className="relative aspect-[3/4] overflow-hidden"
          variants={imageVar}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-20%" }}
        >
          <Image
            src="/images/origin-canopy.png"
            alt="Colombian cocoa tree canopy in the Sierra Nevada de Santa Marta at dawn"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-negro/60 via-transparent to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
