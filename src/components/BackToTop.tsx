"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function BackToTop() {
  const { scrollYProgress } = useScroll();

  const opacity = useTransform(scrollYProgress, [0.12, 0.16], [0, 1]);
  const scale = useTransform(scrollYProgress, [0.12, 0.16], [0.6, 1]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.button
      className="fixed bottom-8 right-8 z-50 w-11 h-11 flex items-center justify-center bg-tierra/80 hover:bg-oro/20 border border-oro/30 transition-colors"
      style={{ opacity, scale, willChange: "transform" }}
      onClick={scrollToTop}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      aria-label="Back to top"
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        className="text-oro"
      >
        <path
          d="M7 2L7 12M7 2L3 6M7 2L11 6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </motion.button>
  );
}
