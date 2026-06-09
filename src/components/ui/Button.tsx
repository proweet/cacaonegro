"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface ButtonProps {
  href: string;
  variant?: "primary" | "ghost";
  children: React.ReactNode;
}

export default function Button({ href, variant = "primary", children }: ButtonProps) {
  const base = "inline-flex h-12 px-8 items-center justify-center font-sans font-medium text-[13px] tracking-[0.1em] uppercase rounded-full transition-colors";
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring" as const, stiffness: 400, damping: 25 }}
    >
      <Link
        href={href}
        className={`${base} ${
          variant === "primary"
            ? "bg-oro text-negro hover:bg-oro/80"
            : "border border-oro/20 text-oro hover:border-oro"
        }`}
      >
        {children}
      </Link>
    </motion.div>
  );
}
