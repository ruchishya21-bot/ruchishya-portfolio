"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";

type Shape =
  | "circle"
  | "pill"
  | "diamond"
  | "hex"
  | "blob"
  | "ring"
  | "tag"
  | "square";

type Skill = {
  name: string;
  category: string;
  logo?: string;
  shape: Shape;
  x: number;
  y: number;
  size: "sm" | "md" | "lg";
  duration: number;
  delay: number;
};

const DEVICON =
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const skills: Skill[] = [
  {
    name: "Java",
    category: "LANGUAGE",
    logo: `${DEVICON}/java/java-original.svg`,
    shape: "hex",
    x: 8,
    y: 25,
    size: "md",
    duration: 8,
    delay: 0,
  },
  {
    name: "Python",
    category: "LANGUAGE",
    logo: `${DEVICON}/python/python-original.svg`,
    shape: "circle",
    x: 19,
    y: 13,
    size: "md",
    duration: 9,
    delay: 0.4,
  },
  {
    name: "JavaScript",
    category: "LANGUAGE",
    logo: `${DEVICON}/javascript/javascript-original.svg`,
    shape: "square",
    x: 34,
    y: 10,
    size: "lg",
    duration: 8.5,
    delay: 0.8,
  },
  {
    name: "TypeScript",
    category: "LANGUAGE",
    logo: `${DEVICON}/typescript/typescript-original.svg`,
    shape: "diamond",
    x: 64,
    y: 10,
    size: "md",
    duration: 9,
    delay: 1.2,
  },
  {
    name: "HTML",
    category: "FRONTEND",
    logo: `${DEVICON}/html5/html5-original.svg`,
    shape: "tag",
    x: 83,
    y: 17,
    size: "md",
    duration: 8,
    delay: 1.6,
  },
  {
    name: "CSS",
    category: "FRONTEND",
    logo: `${DEVICON}/css3/css3-original.svg`,
    shape: "circle",
    x: 93,
    y: 34,
    size: "md",
    duration: 9,
    delay: 2,
  },
  {
    name: "React",
    category: "FRONTEND",
    logo: `${DEVICON}/react/react-original.svg`,
    shape: "ring",
    x: 78,
    y: 36,
    size: "lg",
    duration: 8,
    delay: 2.4,
  },
  {
    name: "Next.js",
    category: "FRONTEND",
    logo: `${DEVICON}/nextjs/nextjs-original.svg`,
    shape: "blob",
    x: 91,
    y: 55,
    size: "md",
    duration: 9.5,
    delay: 2.8,
  },
  {
    name: "Tailwind CSS",
    category: "FRONTEND",
    logo: `${DEVICON}/tailwindcss/tailwindcss-original.svg`,
    shape: "pill",
    x: 75,
    y: 62,
    size: "md",
    duration: 8.5,
    delay: 3.2,
  },
  {
    name: "Three.js",
    category: "FRONTEND",
    logo: `${DEVICON}/threejs/threejs-original.svg`,
    shape: "diamond",
    x: 12,
    y: 68,
    size: "md",
    duration: 9,
    delay: 3.6,
  },
  {
    name: "GSAP",
    category: "FRONTEND",
    logo: `${DEVICON}/greensock/greensock-original.svg`,
    shape: "circle",
    x: 27,
    y: 84,
    size: "md",
    duration: 10,
    delay: 4,
  },
  {
    name: "Node.js",
    category: "BACKEND",
    logo: `${DEVICON}/nodejs/nodejs-original.svg`,
    shape: "circle",
    x: 5,
    y: 48,
    size: "lg",
    duration: 8.5,
    delay: 4.4,
  },
  {
    name: "Express.js",
    category: "BACKEND",
    logo: `${DEVICON}/express/express-original.svg`,
    shape: "square",
    x: 19,
    y: 43,
    size: "md",
    duration: 9,
    delay: 4.8,
  },
  {
    name: "Spring Boot",
    category: "BACKEND",
    logo: `${DEVICON}/spring/spring-original.svg`,
    shape: "pill",
    x: 7,
    y: 84,
    size: "md",
    duration: 9,
    delay: 5.2,
  },
  {
    name: "Flask",
    category: "BACKEND",
    logo: `${DEVICON}/flask/flask-original.svg`,
    shape: "diamond",
    x: 41,
    y: 88,
    size: "md",
    duration: 8,
    delay: 5.6,
  },
  {
    name: "REST APIs",
    category: "BACKEND",
    shape: "tag",
    x: 59,
    y: 91,
    size: "md",
    duration: 9,
    delay: 6,
  },
  {
    name: "MongoDB",
    category: "DATABASE",
    logo: `${DEVICON}/mongodb/mongodb-original.svg`,
    shape: "blob",
    x: 31,
    y: 28,
    size: "md",
    duration: 8.5,
    delay: 6.4,
  },
  {
    name: "PostgreSQL",
    category: "DATABASE",
    logo: `${DEVICON}/postgresql/postgresql-original.svg`,
    shape: "hex",
    x: 70,
    y: 78,
    size: "md",
    duration: 9,
    delay: 6.8,
  },
  {
    name: "MySQL",
    category: "DATABASE",
    logo: `${DEVICON}/mysql/mysql-original.svg`,
    shape: "square",
    x: 48,
    y: 17,
    size: "md",
    duration: 8,
    delay: 7.2,
  },
  {
    name: "Generative AI",
    category: "AI / ML",
    shape: "pill",
    x: 48,
    y: 39,
    size: "lg",
    duration: 9,
    delay: 7.6,
  },
  {
    name: "Gemini API",
    category: "AI / ML",
    shape: "circle",
    x: 57,
    y: 23,
    size: "md",
    duration: 10,
    delay: 8,
  },
  {
    name: "AI Agents",
    category: "AI / ML",
    shape: "hex",
    x: 86,
    y: 76,
    size: "md",
    duration: 8.5,
    delay: 8.4,
  },
  {
    name: "Machine Learning",
    category: "AI / ML",
    shape: "diamond",
    x: 18,
    y: 58,
    size: "md",
    duration: 9,
    delay: 8.8,
  },
  {
    name: "RAG",
    category: "AI / ML",
    shape: "circle",
    x: 67,
    y: 49,
    size: "md",
    duration: 8,
    delay: 9.2,
  },
  {
    name: "Power BI",
    category: "DATA",
    shape: "square",
    x: 39,
    y: 70,
    size: "md",
    duration: 9,
    delay: 9.6,
  },
  {
    name: "Excel",
    category: "DATA",
    shape: "pill",
    x: 54,
    y: 76,
    size: "md",
    duration: 10,
    delay: 10,
  },
  {
    name: "Data Visualization",
    category: "DATA",
    shape: "hex",
    x: 90,
    y: 88,
    size: "md",
    duration: 8,
    delay: 10.4,
  },
  {
    name: "Git",
    category: "TOOLS",
    logo: `${DEVICON}/git/git-original.svg`,
    shape: "diamond",
    x: 24,
    y: 72,
    size: "md",
    duration: 9,
    delay: 10.8,
  },
  {
    name: "GitHub",
    category: "TOOLS",
    logo: `${DEVICON}/github/github-original.svg`,
    shape: "circle",
    x: 83,
    y: 48,
    size: "md",
    duration: 10,
    delay: 11.2,
  },
  {
    name: "Postman",
    category: "TOOLS",
    logo: `${DEVICON}/postman/postman-original.svg`,
    shape: "pill",
    x: 72,
    y: 88,
    size: "md",
    duration: 8.5,
    delay: 11.6,
  },
  {
    name: "Docker",
    category: "TOOLS",
    logo: `${DEVICON}/docker/docker-original.svg`,
    shape: "blob",
    x: 95,
    y: 70,
    size: "md",
    duration: 9,
    delay: 12,
  },
  {
    name: "DSA",
    category: "ENGINEERING",
    shape: "circle",
    x: 34,
    y: 48,
    size: "md",
    duration: 8,
    delay: 12.4,
  },
  {
    name: "OOP",
    category: "ENGINEERING",
    shape: "diamond",
    x: 57,
    y: 58,
    size: "md",
    duration: 9,
    delay: 12.8,
  },
  {
    name: "DBMS",
    category: "ENGINEERING",
    shape: "hex",
    x: 45,
    y: 55,
    size: "md",
    duration: 10,
    delay: 13.2,
  },
  {
    name: "Operating Systems",
    category: "ENGINEERING",
    shape: "pill",
    x: 10,
    y: 93,
    size: "md",
    duration: 8.5,
    delay: 13.6,
  },
  {
    name: "Testing",
    category: "ENGINEERING",
    shape: "tag",
    x: 86,
    y: 94,
    size: "md",
    duration: 9,
    delay: 14,
  },
];

