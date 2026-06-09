"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { BARS, EASINGS } from "@/lib/constants";

const gridContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const cardScroll = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASINGS.easeOutQuad },
  },
};

export default function TastingSection() {
  return (
    <section id="tasting" className="relative py-32 px-6 md:px-16">
      <motion.div
        className="text-center mb-20"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.7, ease: EASINGS.easeOutQuad }}
      >
        <h2 className="font-serif font-bold text-[clamp(2rem,3.5vw,3rem)] text-oro">
          Four bars. One mountain.
        </h2>
        <p className="mt-3 font-sans text-[14px] italic text-oro/50 tracking-wider">
          Once per harvest.
        </p>
      </motion.div>

      <motion.div
        className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        variants={gridContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
      >
        {BARS.map((bar, i) => (
          <motion.div
            key={bar.name}
            className="group relative bg-fermento border border-oro/10 hover:border-oro/40 transition-colors duration-500"
            variants={cardScroll}
            whileHover={{
              y: -6,
              boxShadow: "0px 20px 60px rgba(200,164,92,0.08)",
              transition: { type: "spring" as const, stiffness: 80, damping: 20, mass: 0.8 },
            }}
            style={{ boxShadow: "0px 4px 16px rgba(0,0,0,0.4)" }}
          >
            <div className="h-[2px] bg-gradient-to-r from-transparent via-oro/40 to-transparent" />

            <div className="aspect-[4/5] relative overflow-hidden">
              <Image
                src={i === 0 ? "/images/tasting-bar-78.png" : "/images/tasting-bars-four.png"}
                alt={`CACAO NEGRO ${bar.name} dark chocolate bar`}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-fermento via-fermento/20 to-transparent" />
            </div>

            <div className="p-6">
              <h3 className="font-serif font-black text-4xl text-oro tracking-tight">
                {bar.name}
              </h3>
              <p className="mt-1 font-sans text-[11px] tracking-[0.12em] uppercase text-pergamino/40">
                {bar.origin}
              </p>

              <div className="my-4 h-px bg-gradient-to-r from-oro/20 to-transparent" />

              <div className="space-y-1.5">
                {bar.notes.map((note) => (
                  <p key={note} className="font-serif text-[14px] italic text-pergamino/60 leading-snug">
                    {note}
                  </p>
                ))}
              </div>

              {"limited" in bar && bar.limited && (
                <p className="mt-4 pt-3 border-t border-oro/10 font-sans text-[11px] italic text-oro/50 tracking-wider">
                  {bar.limited}
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
