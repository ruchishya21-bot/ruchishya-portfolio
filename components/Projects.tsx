"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Layers3,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

type Project = {
  number: string;
  title: string;
  type: string;
  description: string;
  stack: string[];
  github: string;
};

const projects: Project[] = [
  {
    number: "01",
    title: "Smart Data Annotator",
    type: "AI · Full Stack · Data",
    description:
      "A full-stack AI-powered Smart Data Annotation Tool built for intelligent data annotation and management.",
    stack: ["React", "Flask", "PostgreSQL", "Machine Learning"],
    github: "https://github.com/ruchishya/Smart-Data-Annotator",
  },
  {
    number: "02",
    title: "AI Tech Scout",
    type: "AI · Research · Engineering",
    description:
      "An AI-powered research and prototyping assistant designed to transform technical questions into structured engineering insights, comparisons and actionable recommendations.",
    stack: ["TypeScript", "React", "Node.js", "Express", "PostgreSQL"],
    github: "https://github.com/ruchishya/ai-tech-scout",
  },
  {
    number: "03",
    title: "Portfolio Website",
    type: "Web Development",
    description:
      "A personal portfolio website created to showcase projects, technical skills and development work through a focused web experience.",
    stack: ["HTML", "CSS"],
    github: "https://github.com/ruchishya/portfolio-website",
  },
  {
    number: "04",
    title: "My First Project",
    type: "Development",
    description:
      "My first development project and an early hands-on step into programming and software development.",
    stack: ["Programming", "Development"],
    github: "https://github.com/ruchishya/my-first-project",
  },
];

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const wheelLocked = useRef(false);
  const touchStartY = useRef<number | null>(null);

  const activeProject = projects[activeIndex];

  const goToProject = useCallback((index: number) => {
    if (wheelLocked.current) return;

    wheelLocked.current = true;
    setDetailsOpen(false);

    setActiveIndex((index + projects.length) % projects.length);

    window.setTimeout(() => {
      wheelLocked.current = false;
    }, 650);
  }, []);

  const nextProject = useCallback(() => {
    goToProject(activeIndex + 1);
  }, [activeIndex, goToProject]);

  const previousProject = useCallback(() => {
    goToProject(activeIndex - 1);
  }, [activeIndex, goToProject]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousOverscroll = document.body.style.overscrollBehavior;

    document.body.style.overflow = "hidden";
    document.body.style.overscrollBehavior = "none";

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.overscrollBehavior = previousOverscroll;
    };
  }, []);

  const handleWheel = useCallback(
    (event: WheelEvent) => {
      event.preventDefault();

      if (Math.abs(event.deltaY) < 12) return;
      if (wheelLocked.current) return;

      if (event.deltaY > 0) {
        nextProject();
      } else {
        previousProject();
      }
    },
    [nextProject, previousProject],
  );

  useEffect(() => {
    const element = document.getElementById("projects-stage");

    if (!element) return;

    element.addEventListener("wheel", handleWheel, {
      passive: false,
    });

    return () => {
      element.removeEventListener("wheel", handleWheel);
    };
  }, [handleWheel]);

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartY.current = event.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchStartY.current === null) return;

    const endY =
      event.changedTouches[0]?.clientY ?? touchStartY.current;

    const difference = touchStartY.current - endY;

    touchStartY.current = null;

    if (Math.abs(difference) < 45) return;

    if (difference > 0) {
      nextProject();
    } else {
      previousProject();
    }
  };

  return (
    <section
      id="projects-stage"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-[105] flex h-[100dvh] w-full touch-none select-none flex-col overflow-hidden bg-[#030201]"
    >
      {/* ATMOSPHERE */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300/[0.045] blur-[170px]" />

        <div className="absolute -left-32 top-[15%] h-[420px] w-[420px] rounded-full bg-purple-500/[0.035] blur-[150px]" />

        <div className="absolute -bottom-40 -right-20 h-[480px] w-[480px] rounded-full bg-blue-500/[0.025] blur-[170px]" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(0,0,0,0.55)_100%)]" />
      </div>

      {/* TOP */}

      <div className="relative z-30 flex shrink-0 items-start justify-between px-6 pt-24 lg:px-10 lg:pt-28">
        <div>
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-amber-400/70" />

            <p className="text-[9px] uppercase tracking-[0.4em] text-amber-300/60">
              03 — Projects
            </p>
          </div>

          <h1 className="mt-5 text-4xl font-semibold tracking-[-0.06em] md:text-6xl">
            Things I&apos;ve built
          </h1>

          <p className="mt-3 text-[10px] uppercase tracking-[0.25em] text-white/20">
            Scroll to explore
          </p>
        </div>

        <div className="hidden items-center gap-3 text-right sm:flex">
          <div>
            <p className="text-[8px] uppercase tracking-[0.3em] text-amber-300/40">
              Ruchishya World
            </p>

            <p className="mt-1 text-[7px] uppercase tracking-[0.25em] text-white/15">
              Project Archive
            </p>
          </div>

          <Layers3
            size={18}
            strokeWidth={1.3}
            className="text-white/20"
          />
        </div>
      </div>

      {/* PROJECT AREA */}

      <div className="relative z-20 flex min-h-0 flex-1 items-center justify-center px-5">
        <div className="relative h-[min(58vh,500px)] w-full max-w-5xl">

          {/* BACK PROJECTS */}

          {projects.map((project, index) => {
            const distance =
              (index - activeIndex + projects.length) %
              projects.length;

            if (distance === 0) return null;

            return (
              <motion.div
                key={`${project.number}-${activeIndex}`}
                animate={{
                  y: distance * 24,
                  scale: 1 - distance * 0.055,
                  opacity: Math.max(
                    0.15,
                    0.52 - distance * 0.1,
                  ),
                }}
                transition={{
                  duration: 0.55,
                  ease: [0.2, 0.8, 0.2, 1],
                }}
                className="absolute inset-x-0 top-0 mx-auto h-full max-w-4xl rounded-[34px] border border-white/[0.07] bg-[#0a0907]/90 p-7 shadow-2xl backdrop-blur-2xl md:p-10"
              >
                <div className="flex h-full flex-col justify-between opacity-50">
                  <div className="flex justify-between">
                    <span className="text-xs tracking-[0.25em] text-white/20">
                      {project.number}
                    </span>

                    <span className="text-[7px] uppercase tracking-[0.25em] text-white/15">
                      Next
                    </span>
                  </div>

                  <div>
                    <p className="text-[8px] uppercase tracking-[0.3em] text-white/20">
                      {project.type}
                    </p>

                    <h2 className="mt-3 text-4xl font-medium text-white/30 md:text-6xl">
                      {project.title}
                    </h2>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* ACTIVE PROJECT */}

          <AnimatePresence mode="wait">
            <motion.article
              key={activeProject.number}
              initial={{
                opacity: 0,
                y: 100,
                scale: 0.94,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -100,
                scale: 0.94,
              }}
              transition={{
                duration: 0.58,
                ease: [0.2, 0.8, 0.2, 1],
              }}
              className="absolute inset-0 mx-auto max-w-4xl overflow-hidden rounded-[34px] border border-white/[0.1] bg-[#0b0907]/96 shadow-[0_35px_100px_rgba(0,0,0,0.7)] backdrop-blur-3xl"
            >
              {/* CARD LIGHT */}

              <div className="pointer-events-none absolute -right-28 -top-28 h-72 w-72 rounded-full bg-amber-300/[0.06] blur-[100px]" />

              <div className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-purple-500/[0.04] blur-[100px]" />

              {/* CARD CONTENT */}

              <div className="relative flex h-full flex-col p-7 md:p-10">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-xs tracking-[0.25em] text-amber-300/60">
                      {activeProject.number}
                    </span>

                    <span className="h-px w-8 bg-white/10" />

                    <span className="text-[8px] uppercase tracking-[0.3em] text-white/30">
                      Active project
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setDetailsOpen((value) => !value)
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/30 transition hover:border-amber-300/30 hover:text-amber-300"
                  >
                    {detailsOpen ? (
                      <X size={15} />
                    ) : (
                      <ArrowUpRight size={15} />
                    )}
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-center">
                  <p className="text-[9px] uppercase tracking-[0.35em] text-amber-300/60">
                    {activeProject.type}
                  </p>

                  <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.06em] md:text-7xl">
                    {activeProject.title}
                  </h2>

                  <p className="mt-5 max-w-2xl text-sm leading-7 text-white/40 md:text-base">
                    {activeProject.description}
                  </p>
                </div>

                <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="mb-3 text-[8px] uppercase tracking-[0.3em] text-white/20">
                      Technology
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {activeProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-[8px] uppercase tracking-[0.15em] text-white/35"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href={activeProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-3 self-start rounded-full border border-white/10 px-4 py-3 text-[8px] uppercase tracking-[0.2em] text-white/35 transition hover:border-amber-300/30 hover:text-amber-300 md:self-auto"
                  >
                    View GitHub

                    <ExternalLink
                      size={11}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>
              </div>

              {/* DETAILS OVERLAY */}

              <AnimatePresence>
                {detailsOpen && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      scale: 0.96,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.96,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 z-20 flex flex-col justify-between rounded-[34px] border border-amber-300/10 bg-[#080706]/98 p-7 backdrop-blur-3xl md:p-10"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[8px] uppercase tracking-[0.3em] text-amber-300/60">
                          Project
                        </p>

                        <h3 className="mt-3 text-3xl font-medium">
                          {activeProject.title}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => setDetailsOpen(false)}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/30 hover:text-white"
                      >
                        <X size={14} />
                      </button>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6">
                        <p className="text-[8px] uppercase tracking-[0.25em] text-white/20">
                          Built with
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {activeProject.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full bg-white/[0.04] px-3 py-2 text-[8px] text-white/40"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6">
                        <p className="text-[8px] uppercase tracking-[0.25em] text-white/20">
                          Repository
                        </p>

                        <p className="mt-4 text-sm leading-6 text-white/40">
                          Explore the source code and implementation on
                          GitHub.
                        </p>

                        <a
                          href={activeProject.github}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-5 inline-flex items-center gap-2 text-[8px] uppercase tracking-[0.2em] text-amber-300/60 hover:text-amber-300"
                        >
                          Open repository
                          <ArrowUpRight size={12} />
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[8px] uppercase tracking-[0.25em] text-white/20">
                        {activeProject.number} / {projects.length}
                      </span>

                      <button
                        type="button"
                        onClick={nextProject}
                        className="rounded-full border border-white/10 px-5 py-3 text-[8px] uppercase tracking-[0.2em] text-white/35 hover:border-amber-300/30 hover:text-amber-300"
                      >
                        Next project
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>

      {/* BOTTOM NAV */}

      <div className="relative z-30 flex shrink-0 flex-col items-center gap-4 px-6 pb-8">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={previousProject}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/25 transition hover:border-white/20 hover:text-white"
            aria-label="Previous project"
          >
            <ChevronDown size={14} />
          </button>

          <div className="flex items-center gap-2">
            {projects.map((project, index) => (
              <button
                key={project.number}
                type="button"
                onClick={() => goToProject(index)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  index === activeIndex
                    ? "w-9 bg-amber-300/70"
                    : "w-1.5 bg-white/15 hover:bg-white/30"
                }`}
                aria-label={`Open ${project.title}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={nextProject}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/25 transition hover:border-amber-300/30 hover:text-amber-300"
            aria-label="Next project"
          >
            <ChevronUp size={14} />
          </button>
        </div>

        <div className="flex items-center gap-3 text-[8px] uppercase tracking-[0.3em] text-white/15">
          <ChevronUp size={12} />
          Scroll to next
          <span className="h-px w-5 bg-white/10" />
          {activeProject.number} / {projects.length}
        </div>
      </div>
    </section>
  );
}