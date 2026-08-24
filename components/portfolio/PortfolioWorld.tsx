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

interface PortfolioWorldProps {
  activeSection: Section;
  onNavigate: (
    section:
      | "about"
      | "skills"
      | "projects"
      | "education"
      | "certifications"
      | "contact",
  ) => void;
}

const orbitItems = [
  "AI / ML",
  "MERN",
  "Java",
  "Data Analytics",
  "LLM",
  "React",
  "Next.js",
  "Node.js",
  "MongoDB",
  "DSA",
  "Full Stack",
  "Creative Dev",
  "TypeScript",
  "Express.js",
  "SQL",
  "Git",
  "GitHub",
  "Three.js",
];

const getSection = (item: string): Exclude<Section, null> => {
  if (
    [
      "AI / ML",
      "MERN",
      "Java",
      "Data Analytics",
      "LLM",
      "React",
      "Next.js",
      "Node.js",
      "MongoDB",
      "TypeScript",
      "Express.js",
      "SQL",
      "Git",
      "GitHub",
      "Three.js",
    ].includes(item)
  ) {
    return "skills";
  }

  if (item === "DSA") {
    return "education";
  }

  return "projects";
};

export default function PortfolioWorld({
  activeSection,
  onNavigate,
}: PortfolioWorldProps) {
  return (
    <section className="fixed inset-0 h-[100dvh] w-full overflow-hidden bg-[#050403] text-white">

      {/* =====================================================
          BACKGROUND
         ===================================================== */}

      <div className="pointer-events-none absolute inset-0">

        <div className="absolute left-[52%] top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300/[0.055] blur-[170px]" />

        <div className="absolute left-[-10%] top-[15%] h-[450px] w-[450px] rounded-full bg-amber-600/[0.025] blur-[150px]" />

        <div className="absolute bottom-[-15%] right-[-5%] h-[500px] w-[500px] rounded-full bg-blue-500/[0.025] blur-[170px]" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_15%,rgba(0,0,0,0.68)_100%)]" />

        <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.7)_1px,transparent_1px)] [background-size:70px_70px]" />

      </div>


      {/* =====================================================
          BRAND
         ===================================================== */}

      <div className="absolute left-7 top-7 z-50 sm:left-9 sm:top-8 lg:left-12 lg:top-10">

        <div className="flex items-center gap-3">

          <span className="h-px w-8 bg-amber-300/60" />

          <p className="text-[10px] uppercase tracking-[0.35em] text-amber-300/70">
            Ruchishya
          </p>

        </div>

        <h2 className="mt-3 text-xl font-semibold uppercase tracking-[-0.03em] sm:text-2xl lg:text-3xl">
          Personal Digital World
        </h2>

      </div>


      {/* =====================================================
          TOP RIGHT
         ===================================================== */}

      <div className="absolute right-7 top-8 z-50 hidden text-right sm:right-9 sm:top-9 sm:block lg:right-12">

        <p className="text-[7px] uppercase tracking-[0.35em] text-white/20">
          Current Sector
        </p>

        <p className="mt-2 text-[9px] uppercase tracking-[0.28em] text-amber-300/55">
          {activeSection ?? "HOME WORLD"}
        </p>

      </div>


      {/* =====================================================
          BIG QUOTE
         ===================================================== */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
        }}
        className="absolute left-7 top-1/2 z-40 w-[38%] max-w-[560px] -translate-y-1/2 sm:left-10 lg:left-14 xl:left-20"
      >

        <p className="mb-5 text-[8px] uppercase tracking-[0.45em] text-amber-300/45">
          Create · Build · Evolve
        </p>

        <h1 className="text-[52px] font-bold uppercase leading-[0.88] tracking-[-0.07em] text-white sm:text-[64px] lg:text-[76px] xl:text-[84px]">
          Build
          <br />
          <span className="text-amber-100">
            experiences.
          </span>
        </h1>

        <p className="mt-7 max-w-[390px] text-[10px] uppercase leading-6 tracking-[0.22em] text-white/25 sm:text-xs">
          Turning ideas into digital experiences through code,
          creativity and technology.
        </p>

        <div className="mt-8 flex items-center gap-3">

          <span className="h-px w-12 bg-amber-300/40" />

          <span className="text-[7px] uppercase tracking-[0.35em] text-white/20">
            Explore my world
          </span>

        </div>

      </motion.div>


      {/* =====================================================
          CENTRAL GLOW
         ===================================================== */}

      <div className="pointer-events-none absolute left-[53%] top-1/2 z-10 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300/[0.045] blur-[110px]" />


      {/* =====================================================
          ORBIT WORLD
          
          IMPORTANT:
          This container NEVER animates.
          No scale.
          No opacity.
          No translate.
          No entrance animation.
         ===================================================== */}

      <div className="absolute left-[53%] top-1/2 z-20 h-0 w-0">


        {/* =================================================
            ORBIT RINGS
           ================================================= */}

        {[340, 470, 600, 730].map((size, index) => (

          <motion.div
            key={size}
            animate={{
              rotate: index % 2 === 0 ? 360 : -360,
            }}
            transition={{
              duration: 28 + index * 7,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute left-1/2 top-1/2 rounded-full border border-amber-200/[0.065]"
            style={{
              width: size,
              height: size,
              marginLeft: -size / 2,
              marginTop: -size / 2,
            }}
          />

        ))}


        {/* =================================================
            INDIVIDUAL SKILLS

            EVERY SKILL HAS ITS OWN ORBIT.
            EVERY SKILL ROTATES INDEPENDENTLY.
            NO COMMON MOTION PARENT.
           ================================================= */}

        {orbitItems.map((item, index) => {

          const radius =
            index % 3 === 0
              ? 175
              : index % 3 === 1
                ? 240
                : 305;

          const startAngle =
            (360 / orbitItems.length) * index;

          return (

            <div
              key={item}
              className="absolute left-0 top-0 hidden md:block"
              style={{
                width: 0,
                height: 0,
              }}
            >

              {/* Individual orbit */}

              <motion.div
                animate={{
                  rotate: [startAngle, startAngle + 360],
                }}
                transition={{
                  duration: 20 + (index % 6) * 2.5,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute left-0 top-0"
                style={{
                  width: radius * 2,
                  height: radius * 2,
                  marginLeft: -radius,
                  marginTop: -radius,
                }}
              >

                {/* Skill stays upright */}

                <div
                  className="absolute left-1/2 top-0"
                  style={{
                    transform: "translateX(-50%)",
                  }}
                >

                  <motion.button
                    type="button"
                    onClick={() =>
                      onNavigate(getSection(item))
                    }
                    whileHover={{
                      scale: 1.16,
                    }}
                    className="group whitespace-nowrap rounded-full border border-amber-200/[0.10] bg-[#0b0906]/95 px-4 py-2.5 text-[8px] uppercase tracking-[0.17em] text-white/45 shadow-[0_0_25px_rgba(245,158,11,0.025)] backdrop-blur-xl transition-all duration-300 hover:border-amber-300/40 hover:bg-amber-300/[0.05] hover:text-amber-200"
                  >

                    <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-amber-300/50 transition group-hover:bg-amber-300" />

                    {item}

                  </motion.button>

                </div>

              </motion.div>

            </div>

          );
        })}


        {/* =================================================
            CENTER
           ================================================= */}

        <motion.div
          animate={{
            boxShadow: [
              "0 0 30px rgba(245,158,11,.03)",
              "0 0 90px rgba(245,158,11,.13)",
              "0 0 30px rgba(245,158,11,.03)",
            ],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1/2 top-1/2 z-30 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-amber-300/20 bg-[#0a0805]/95 backdrop-blur-xl sm:h-32 sm:w-32 lg:h-36 lg:w-36"
        >

          <div className="text-center">

            <p className="text-[7px] uppercase tracking-[0.4em] text-amber-300/50">
              Creative
            </p>

            <h3 className="mt-2 text-3xl font-semibold tracking-[-0.07em]">
              R.
            </h3>

            <p className="mt-2 text-[6px] uppercase tracking-[0.3em] text-white/20">
              Developer
            </p>

          </div>

        </motion.div>

      </div>


      {/* =====================================================
          PORTRAIT
         ===================================================== */}

      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 0.8,
          delay: 0.15,
          ease: "easeOut",
        }}
        className="absolute right-8 top-1/2 z-50 hidden -translate-y-1/2 md:block lg:right-12 xl:right-20"
      >

        <div className="relative h-[350px] w-[230px] overflow-hidden border border-amber-300/50 bg-[#0b0906] p-[3px] shadow-[0_0_45px_rgba(245,158,11,0.10),0_35px_110px_rgba(0,0,0,0.75)] lg:h-[400px] lg:w-[265px]">

          <div className="pointer-events-none absolute inset-0 z-20 border border-amber-200/30" />

          <div className="pointer-events-none absolute inset-[6px] z-20 border border-amber-300/15" />

          <div className="relative h-full w-full overflow-hidden">

            <img
              src="/ruchishya-portrait.png.jpeg"
              alt="Ruchishya"
              className="h-full w-full object-cover"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/5" />

          </div>

        </div>

        <div className="mt-4 flex items-center justify-between">

          <span className="text-[7px] uppercase tracking-[0.3em] text-white/20">
            Ruchishya
          </span>

          <span className="flex items-center gap-2 text-[7px] uppercase tracking-[0.25em] text-amber-300/45">

            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-300" />

            Online

          </span>

        </div>

      </motion.div>


      {/* =====================================================
          MOBILE PORTRAIT
         ===================================================== */}

      <div className="absolute bottom-20 right-5 z-50 md:hidden">

        <div className="relative h-[150px] w-[105px] overflow-hidden border border-amber-300/45 bg-[#0b0906] p-[2px] shadow-[0_0_35px_rgba(245,158,11,0.08)]">

          <div className="pointer-events-none absolute inset-0 z-20 border border-amber-200/25" />

          <img
            src="/ruchishya-portrait.png.jpeg"
            alt="Ruchishya"
            className="h-full w-full object-cover"
          />

        </div>

      </div>


      {/* =====================================================
          BOTTOM STATUS
         ===================================================== */}

      <div className="absolute bottom-7 right-7 z-50 sm:bottom-8 sm:right-9 lg:bottom-10 lg:right-12">

        <div className="flex items-center gap-3">

          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.7)]" />

          <span className="text-[7px] uppercase tracking-[0.35em] text-white/20">
            World Online
          </span>

        </div>

      </div>


      {/* =====================================================
          SCAN LINE
         ===================================================== */}

      <motion.div
        animate={{
          x: ["-100%", "100%"],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "linear",
        }}
        className="pointer-events-none absolute left-0 top-0 z-[100] h-px w-1/3 bg-gradient-to-r from-transparent via-amber-300/30 to-transparent"
      />

    </section>
  );
}