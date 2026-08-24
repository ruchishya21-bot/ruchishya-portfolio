"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import PortfolioIntro from "@/components/portfolio/PortfolioIntro";
import PortfolioWorld from "@/components/portfolio/PortfolioWorld";
import WorldHUD from "@/components/portfolio/WorldHUD";
import WorldNavigation from "@/components/portfolio/WorldNavigation";

import About from "@/components/About";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

type Screen =
  | "about"
  | "skills"
  | "projects"
  | "education"
  | "certifications"
  | "contact"
  | null;

export default function Home() {
  const [entered, setEntered] = useState(false);
  const [activeScreen, setActiveScreen] = useState<Screen>(null);
  const [introLeaving, setIntroLeaving] = useState(false);

  /*
   * =========================================================
   * INTRO → WORLD
   * =========================================================
   */

  const enterWorld = useCallback(() => {
    if (entered || introLeaving) return;

    setIntroLeaving(true);

    window.setTimeout(() => {
      window.history.pushState(
        {
          portfolio: true,
          world: true,
        },
        "",
        "#world",
      );

      setEntered(true);
      setActiveScreen(null);
      setIntroLeaving(false);
    }, 850);
  }, [entered, introLeaving]);

  /*
   * =========================================================
   * OPEN SCREEN
   * =========================================================
   */

  const openScreen = useCallback(
    (screen: Exclude<Screen, null>) => {
      if (!entered) return;

      setActiveScreen(screen);

      window.history.pushState(
        {
          portfolio: true,
          screen,
        },
        "",
        `#${screen}`,
      );
    },
    [entered],
  );

  /*
   * =========================================================
   * BROWSER BACK / FORWARD
   * =========================================================
   */

  useEffect(() => {
    const handlePopState = () => {
      const hash = window.location.hash;

      const validScreens: Exclude<Screen, null>[] = [
        "about",
        "skills",
        "projects",
        "education",
        "certifications",
        "contact",
      ];

      const currentHash = hash.slice(1) as Exclude<
        Screen,
        null
      >;

      if (validScreens.includes(currentHash)) {
        setEntered(true);
        setActiveScreen(currentHash);
        setIntroLeaving(false);
        return;
      }

      if (hash === "#world") {
        setEntered(true);
        setActiveScreen(null);
        setIntroLeaving(false);
        return;
      }

      setActiveScreen(null);
      setEntered(false);
      setIntroLeaving(false);
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  /*
   * =========================================================
   * CLOSE CURRENT SCREEN
   *
   * IMPORTANT:
   * Back to World ALWAYS goes directly to World.
   * It does NOT use browser history.
   * =========================================================
   */

  const closeScreen = useCallback(() => {
    if (!activeScreen) return;

    setActiveScreen(null);
    setEntered(true);

    window.history.pushState(
      {
        portfolio: true,
        world: true,
      },
      "",
      "#world",
    );
  }, [activeScreen]);

  /*
   * =========================================================
   * WORLD NAVIGATION
   *
   * This is also used by the bottom / side navigation.
   * =========================================================
   */

  const returnToIntro = useCallback(() => {
    if (!entered) return;

    setActiveScreen(null);

    /*
     * Return to the actual World screen,
     * NOT the intro animation.
     */
    window.history.pushState(
      {
        portfolio: true,
        world: true,
      },
      "",
      "#world",
    );
  }, [entered]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030201] text-white">
      <AnimatePresence mode="wait">

        {/* =====================================================
            INTRO
           ===================================================== */}

        {!entered ? (
          <motion.div
            key="intro"
            initial={{
              opacity: 1,
              scale: 1,
              filter: "blur(0px)",
            }}
            animate={{
              opacity: 1,
              scale: 1,
              filter: "blur(0px)",
            }}
            exit={{
              opacity: 0,
              scale: 1.12,
              filter: "blur(22px)",
            }}
            transition={{
              duration: 0.85,
              ease: [0.7, 0, 0.2, 1],
            }}
            className="min-h-screen"
          >
            <PortfolioIntro
              onEnter={enterWorld}
              leaving={introLeaving}
            />
          </motion.div>
        ) : (

          /* =====================================================
             WORLD
             ===================================================== */

          <motion.div
            key="world"
            initial={{
              opacity: 0,
              scale: 1.08,
              filter: "blur(25px)",
            }}
            animate={{
              opacity: 1,
              scale: 1,
              filter: "blur(0px)",
            }}
            transition={{
              duration: 1,
              ease: [0.2, 0.8, 0.2, 1],
            }}
            className="relative min-h-screen"
          >

            {/* =================================================
                WORLD LAYER
               ================================================= */}

            <motion.div
              animate={
                activeScreen
                  ? {
                      scale: 1.025,
                      opacity: 0.32,
                      filter: "blur(12px)",
                    }
                  : {
                      scale: 1,
                      opacity: 1,
                      filter: "blur(0px)",
                    }
              }
              transition={{
                duration: 0.65,
                ease: [0.2, 0.8, 0.2, 1],
              }}
              className="relative min-h-screen"
            >
              <PortfolioWorld
                activeSection={activeScreen}
                onNavigate={openScreen}
              />

              <WorldHUD activeSection={activeScreen} />
            </motion.div>

            {/* =================================================
                DARK OVERLAY
               ================================================= */}

            <motion.div
              initial={false}
              animate={{
                opacity: activeScreen ? 0.5 : 0,
              }}
              transition={{
                duration: 0.55,
                ease: "easeOut",
              }}
              className="pointer-events-none fixed inset-0 z-[60] bg-black"
            />

            {/* =================================================
                SPECIAL SCREEN
               ================================================= */}

            <AnimatePresence mode="wait">
              {activeScreen && (
                <motion.div
                  key={activeScreen}
                  initial={{
                    opacity: 0,
                    scale: 0.82,
                    y: 35,
                    filter: "blur(18px)",
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    filter: "blur(0px)",
                  }}
                  exit={{
                    opacity: 0,
                    scale: 1.08,
                    y: -25,
                    filter: "blur(16px)",
                  }}
                  transition={{
                    duration: 0.65,
                    ease: [0.2, 0.8, 0.2, 1],
                  }}
                  className="fixed inset-0 z-[100] overflow-hidden"
                >

                  {/* SCREEN BACKDROP */}

                  <div className="absolute inset-0 bg-[#030201]/90 backdrop-blur-3xl" />

                  {/* GOLD AURA */}

                  <div className="pointer-events-none absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300/[0.06] blur-[160px]" />

                  {/* PURPLE AURA */}

                  <div className="pointer-events-none absolute left-[-15%] top-[20%] h-[450px] w-[450px] rounded-full bg-purple-500/[0.045] blur-[150px]" />

                  {/* BLUE AURA */}

                  <div className="pointer-events-none absolute bottom-[-15%] right-[-10%] h-[500px] w-[500px] rounded-full bg-blue-500/[0.045] blur-[170px]" />

                  {/* =================================================
                      SCREEN TOP CONTROL
                     ================================================= */}

                  <div className="fixed left-0 right-0 top-0 z-[120] flex items-center justify-between px-6 py-6 lg:px-10">

                    <button
                      type="button"
                      onClick={closeScreen}
                      className="group flex items-center gap-3 text-[9px] uppercase tracking-[0.28em] text-white/35 transition hover:text-white"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.025] transition group-hover:border-amber-300/30 group-hover:bg-amber-300/[0.06]">
                        ←
                      </span>

                      Back to World
                    </button>

                    <div className="text-right">
                      <p className="text-[8px] uppercase tracking-[0.35em] text-amber-300/50">
                        Ruchishya World
                      </p>

                      <p className="mt-1 text-[7px] uppercase tracking-[0.3em] text-white/20">
                        Interactive Portfolio
                      </p>
                    </div>
                  </div>

                  {/* =================================================
                      SCREEN CONTENT
                     ================================================= */}

                  <div className="relative z-[110] h-[100dvh] overflow-hidden">

                    {activeScreen === "about" && <About />}

                    {activeScreen === "skills" && <Skills />}

                    {activeScreen === "projects" && <Projects />}

                    {activeScreen === "education" && <Education />}

                    {activeScreen === "certifications" && (
                      <Certifications />
                    )}

                    {activeScreen === "contact" && <Contact />}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* =================================================
                WORLD NAVIGATION
               ================================================= */}

            <div className="relative z-[150]">
              <WorldNavigation
                activeScreen={activeScreen}
                onNavigate={openScreen}
                onReturn={returnToIntro}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}