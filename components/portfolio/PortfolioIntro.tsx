"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Code2,
  Cpu,
  Database,
  Sparkles,
  Terminal,
} from "lucide-react";

interface PortfolioIntroProps {
  onEnter: () => void;
  leaving?: boolean;
}

const particles = Array.from({ length: 45 }, (_, i) => ({
  id: i,
  left: `${(i * 47) % 100}%`,
  top: `${(i * 71) % 100}%`,
  size: i % 7 === 0 ? 3 : i % 3 === 0 ? 2 : 1,
  delay: (i % 10) * 0.35,
  duration: 2.5 + (i % 5),
}));

const tech = [
  "AI",
  "ML",
  "LLM",
  "MERN",
  "JAVA",
  "REACT",
  "NEXT.JS",
  "NODE",
  "MONGODB",
  "DSA",
  "DATA",
  "FULL STACK",
];

export default function PortfolioIntro({
  onEnter,
  leaving = false,
}: PortfolioIntroProps) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Intl.DateTimeFormat("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    };

    updateTime();

    const interval = window.setInterval(updateTime, 1000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#030201] text-white">
      {/* =========================================================
          BACKGROUND
      ========================================================= */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* GOLD CORE */}
        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.12, 0.2, 0.12],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400/[0.09] blur-[150px]"
        />

        {/* PURPLE JELLY */}
        <motion.div
          animate={{
            x: [0, 80, -40, 0],
            y: [0, -50, 70, 0],
            scale: [1, 1.15, 0.9, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[-12%] top-[5%] h-[500px] w-[500px] rounded-full bg-purple-600/[0.08] blur-[150px]"
        />

        {/* BLUE JELLY */}
        <motion.div
          animate={{
            x: [0, -70, 50, 0],
            y: [0, 70, -30, 0],
            scale: [1, 0.85, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[-15%] right-[-10%] h-[550px] w-[550px] rounded-full bg-blue-500/[0.07] blur-[160px]"
        />

        {/* MAGENTA JELLY */}
        <motion.div
          animate={{
            x: [0, 60, -80, 0],
            y: [0, -70, 40, 0],
          }}
          transition={{
            duration: 23,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[10%] top-[8%] h-[280px] w-[280px] rounded-full bg-fuchsia-500/[0.035] blur-[120px]"
        />

        {/* VIGNETTE */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#030201_88%)]" />

        {/* SUBTLE GRID */}
        <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.7)_1px,transparent_1px)] [background-size:90px_90px]" />
      </div>

      {/* =========================================================
          PARTICLES
      ========================================================= */}

      <div className="pointer-events-none absolute inset-0">
        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            className="absolute rounded-full bg-white"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
            }}
            animate={{
              opacity: [0.05, 0.65, 0.05],
              scale: [0.7, 1.5, 0.7],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* =========================================================
          TOP HUD
      ========================================================= */}

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: leaving ? 0 : 1, y: leaving ? -20 : 0 }}
        transition={{ duration: 0.8 }}
        className="absolute left-0 right-0 top-0 z-30 flex items-start justify-between px-6 py-7 lg:px-10"
      >
        <div>
          <p className="text-sm font-semibold tracking-[0.3em]">
            RUCHISHYA<span className="text-amber-300">.</span>
          </p>

          <p className="mt-1 text-[7px] uppercase tracking-[0.35em] text-white/20">
            Interactive Portfolio
          </p>
        </div>

        <div className="hidden text-right sm:block">
          <p className="text-[8px] uppercase tracking-[0.35em] text-white/20">
            Local Time
          </p>

          <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-amber-300/50">
            {time}
          </p>
        </div>
      </motion.div>

      {/* =========================================================
          LEFT INFORMATION
      ========================================================= */}

      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{
          opacity: leaving ? 0 : 1,
          x: leaving ? -30 : 0,
        }}
        transition={{
          duration: 0.9,
          delay: 0.3,
        }}
        className="absolute left-6 top-1/2 z-20 hidden -translate-y-1/2 lg:block"
      >
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-amber-300/50" />

            <span className="text-[8px] uppercase tracking-[0.35em] text-white/25">
              2026
            </span>
          </div>

          <div className="flex flex-col gap-3 text-[8px] uppercase tracking-[0.3em] text-white/15">
            <span>CREATE</span>
            <span>EXPLORE</span>
            <span>BUILD</span>
          </div>
        </div>
      </motion.div>

      {/* =========================================================
          RIGHT TECH STACK
      ========================================================= */}

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{
          opacity: leaving ? 0 : 1,
          x: leaving ? 30 : 0,
        }}
        transition={{
          duration: 0.9,
          delay: 0.4,
        }}
        className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 lg:block"
      >
        <div className="w-36 border-l border-white/[0.08] pl-5">
          <p className="text-[8px] uppercase tracking-[0.35em] text-amber-300/50">
            Exploring
          </p>

          <div className="mt-5 space-y-3">
            {tech.slice(0, 7).map((item, index) => (
              <motion.div
                key={item}
                animate={{
                  x: [0, 3, 0],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 3 + index * 0.2,
                  repeat: Infinity,
                  delay: index * 0.2,
                }}
                className="flex items-center gap-2 text-[8px] uppercase tracking-[0.18em] text-white/30"
              >
                <span className="h-1 w-1 rounded-full bg-amber-300/50" />
                {item}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* =========================================================
          MAIN
      ========================================================= */}

      <div className="relative z-10 flex min-h-screen items-center justify-center px-6">
        <div className="w-full max-w-6xl text-center">
          {/* EYEBROW */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: leaving ? 0 : 1,
              y: leaving ? -10 : 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.35,
            }}
            className="mb-8 flex items-center justify-center gap-3"
          >
            <span className="h-px w-8 bg-amber-300/40" />

            <span className="text-[9px] uppercase tracking-[0.5em] text-amber-300/60">
              Welcome to my world
            </span>

            <span className="h-px w-8 bg-amber-300/40" />
          </motion.div>

          {/* MAIN NAME */}

          <div className="relative">
            <motion.h1
              initial={{
                opacity: 0,
                scale: 0.86,
                filter: "blur(15px)",
              }}
              animate={
                leaving
                  ? {
                      opacity: 0,
                      scale: 1.18,
                      filter: "blur(18px)",
                    }
                  : {
                      opacity: 1,
                      scale: 1,
                      filter: "blur(0px)",
                    }
              }
              transition={{
                duration: leaving ? 0.65 : 1.2,
                ease: [0.7, 0, 0.2, 1],
              }}
              className="text-[clamp(4rem,14vw,12rem)] font-semibold leading-[0.78] tracking-[-0.09em]"
            >
              RUCHISHYA
            </motion.h1>

            {/* GOLD LIGHT */}
            <motion.div
              animate={{
                opacity: [0.1, 0.25, 0.1],
                scaleX: [0.8, 1.15, 0.8],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute bottom-[-15px] left-1/2 h-px w-[55%] -translate-x-1/2 bg-amber-300/50 blur-[2px]"
            />
          </div>

          {/* SUBTITLE */}

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: leaving ? 0 : 1,
              y: leaving ? 15 : 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.75,
            }}
            className="mt-9 text-[10px] uppercase tracking-[0.5em] text-white/30 md:text-xs"
          >
            Creative Developer · Full Stack · AI Explorer
          </motion.p>

          {/* DESCRIPTION */}

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: leaving ? 0 : 1,
              y: leaving ? 15 : 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.9,
            }}
            className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-white/35 md:text-base"
          >
            I build digital experiences where software, creativity,
            artificial intelligence and curiosity meet.
          </motion.p>

          {/* MINI TECH CARDS */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{
              opacity: leaving ? 0 : 1,
              y: leaving ? 20 : 0,
            }}
            transition={{
              duration: 0.8,
              delay: 1.05,
            }}
            className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-2"
          >
            {tech.slice(0, 8).map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/[0.07] bg-white/[0.025] px-3 py-1.5 text-[7px] uppercase tracking-[0.2em] text-white/25 backdrop-blur-xl"
              >
                {item}
              </span>
            ))}
          </motion.div>

          {/* ENTER BUTTON */}

          <motion.button
            type="button"
            onClick={onEnter}
            disabled={leaving}
            initial={{ opacity: 0, y: 30 }}
            animate={{
              opacity: leaving ? 0 : 1,
              y: leaving ? 20 : 0,
            }}
            transition={{
              duration: 0.8,
              delay: 1.2,
            }}
            whileHover={{
              scale: 1.04,
            }}
            whileTap={{
              scale: 0.97,
            }}
            className="group relative mx-auto mt-12 flex items-center gap-4 rounded-full border border-amber-300/20 bg-amber-300/[0.055] px-7 py-4 text-[9px] uppercase tracking-[0.3em] text-amber-200/80 shadow-[0_0_60px_rgba(251,191,36,0.06)] backdrop-blur-xl transition hover:border-amber-300/40 hover:bg-amber-300/[0.1]"
          >
            {/* OUTER RING */}

            <span className="pointer-events-none absolute inset-[-7px] rounded-full border border-white/[0.04] transition duration-500 group-hover:inset-[-10px] group-hover:border-amber-300/10" />

            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-amber-300/20">
              <ArrowRight
                size={13}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>

            Enter my world
          </motion.button>
        </div>
      </div>

      {/* =========================================================
          FLOATING TECH OBJECTS
      ========================================================= */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: leaving ? 0 : 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-[13%] left-[8%] hidden lg:block"
      >
        <FloatingCard
          icon={<Code2 size={17} />}
          label="BUILD"
          value="Web"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: leaving ? 0 : 1 }}
        transition={{ duration: 1, delay: 1.35 }}
        className="absolute right-[9%] top-[18%] hidden lg:block"
      >
        <FloatingCard
          icon={<Cpu size={17} />}
          label="EXPLORE"
          value="AI / ML"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: leaving ? 0 : 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-[17%] right-[13%] hidden lg:block"
      >
        <FloatingCard
          icon={<Database size={17} />}
          label="ANALYZE"
          value="Data"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: leaving ? 0 : 1 }}
        transition={{ duration: 1, delay: 1.6 }}
        className="absolute left-[12%] top-[20%] hidden lg:block"
      >
        <FloatingCard
          icon={<Terminal size={17} />}
          label="SOLVE"
          value="DSA"
        />
      </motion.div>

      {/* =========================================================
          BOTTOM
      ========================================================= */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: leaving ? 0 : 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 text-[7px] uppercase tracking-[0.4em] text-white/15"
      >
        <Sparkles size={10} className="text-amber-300/30" />

        <span>An interactive portfolio experience</span>

        <Sparkles size={10} className="text-amber-300/30" />
      </motion.div>

      {/* SIDE FRAME LINES */}

      <div className="pointer-events-none absolute left-4 top-1/2 hidden h-32 -translate-y-1/2 border-l border-white/[0.05] lg:block" />

      <div className="pointer-events-none absolute right-4 top-1/2 hidden h-32 -translate-y-1/2 border-r border-white/[0.05] lg:block" />

      {/* ACCESSIBILITY */}
      <AnimatePresence>
        {!leaving && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="sr-only"
          >
            Interactive portfolio introduction for Ruchishya Boddu
          </motion.span>
        )}
      </AnimatePresence>
    </section>
  );
}

/* =========================================================
   FLOATING CARD
========================================================= */

function FloatingCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <motion.div
      animate={{
        y: [0, -10, 0],
        rotate: [-1, 1, -1],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="w-28 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 shadow-2xl backdrop-blur-xl"
    >
      <div className="text-amber-300/50">{icon}</div>

      <p className="mt-3 text-[7px] uppercase tracking-[0.3em] text-white/20">
        {label}
      </p>

      <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-white/45">
        {value}
      </p>
    </motion.div>
  );
}