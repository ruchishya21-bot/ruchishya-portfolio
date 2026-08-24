"use client";

import { motion } from "motion/react";

type Section =
  | "about"
  | "skills"
  | "projects"
  | "education"
  | "certifications"
  | "contact"
  | null;

interface WorldHUDProps {
  activeSection: Section;
}

export default function WorldHUD({ activeSection }: WorldHUDProps) {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-30">
        {/* CURRENT SECTOR */}
        <div className="absolute right-6 top-24 hidden text-right lg:block">
          <p className="text-[7px] uppercase tracking-[0.3em] text-white/20">
            Current Sector
          </p>

          <p className="mt-2 text-[9px] uppercase tracking-[0.25em] text-amber-300/50">
            {activeSection ?? "HOME WORLD"}
          </p>
        </div>
      </div>

      {/* TOP SCAN LINE */}
      <motion.div
        animate={{ x: ["-100%", "100%"] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
        className="pointer-events-none fixed left-0 top-0 z-40 h-px w-1/3 bg-gradient-to-r from-transparent via-amber-300/30 to-transparent"
      />
    </>
  );
}