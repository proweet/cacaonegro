"use client";

import { useState, useRef } from "react";
import { motion, useScroll, useMotionValueEvent, useTransform } from "framer-motion";
import { NAV_LINKS, BRAND, EASINGS } from "@/lib/constants";

export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const direction = latest - lastScrollY.current;
    if (latest < 100) {
      setHidden(false);
    } else if (direction > 10 && !hidden) {
      setHidden(true);
    } else if (direction < -10 && hidden) {
      setHidden(false);
    }
    lastScrollY.current = latest;
  });

  const bgOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 0.92]);
  const bgColor = useTransform(
    scrollYProgress,
    [0, 0.1],
    ["rgba(15,10,7,0)", "rgba(15,10,7,0.92)"]
  );

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
      style={{ background: bgColor }}
      animate={hidden ? "hidden" : "visible"}
      variants={{
        visible: {
          y: 0,
          opacity: 1,
          transition: { duration: 0.35, ease: EASINGS.easeOutQuad },
        },
        hidden: {
          y: "-100%",
          opacity: 0,
          transition: { duration: 0.25, ease: EASINGS.easeInCubic },
        },
      }}
      initial={{ y: -20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1, transition: { duration: 0.6, ease: EASINGS.easeOutQuad, delay: 0.5 } }}
      viewport={{ once: true }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <a
          href="#"
          className="font-serif font-bold text-[15px] tracking-[-0.02em] text-oro"
        >
          {BRAND.name}
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-[12px] font-medium tracking-[0.1em] uppercase text-pergamino/60 hover:text-oro transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
