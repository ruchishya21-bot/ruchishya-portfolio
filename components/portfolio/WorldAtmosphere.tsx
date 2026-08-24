"use client";

import { motion } from "motion/react";

const particles = Array.from({ length: 70 }, (_, i) => ({
  id: i,
  left: `${(i * 37.7) % 100}%`,
  top: `${(i * 61.3) % 100}%`,
  size: i % 9 === 0 ? 3 : i % 4 === 0 ? 2 : 1,
  delay: (i % 12) * 0.35,
  duration: 3 + (i % 6) * 0.8,
}));

export default function WorldAtmosphere() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050403]">
      {/* =========================================================
          BASE NIGHT-GOLD ATMOSPHERE
      ========================================================= */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(180,130,45,0.13),transparent_30%),radial-gradient(circle_at_15%_20%,rgba(75,50,20,0.18),transparent_32%),radial-gradient(circle_at_85%_70%,rgba(55,35,15,0.16),transparent_35%)]" />

      {/* Deep amber center glow */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.25, 0.4, 0.25],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-1/2 top-[42%] h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/[0.055] blur-[130px]"
      />

      {/* Warm left atmosphere */}
      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, -25, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-[15%] top-[15%] h-[500px] w-[500px] rounded-full bg-orange-500/[0.045] blur-[150px]"
      />

      {/* Purple night haze */}
      <motion.div
        animate={{
          x: [0, -35, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 17,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-[12%] top-[20%] h-[600px] w-[600px] rounded-full bg-purple-500/[0.045] blur-[170px]"
      />

      {/* Blue jelly-like haze */}
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          x: [0, -20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[-18%] left-[28%] h-[550px] w-[550px] rounded-full bg-indigo-500/[0.035] blur-[160px]"
      />

      {/* =========================================================
          SOFT VIGNETTE
      ========================================================= */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(0,0,0,0.28)_65%,rgba(0,0,0,0.82)_100%)]" />

      {/* =========================================================
          AMBIENT PARTICLES
      ========================================================= */}

      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-amber-100"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            opacity: 0.12,
          }}
          animate={{
            opacity: [0.05, 0.45, 0.05],
            scale: [0.7, 1.5, 0.7],
            y: [0, -12, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* =========================================================
          FLOATING GOLD DUST
      ========================================================= */}

      {Array.from({ length: 14 }).map((_, i) => (
        <motion.span
          key={`dust-${i}`}
          className="absolute h-1 w-1 rounded-full bg-amber-300/30 blur-[1px]"
          style={{
            left: `${8 + ((i * 71) % 84)}%`,
            top: `${10 + ((i * 43) % 78)}%`,
          }}
          animate={{
            x: [0, i % 2 === 0 ? 30 : -30, 0],
            y: [0, -35, 0],
            opacity: [0.05, 0.4, 0.05],
          }}
          transition={{
            duration: 7 + (i % 5),
            delay: i * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* =========================================================
          CINEMATIC HORIZONTAL LIGHT
      ========================================================= */}

      <motion.div
        animate={{
          opacity: [0.02, 0.08, 0.02],
          scaleX: [0.8, 1, 0.8],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-1/2 top-[48%] h-px w-[80vw] -translate-x-1/2 bg-gradient-to-r from-transparent via-amber-300/30 to-transparent"
      />

      {/* =========================================================
          SUBTLE GRID
      ========================================================= */}

      <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.4)_1px,transparent_1px)] [background-size:90px_90px]" />

      {/* =========================================================
          MOVING LIGHT BEAM
      ========================================================= */}

      <motion.div
        animate={{
          x: ["-30%", "130%"],
          opacity: [0, 0.18, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          repeatDelay: 4,
        }}
        className="absolute top-0 h-full w-[18%] rotate-[12deg] bg-gradient-to-r from-transparent via-amber-200/[0.035] to-transparent blur-3xl"
      />

      {/* =========================================================
          BOTTOM GOLD HORIZON
      ========================================================= */}

      <motion.div
        animate={{
          opacity: [0.15, 0.3, 0.15],
          scaleX: [0.8, 1, 0.8],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[5%] left-1/2 h-px w-[55vw] -translate-x-1/2 bg-gradient-to-r from-transparent via-amber-400/20 to-transparent blur-[1px]"
      />

      {/* Final cinematic darkness */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/50" />
    </div>
  );
}