const shapeStyles: Record<Shape, string> = {
  circle: "rounded-full aspect-square",
  pill: "rounded-full",
  diamond: "rotate-45 rounded-xl",
  hex: "[clip-path:polygon(14%_0%,86%_0%,100%_50%,86%_100%,14%_100%,0%_50%)]",
  blob: "rounded-[45%_55%_60%_40%/55%_45%_55%_45%]",
  ring: "rounded-full",
  tag: "[clip-path:polygon(8%_0%,100%_0%,92%_100%,0%_100%)] rounded-xl",
  square: "rounded-2xl",
};

const sizeStyles: Record<Skill["size"], string> = {
  sm: "min-w-[95px] px-3.5 py-2.5",
  md: "min-w-[120px] px-4.5 py-3",
  lg: "min-w-[145px] px-5 py-3.5",
};

export default function Skills() {
  const [activeSkill, setActiveSkill] = useState("SKILLS");
  const [mounted, setMounted] = useState(false);

  const particles = useMemo(
    () =>
      Array.from({ length: 55 }, (_, index) => ({
        id: index,
        left: `${(index * 37.7) % 100}%`,
        top: `${(index * 61.3) % 100}%`,
        duration: 5 + (index % 5),
        delay: (index % 9) * 0.35,
      })),
    [],
  );

  /*
   * LOCK THE ENTIRE DOCUMENT
   * Skills is a complete viewport scene.
   */
  useEffect(() => {
    setMounted(true);

    const html = document.documentElement;
    const body = document.body;

    const previous = {
      htmlOverflow: html.style.overflow,
      htmlHeight: html.style.height,
      htmlWidth: html.style.width,
      bodyOverflow: body.style.overflow,
      bodyHeight: body.style.height,
      bodyWidth: body.style.width,
      bodyPosition: body.style.position,
    };

    html.style.overflow = "hidden";
    html.style.height = "100%";
    html.style.width = "100%";

    body.style.overflow = "hidden";
    body.style.height = "100%";
    body.style.width = "100%";
    body.style.position = "fixed";

    return () => {
      html.style.overflow = previous.htmlOverflow;
      html.style.height = previous.htmlHeight;
      html.style.width = previous.htmlWidth;

      body.style.overflow = previous.bodyOverflow;
      body.style.height = previous.bodyHeight;
      body.style.width = previous.bodyWidth;
      body.style.position = previous.bodyPosition;
    };
  }, []);

  return (
    <section
      id="skills"
      className="fixed inset-0 z-[105] h-[100dvh] w-screen touch-none select-none overflow-hidden overscroll-none bg-[#020202] text-white"
      style={{
        position: "fixed",
        width: "100vw",
        height: "100dvh",
        overflow: "hidden",
        overscrollBehavior: "none",
      }}
    >
      {/* =====================================================
          ATMOSPHERE
         ===================================================== */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300/[0.045] blur-[160px]" />

        <div className="absolute -left-32 top-1/3 h-[420px] w-[420px] rounded-full bg-purple-500/[0.025] blur-[150px]" />

        <div className="absolute -right-32 bottom-1/4 h-[420px] w-[420px] rounded-full bg-blue-500/[0.025] blur-[160px]" />

        <div
          className="absolute inset-0 opacity-[0.018]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)",
            backgroundSize: "65px 65px",
          }}
        />

        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            className="absolute h-[2px] w-[2px] rounded-full bg-amber-200/30"
            style={{
              left: particle.left,
              top: particle.top,
            }}
            animate={{
              y: [-12, 12, -12],
              opacity: [0.04, 0.35, 0.04],
              scale: [0.6, 1.3, 0.6],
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

     

      {/* =====================================================
          SKILLS HEADER
          INTENTIONALLY SEPARATED FROM BACK TO WORLD
         ===================================================== */}

      <div className="absolute left-[190px] top-7 z-[60] sm:left-[220px] lg:left-[250px] lg:top-9">
        <div className="flex items-center gap-3">
          <span className="hidden h-px w-8 bg-amber-300/70 sm:block" />

          <span className="whitespace-nowrap text-[10px] uppercase tracking-[0.4em] text-amber-300/70">
            02 — Skills
          </span>
        </div>
      </div>

      {/* =====================================================
          RIGHT HEADER
         ===================================================== */}

      <div className="absolute right-6 top-7 z-[60] text-right sm:right-7 lg:right-10 lg:top-9">
        <p className="text-[8px] uppercase tracking-[0.35em] text-white/25">
          Technical Universe
        </p>

        <p className="mt-1 text-[7px] uppercase tracking-[0.3em] text-white/15">
          {skills.length} technologies
        </p>
      </div>

      {/* =====================================================
          CENTRAL CORE
         ===================================================== */}

      <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          initial={{
            scale: 0.15,
            opacity: 0,
          }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          transition={{
            duration: 1.2,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative flex h-56 w-56 items-center justify-center rounded-full border border-amber-300/[0.15] bg-[#050403]/85 shadow-[0_0_120px_rgba(251,191,36,0.08)] backdrop-blur-xl md:h-64 md:w-64"
        >
          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-3 rounded-full border border-transparent border-r-white/[0.08] border-t-amber-300/40"
          />

          <div className="absolute inset-8 rounded-full border border-white/[0.05]" />

          <motion.div
            animate={{
              scale: [0.8, 1.12, 0.8],
              opacity: [0.08, 0.25, 0.08],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute h-28 w-28 rounded-full bg-amber-300/10 blur-3xl"
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="text-[7px] uppercase tracking-[0.5em] text-amber-300/50">
              Ruchishya
            </span>

            <motion.h2
              key={activeSkill}
              initial={{
                opacity: 0,
                scale: 0.8,
                y: 8,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              transition={{
                duration: 0.35,
              }}
              className="mt-3 max-w-[175px] text-xl font-medium tracking-tight md:text-2xl"
            >
              {activeSkill}
            </motion.h2>

            <span className="mt-3 text-[6px] uppercase tracking-[0.4em] text-white/20">
              TECHNICAL STACK
            </span>
          </div>
        </motion.div>
      </div>

      {/* =====================================================
          FLOATING SKILLS
         ===================================================== */}

      <div className="absolute inset-0 z-30 overflow-hidden">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            className="absolute left-0 top-0"
            style={{
              left: `${skill.x}%`,
              top: `${skill.y}%`,
            }}
            initial={{
              left: "50%",
              top: "50%",
              x: "-50%",
              y: "-50%",
              scale: 0.05,
              opacity: 0,
              rotate: index % 2 === 0 ? -12 : 12,
            }}
            animate={
              mounted
                ? {
                    left: `${skill.x}%`,
                    top: `${skill.y}%`,
                    x: "-50%",
                    y: "-50%",
                    scale: 1,
                    opacity: 1,
                    rotate: 0,
                  }
                : undefined
            }
            transition={{
              delay: 1.2 + skill.delay * 1.05,
              duration: 2.4,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <motion.button
              type="button"
              onMouseEnter={() => setActiveSkill(skill.name)}
              onFocus={() => setActiveSkill(skill.name)}
              animate={{
                x: [0, 4, -3, 0],
                y: [0, -5, 4, 0],
                rotate:
                  skill.shape === "diamond"
                    ? [45, 47, 43, 45]
                    : [-0.6, 0.6, -0.4, 0],
              }}
              transition={{
                duration: skill.duration + 2,
                delay: 3.2 + skill.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{
                scale: 1.16,
                zIndex: 100,
              }}
              className="relative"
            >
              <div
                className={`
                  ${shapeStyles[skill.shape]}
                  ${sizeStyles[skill.size]}
                  relative
                  flex
                  items-center
                  justify-center
                  gap-2.5
                  border
                  border-white/[0.11]
                  bg-[#090908]/95
                  py-3
                  shadow-[0_15px_45px_rgba(0,0,0,0.55)]
                  backdrop-blur-md
                  transition-all
                  duration-500
                  hover:border-amber-300/50
                  hover:bg-[#11100c]
                  hover:shadow-[0_0_35px_rgba(251,191,36,0.18)]
                `}
              >
                {skill.logo ? (
                  <img
                    src={skill.logo}
                    alt=""
                    className={`h-5 w-5 object-contain ${
                      skill.name === "GitHub" ||
                      skill.name === "Next.js" ||
                      skill.name === "Express.js"
                        ? "brightness-0 invert opacity-80"
                        : ""
                    }`}
                  />
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.8)]" />
                )}

                <span className="relative z-10 whitespace-nowrap text-[10px] font-medium tracking-wide text-white/75 md:text-[12px]">
                  {skill.name}
                </span>
              </div>
            </motion.button>
          </motion.div>
        ))}
      </div>

      {/* =====================================================
          BOTTOM HUD
         ===================================================== */}

      <div className="absolute bottom-7 left-7 right-7 z-50 flex items-end justify-between lg:left-10 lg:right-10">
        <div>
          <p className="text-[7px] uppercase tracking-[0.35em] text-white/15">
            Floating technology field
          </p>

          <p className="mt-1 text-[6px] uppercase tracking-[0.3em] text-amber-300/30">
            Every skill visible
          </p>
        </div>

        <div className="text-right">
          <p className="text-[7px] uppercase tracking-[0.35em] text-white/15">
            {skills.length} skills
          </p>

          <p className="mt-1 text-[6px] uppercase tracking-[0.3em] text-amber-300/30">
            No scrolling
          </p>
        </div>
      </div>

      {/* =====================================================
          VIGNETTE
         ===================================================== */}

      <div className="pointer-events-none absolute inset-0 z-[40] bg-[radial-gradient(circle_at_center,transparent_32%,rgba(0,0,0,0.55)_100%)]" />
    </section>
  );
}