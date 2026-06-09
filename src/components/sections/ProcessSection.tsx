"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { PROCESS_STEPS, EASINGS } from "@/lib/constants";

const bgImages = [
  "/images/process-roast.png",
  "/images/process-winnow.png",
  "/images/process-temper.png",
];

const innerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const numVar = {
  hidden: { opacity: 0, clipPath: "inset(0 0 100% 0)" },
  visible: {
    opacity: 1,
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 0.4, ease: EASINGS.easeInOutCubic },
  },
};

const titleVar = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASINGS.easeOutQuad },
  },
};

const bodyVar = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASINGS.easeOutQuad },
  },
};

function StepPanel({
  step,
  bgImage,
  index,
}: {
  step: (typeof PROCESS_STEPS)[number];
  bgImage: string;
  index: number;
}) {
  const { scrollYProgress } = useScroll();
  // Subtle parallax — image scales 1.0 → 1.05 as you scroll through the panel
  const sectionStart = 0.25 + index * 0.15;
  const sectionEnd = sectionStart + 0.1;
  const imgScale = useTransform(scrollYProgress, [sectionStart, sectionEnd], [1.0, 1.05]);

  return (
    <motion.div
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
    >
      {/* BG image with parallax scale */}
      <motion.div className="absolute inset-0 z-0" style={{ scale: imgScale }}>
        <Image
          src={bgImage}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          unoptimized
          priority={index === 0}
        />
      </motion.div>

      {/* Dark overlay */}
      <div className="absolute inset-0 z-10 bg-negro/55" />

      {/* Content */}
      <motion.div
        className="relative z-20 max-w-xl mx-auto px-6 text-center"
        variants={innerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.span
          variants={numVar}
          className="block font-sans text-[11px] font-medium tracking-[0.2em] uppercase text-oro mb-6"
        >
          {step.num}
        </motion.span>

        <motion.h3
          variants={titleVar}
          className="font-serif font-bold text-[clamp(2.5rem,5vw,4rem)] text-oro mb-4"
        >
          {step.title}
        </motion.h3>

        <motion.p
          variants={bodyVar}
          className="font-sans text-[13px] tracking-[0.12em] uppercase text-pergamino/60 mb-6"
        >
          {step.time}
        </motion.p>

        <motion.p
          variants={bodyVar}
          className="font-sans text-[18px] text-pergamino/80 italic leading-relaxed"
        >
          {step.body}
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

export default function ProcessSection() {
  return (
    <section id="process">
      {/* Section header */}
      <div className="pt-32 pb-16 text-center px-6">
        <motion.h2
          className="font-serif font-bold text-[clamp(2rem,3.5vw,3rem)] text-oro"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASINGS.easeOutQuad }}
        >
          Three decisions. Nothing else.
        </motion.h2>
        <motion.p
          className="mt-3 font-sans text-[14px] italic text-oro/50 tracking-wider"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          22 minutes. One gust. 31.5°C.
        </motion.p>
      </div>

      {/* Step panels */}
      {PROCESS_STEPS.map((step, i) => (
        <StepPanel key={step.num} step={step} bgImage={bgImages[i]} index={i} />
      ))}
    </section>
  );
}
