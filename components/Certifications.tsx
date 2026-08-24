"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  X,
} from "lucide-react";

type Certification = {
  number: string;
  title: string;
  issuer: string;
  year: string;
};

const certifications: Certification[] = [
  {
    number: "01",
    title: "Java Programming",
    issuer: "Certification",
    year: "2025",
  },
  {
    number: "02",
    title: "Web Development",
    issuer: "Certification",
    year: "2025",
  },
  {
    number: "03",
    title: "Data Analytics",
    issuer: "Certification",
    year: "2025",
  },
  {
    number: "04",
    title: "Artificial Intelligence",
    issuer: "Certification",
    year: "2025",
  },
];

export default function Certifications() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const activeCertification = certifications[activeIndex];

  const next = () => {
    setDetailsOpen(false);

    setActiveIndex(
      (current) => (current + 1) % certifications.length,
    );
  };

  const previous = () => {
    setDetailsOpen(false);

    setActiveIndex(
      (current) =>
        (current - 1 + certifications.length) %
        certifications.length,
    );
  };

  const selectCertification = (index: number) => {
    setDetailsOpen(false);
    setActiveIndex(index);
  };

  /*
   * NO PAGE SCROLLING
   */

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    const previousHtmlOverscroll = html.style.overscrollBehavior;
    const previousBodyOverscroll = body.style.overscrollBehavior;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    html.style.overscrollBehavior = "none";
    body.style.overscrollBehavior = "none";

    return () => {
      html.style.overflow = previousHtmlOverflow;
      body.style.overflow = previousBodyOverflow;

      html.style.overscrollBehavior = previousHtmlOverscroll;
      body.style.overscrollBehavior = previousBodyOverscroll;
    };
  }, []);

  /*
   * KEYBOARD NAVIGATION
   */

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        next();
      }

      if (event.key === "ArrowLeft") {
        previous();
      }

      if (event.key === "Escape") {
        setDetailsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  });

  return (
    <section
      id="certifications"
      className="fixed inset-0 z-[105] flex h-[100dvh] w-screen select-none flex-col overflow-hidden bg-[#030201] text-white"
    >
      {/* =====================================================
          ATMOSPHERE
         ===================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[32%] top-[18%] h-[520px] w-[520px] rounded-full bg-amber-300/[0.04] blur-[150px]" />

        <div className="absolute bottom-[-15%] right-[5%] h-[420px] w-[420px] rounded-full bg-purple-500/[0.025] blur-[150px]" />

        <div className="absolute left-[-10%] bottom-[10%] h-[300px] w-[300px] rounded-full bg-blue-500/[0.018] blur-[130px]" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_18%,rgba(0,0,0,0.72)_100%)]" />
      </div>

      {/* =====================================================
          TOP
         ===================================================== */}

      <div className="relative z-30 flex shrink-0 items-start justify-between px-6 pt-24 sm:px-8 lg:px-10 lg:pt-28">
        <div>
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-amber-400/70" />

            <span className="text-[9px] uppercase tracking-[0.4em] text-amber-300/65">
              04 — Certifications
            </span>
          </div>

          <h1 className="mt-5 text-4xl font-semibold tracking-[-0.06em] md:text-6xl">
            Credentials
          </h1>

          <p className="mt-3 text-[9px] uppercase tracking-[0.25em] text-white/20">
            A collection of certifications
          </p>
        </div>

        <div className="hidden text-right sm:block">
          <p className="text-[8px] uppercase tracking-[0.3em] text-white/25">
            Ruchishya
          </p>

          <p className="mt-1 text-[7px] uppercase tracking-[0.3em] text-white/15">
            Certification Archive
          </p>
        </div>
      </div>

      {/* =====================================================
          MAIN
         ===================================================== */}

      <div className="relative z-20 flex min-h-0 flex-1 items-center justify-center px-5 sm:px-8">
        <div className="relative h-[min(50vh,450px)] w-full max-w-5xl">

          {/* =================================================
              BACK CARDS
             ================================================= */}

          {certifications.map((certification, index) => {
            if (index === activeIndex) return null;

            const distance =
              (index - activeIndex + certifications.length) %
              certifications.length;

            return (
              <motion.div
                key={certification.number}
                animate={{
                  y: distance * 24,
                  scale: 1 - distance * 0.05,
                  opacity: Math.max(
                    0.12,
                    0.38 - distance * 0.07,
                  ),
                }}
                transition={{
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-x-0 top-0 mx-auto h-full max-w-4xl rounded-[34px] border border-white/[0.07] bg-[#0a0907]/90 p-7 backdrop-blur-2xl sm:p-10"
              >
                <div className="flex h-full flex-col justify-between opacity-40">
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-[0.25em] text-white/20">
                      {certification.number}
                    </span>

                    <span className="text-[7px] uppercase tracking-[0.25em] text-white/15">
                      Upcoming
                    </span>
                  </div>

                  <div>
                    <p className="text-[8px] uppercase tracking-[0.3em] text-white/20">
                      {certification.issuer}
                    </p>

                    <h2 className="mt-3 text-4xl font-medium text-white/25 md:text-6xl">
                      {certification.title}
                    </h2>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* =================================================
              ACTIVE CARD
             ================================================= */}

          <AnimatePresence mode="wait">
            <motion.article
              key={activeCertification.number}
              initial={{
                opacity: 0,
                y: 80,
                scale: 0.94,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -80,
                scale: 0.94,
              }}
              transition={{
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-0 mx-auto max-w-4xl overflow-hidden rounded-[34px] border border-white/[0.1] bg-[#0b0907]/96 shadow-[0_35px_100px_rgba(0,0,0,0.7)] backdrop-blur-3xl"
            >
              {/* CARD GLOW */}

              <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-amber-300/[0.06] blur-[100px]" />

              <div className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-purple-500/[0.035] blur-[100px]" />

              {/* =================================================
                  CARD CONTENT
                 ================================================= */}

              <div className="relative flex h-full flex-col justify-between p-7 sm:p-10">

                {/* HEADER */}

                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-xs tracking-[0.25em] text-amber-300/60">
                      {activeCertification.number}
                    </span>

                    <span className="h-px w-8 bg-white/10" />

                    <span className="text-[8px] uppercase tracking-[0.3em] text-white/30">
                      Verified Credential
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setDetailsOpen((value) => !value)
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/30 transition hover:border-amber-300/30 hover:text-amber-300"
                    aria-label={
                      detailsOpen
                        ? "Close details"
                        : "Open details"
                    }
                  >
                    {detailsOpen ? (
                      <X size={15} />
                    ) : (
                      <ArrowUpRight size={15} />
                    )}
                  </button>
                </div>

                {/* CENTER */}

                <div className="flex items-center gap-6 sm:gap-8">
                  <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-[24px] border border-amber-300/15 bg-amber-300/[0.035] sm:flex">
                    <Award
                      size={34}
                      strokeWidth={1}
                      className="text-amber-300/65"
                    />
                  </div>

                  <div>
                    <p className="text-[9px] uppercase tracking-[0.35em] text-amber-300/60">
                      {activeCertification.issuer}
                    </p>

                    <h2 className="mt-4 text-4xl font-semibold tracking-[-0.06em] md:text-6xl">
                      {activeCertification.title}
                    </h2>

                    <p className="mt-3 text-[9px] uppercase tracking-[0.25em] text-white/25">
                      Issued {activeCertification.year}
                    </p>
                  </div>
                </div>

                {/* CARD FOOTER */}

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {certifications.map((item, index) => (
                      <button
                        key={item.number}
                        type="button"
                        onClick={() =>
                          selectCertification(index)
                        }
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          index === activeIndex
                            ? "w-9 bg-amber-300/70"
                            : "w-1.5 bg-white/15 hover:bg-white/30"
                        }`}
                        aria-label={`Open ${item.title}`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={next}
                    className="group flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-[8px] uppercase tracking-[0.2em] text-white/30 transition hover:border-amber-300/30 hover:text-amber-300"
                  >
                    Next
                    <ArrowRight
                      size={12}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>
                </div>
              </div>

              {/* =================================================
                  DETAILS OVERLAY
                 ================================================= */}

              <AnimatePresence>
                {detailsOpen && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      scale: 0.97,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.97,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 z-20 flex flex-col justify-between rounded-[34px] border border-amber-300/10 bg-[#080706]/98 p-7 backdrop-blur-3xl sm:p-10"
                  >
                    {/* DETAILS HEADER */}

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[8px] uppercase tracking-[0.3em] text-amber-300/60">
                          Credential
                        </p>

                        <h3 className="mt-3 text-3xl font-medium">
                          {activeCertification.title}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setDetailsOpen(false)
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/30 transition hover:text-white"
                        aria-label="Close details"
                      >
                        <X size={14} />
                      </button>
                    </div>

                    {/* DETAILS */}

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6">
                        <BadgeCheck
                          size={20}
                          strokeWidth={1.2}
                          className="text-amber-300/60"
                        />

                        <p className="mt-5 text-[8px] uppercase tracking-[0.25em] text-white/20">
                          Issued By
                        </p>

                        <p className="mt-2 text-sm text-white/50">
                          {activeCertification.issuer}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6">
                        <Award
                          size={20}
                          strokeWidth={1.2}
                          className="text-amber-300/60"
                        />

                        <p className="mt-5 text-[8px] uppercase tracking-[0.25em] text-white/20">
                          Year
                        </p>

                        <p className="mt-2 text-sm text-white/50">
                          {activeCertification.year}
                        </p>
                      </div>
                    </div>

                    {/* DETAILS NAVIGATION */}

                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={previous}
                        className="group flex items-center gap-2 text-[8px] uppercase tracking-[0.2em] text-white/30 transition hover:text-amber-300"
                      >
                        <ArrowLeft
                          size={12}
                          className="transition-transform group-hover:-translate-x-1"
                        />
                        Previous
                      </button>

                      <button
                        type="button"
                        onClick={next}
                        className="group flex items-center gap-2 text-[8px] uppercase tracking-[0.2em] text-white/30 transition hover:text-amber-300"
                      >
                        Next
                        <ArrowRight
                          size={12}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>

      {/* =====================================================
          BOTTOM NAVIGATION
         ===================================================== */}

      <div className="relative z-30 flex shrink-0 items-center justify-between px-6 pb-6 sm:px-8 lg:px-10">

        {/* PREVIOUS */}

        <button
          type="button"
          onClick={previous}
          className="group flex items-center gap-2 text-[8px] uppercase tracking-[0.25em] text-white/25 transition hover:text-amber-300"
        >
          <ArrowLeft
            size={12}
            className="transition-transform group-hover:-translate-x-1"
          />

          Previous
        </button>

        {/* DOTS */}

        <div className="flex items-center gap-2">
          {certifications.map((item, index) => (
            <button
              key={item.number}
              type="button"
              onClick={() => selectCertification(index)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                index === activeIndex
                  ? "w-9 bg-amber-300/70"
                  : "w-1.5 bg-white/15 hover:bg-white/30"
              }`}
              aria-label={`Open ${item.title}`}
            />
          ))}
        </div>

        {/* NEXT */}

        <button
          type="button"
          onClick={next}
          className="group flex items-center gap-2 text-[8px] uppercase tracking-[0.25em] text-white/25 transition hover:text-amber-300"
        >
          Next

          <ArrowRight
            size={12}
            className="transition-transform group-hover:translate-x-1"
          />
        </button>
      </div>

      {/* =====================================================
          PAGE LABEL
         ===================================================== */}

      <div className="pointer-events-none absolute bottom-1 left-1/2 z-20 -translate-x-1/2">
        <span className="text-[6px] uppercase tracking-[0.35em] text-white/10">
          {activeCertification.number} /{" "}
          {certifications.length}
        </span>
      </div>
    </section>
  );
}