"use client";

import { motion } from "motion/react";
import {
  Code2,
  Layers3,
  Sparkles,
  Target,
} from "lucide-react";
import { useEffect } from "react";

const facts = [
  {
    label: "FOCUS",
    value: "Full Stack Development",
    icon: Code2,
  },
  {
    label: "BUILDING",
    value: "Web & AI Applications",
    icon: Layers3,
  },
  {
    label: "GOAL",
    value: "Software Developer",
    icon: Target,
  },
];

const strengths = [
  "Problem Solving",
  "Full Stack Development",
  "AI Integration",
  "Responsive UI",
  "Database Design",
  "Continuous Learning",
];

export default function About() {
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    const previous = {
      htmlOverflow: html.style.overflow,
      bodyOverflow: body.style.overflow,
    };

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    return () => {
      html.style.overflow = previous.htmlOverflow;
      body.style.overflow = previous.bodyOverflow;
    };
  }, []);

  return (
    <section
      id="about"
      className="fixed inset-0 z-[105] h-[100dvh] w-screen overflow-hidden bg-[#030201] text-white"
    >
      {/* =====================================================
          ATMOSPHERE
         ===================================================== */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[18%] top-[20%] h-[420px] w-[420px] rounded-full bg-amber-300/[0.035] blur-[150px]" />

        <div className="absolute bottom-[5%] right-[10%] h-[380px] w-[380px] rounded-full bg-purple-500/[0.025] blur-[150px]" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(0,0,0,0.65)_100%)]" />
      </div>

      {/* =====================================================
          ABOUT HEADER
          
          IMPORTANT:
          Back to World is controlled by page.tsx.
          This header intentionally starts lower so it
          never overlaps with the global Back to World button.
         ===================================================== */}

      <div className="absolute left-6 right-6 top-[92px] z-[115] flex items-start justify-between sm:left-8 sm:right-8 lg:left-10 lg:right-10 lg:top-[96px]">
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-amber-300/60" />

            <span className="text-[9px] uppercase tracking-[0.4em] text-amber-300/70">
              01 — About
            </span>
          </div>
        </div>

        <div className="hidden text-right sm:block">
          <p className="text-[8px] uppercase tracking-[0.3em] text-white/25">
            Ruchishya
          </p>

          <p className="mt-1 text-[7px] uppercase tracking-[0.3em] text-white/15">
            Developer Profile
          </p>
        </div>
      </div>

      {/* =====================================================
          MAIN CONTENT
         ===================================================== */}

      <div className="relative z-20 mx-auto flex h-full w-full max-w-7xl items-center px-6 pb-28 pt-32 sm:px-8 lg:px-10 lg:pb-24 lg:pt-36">
        <div className="grid w-full gap-5 lg:grid-cols-[1.15fr_0.85fr]">

          {/* =================================================
              LEFT — INTRO
             ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: -35,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative flex min-h-[440px] flex-col justify-start overflow-hidden rounded-[34px] border border-white/[0.08] bg-white/[0.018] p-7 backdrop-blur-xl sm:min-h-[460px] sm:p-9 lg:min-h-[480px] lg:p-11"
          >
            {/* Glow */}

            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber-300/[0.05] blur-[90px]" />

            {/* INTRO */}

            <div className="relative">

              <p className="text-[8px] uppercase tracking-[0.35em] text-white/25">
                Hello, I&apos;m
              </p>

              <h1 className="mt-4 text-5xl font-semibold tracking-[-0.07em] sm:text-6xl lg:text-7xl">
                Ruchishya
              </h1>

              <p className="mt-3 text-sm uppercase tracking-[0.25em] text-amber-300/60">
                Computer Science Engineer
              </p>

              <p className="mt-7 max-w-xl text-sm leading-7 text-white/45 sm:text-base sm:leading-8">
                I&apos;m a developer focused on building modern web
                applications and exploring AI-powered software. I enjoy
                turning ideas into practical, polished and user-friendly
                digital experiences.
              </p>

            </div>

            {/* =================================================
                INTERESTS
               ================================================= */}

            <div className="relative mt-8">

              <div className="mb-4 flex items-center gap-3">

                <Sparkles
                  size={14}
                  strokeWidth={1.4}
                  className="text-amber-300/60"
                />

                <span className="text-[8px] uppercase tracking-[0.3em] text-white/25">
                  What I&apos;m interested in
                </span>

              </div>

              <div className="flex flex-wrap gap-2">

                {strengths.map((strength, index) => (
                  <motion.span
                    key={strength}
                    initial={{
                      opacity: 0,
                      y: 10,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      delay: 0.45 + index * 0.07,
                      duration: 0.4,
                    }}
                    className="rounded-full border border-white/[0.08] bg-black/20 px-3.5 py-2 text-[9px] uppercase tracking-[0.12em] text-white/40 transition hover:border-amber-300/25 hover:text-amber-300/70"
                  >
                    {strength}
                  </motion.span>
                ))}

              </div>

            </div>

          </motion.div>

          {/* =================================================
              RIGHT — PROFILE
             ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: 35,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative min-h-[440px] sm:min-h-[460px] lg:min-h-[480px]"
          >

            <div className="relative h-full overflow-hidden rounded-[30px] border border-white/[0.08] bg-white/[0.018] p-6 backdrop-blur-xl sm:p-7">

              {/* Glow */}

              <div className="absolute -bottom-20 -right-20 h-52 w-52 rounded-full bg-amber-300/[0.035] blur-[80px]" />

              <div className="relative">

                <p className="text-[8px] uppercase tracking-[0.35em] text-amber-300/55">
                  Profile
                </p>

                {/* PROFILE CARDS */}

                <div className="mt-6 grid grid-cols-2 gap-3">

                  {facts.map((fact, index) => {
                    const Icon = fact.icon;

                    return (
                      <motion.div
                        key={fact.label}
                        initial={{
                          opacity: 0,
                          y: 15,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          delay: 0.35 + index * 0.08,
                        }}
                        className="rounded-2xl border border-white/[0.07] bg-black/20 p-4 transition hover:border-amber-300/20"
                      >

                        <Icon
                          size={17}
                          strokeWidth={1.3}
                          className="text-amber-300/55"
                        />

                        <p className="mt-4 text-[7px] uppercase tracking-[0.25em] text-white/20">
                          {fact.label}
                        </p>

                        <p className="mt-2 text-[11px] leading-5 text-white/55">
                          {fact.value}
                        </p>

                      </motion.div>
                    );
                  })}

                </div>

                {/* =================================================
                    SMALL PROFILE SUMMARY
                   ================================================= */}

                <div className="mt-7 rounded-2xl border border-white/[0.07] bg-black/20 p-5">

                  <p className="text-[7px] uppercase tracking-[0.3em] text-amber-300/45">
                    Developer Mindset
                  </p>

                  <p className="mt-3 text-sm leading-6 text-white/40">
                    I enjoy solving problems, learning new technologies
                    and creating meaningful digital experiences.
                  </p>

                  <div className="mt-5 flex items-center gap-3">

                    <span className="h-px w-10 bg-amber-300/40" />

                    <span className="text-[7px] uppercase tracking-[0.3em] text-white/20">
                      Learn · Build · Improve
                    </span>

                  </div>

                </div>

              </div>

            </div>

          </motion.div>

        </div>
      </div>

      {/* =====================================================
          BOTTOM
         ===================================================== */}

      <div className="pointer-events-none absolute bottom-6 left-6 right-6 z-[125] flex items-center justify-between sm:left-8 sm:right-8 lg:left-10 lg:right-10">

        <span className="text-[7px] uppercase tracking-[0.35em] text-white/15">
          About / 01
        </span>

        <span className="text-[7px] uppercase tracking-[0.35em] text-white/15">
          No scrolling
        </span>

      </div>

    </section>
  );
}