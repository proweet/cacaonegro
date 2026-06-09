"use client";

import { motion } from "framer-motion";

interface SectionLabelProps { number: string; }

export default function SectionLabel({ number }: SectionLabelProps) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="inline-block text-[10px] font-medium tracking-[0.18em] text-oro uppercase mb-4"
    >
      ({number})
    </motion.span>
  );
}
