"use client";

import { GraduationCap } from "lucide-react";
import { motion } from "motion/react";

export default function Education() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10">
      <p className="text-[10px] uppercase tracking-[0.4em] text-amber-300/60">
        04 — Education
      </p>

      <h1 className="mt-6 text-5xl font-semibold tracking-[-0.05em] md:text-8xl">
        Academic journey
      </h1>

      <div className="mt-16 border-l border-amber-300/15 pl-8 md:pl-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative"
        >
          <div className="absolute -left-[42px] top-1 h-3 w-3 rounded-full bg-amber-300 shadow-[0_0_25px_rgba(245,158,11,.5)] md:-left-[58px]" />

          <GraduationCap
            size={28}
            strokeWidth={1.2}
            className="text-amber-300/60"
          />

          <p className="mt-6 text-[9px] uppercase tracking-[0.3em] text-white/20">
            Computer Science
          </p>

          <h2 className="mt-3 text-3xl font-medium md:text-5xl">
            Computer Science & Engineering
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-white/35">
            Building a foundation in programming, software development,
            databases, algorithms, computer science fundamentals and modern
            technologies.
          </p>
        </motion.div>
      </div>
    </section>
  );
}