"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { TEMPERING_STOPS, TEMPERING_POSITIONS } from "@/lib/constants";

export default function TemperingArc() {
  const { scrollYProgress } = useScroll();

  const bg = useTransform(
    scrollYProgress,
    TEMPERING_POSITIONS as unknown as number[],
    TEMPERING_STOPS as unknown as string[]
  );

  return (
    <motion.div
      className="tempering-arc"
      style={{ background: bg }}
      aria-hidden="true"
    />
  );
}
