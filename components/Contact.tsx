"use client";

import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Send,
  MapPin,
  Code2,
  Globe,
} from "lucide-react";
import { useEffect } from "react";

const contacts = [
  {
    label: "EMAIL",
    value: "ruchishya21@gmail.com",
    href: "mailto:ruchishya21@gmail.com",
    icon: Mail,
  },
  {
    label: "GITHUB",
    value: "github.com/ruchishya21-bot",
    href: "https://github.com/ruchishya21-bot",
    icon: Code2,
  },
  {
    label: "LINKEDIN",
    value: "LinkedIn Profile",
    href: "https://www.linkedin.com/",
    icon: Globe,
  },
];

export default function Contact() {
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = body.style.overflow;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    return () => {
      html.style.overflow = previousHtmlOverflow;
      body.style.overflow = previousBodyOverflow;
    };
  }, []);

  return (
    <section
      id="contact"
      className="fixed inset-0 z-[105] h-[100dvh] w-screen overflow-hidden bg-[#030201] text-white"
    >
      {/* ATMOSPHERE */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300/[0.045] blur-[160px]" />

        <div className="absolute -left-32 top-[20%] h-[350px] w-[350px] rounded-full bg-purple-500/[0.025] blur-[140px]" />

        <div className="absolute -bottom-32 -right-20 h-[400px] w-[400px] rounded-full bg-blue-500/[0.02] blur-[150px]" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(0,0,0,0.7)_100%)]" />

        <div className="absolute left-1/2 top-0 h-full w-px bg-white/[0.025]" />

        <div className="absolute left-0 top-1/2 h-px w-full bg-white/[0.025]" />
      </div>

      {/* TOP */}

      <div className="absolute left-6 right-6 top-24 z-30 flex items-start justify-between sm:left-8 sm:right-8 lg:left-10 lg:right-10 lg:top-28">
        <div className="flex items-center gap-4">
          <span className="h-px w-10 bg-amber-400/70" />

          <span className="text-[9px] uppercase tracking-[0.4em] text-amber-300/70">
            05 — Contact
          </span>
        </div>

        <div className="hidden text-right sm:block">
          <p className="text-[8px] uppercase tracking-[0.3em] text-white/25">
            Ruchishya
          </p>

          <p className="mt-1 text-[7px] uppercase tracking-[0.3em] text-white/15">
            Open to opportunities
          </p>
        </div>
      </div>

      {/* MAIN */}

      <div className="relative z-20 flex h-full items-center px-6 pb-16 pt-32 sm:px-8 lg:px-10 lg:pt-36">
        <div className="mx-auto grid w-full max-w-6xl gap-5 lg:grid-cols-[0.8fr_1.2fr]">

          {/* LEFT */}

          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[34px] border border-white/[0.08] bg-white/[0.018] p-7 backdrop-blur-xl sm:p-9"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber-300/[0.055] blur-[90px]" />

            <div className="relative">
              <p className="text-[8px] uppercase tracking-[0.35em] text-white/25">
                Let&apos;s connect
              </p>

              <h1 className="mt-5 text-5xl font-semibold tracking-[-0.07em] sm:text-6xl">
                Let&apos;s
                <br />
                <span className="text-white/25">
                  build something.
                </span>
              </h1>

              <p className="mt-7 max-w-sm text-sm leading-7 text-white/40">
                Have an opportunity, project or idea worth discussing?
                I&apos;d love to hear from you.
              </p>
            </div>

            <div className="relative">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-amber-300/15 bg-amber-300/[0.04]">
                  <MapPin
                    size={14}
                    strokeWidth={1.2}
                    className="text-amber-300/60"
                  />
                </div>

                <div>
                  <p className="text-[7px] uppercase tracking-[0.25em] text-white/20">
                    Based in
                  </p>

                  <p className="mt-1 text-xs text-white/40">
                    India
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{
              opacity: 0,
              x: 40,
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
            className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[34px] border border-white/[0.08] bg-white/[0.018] p-7 backdrop-blur-xl sm:p-9"
          >
            <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-purple-500/[0.035] blur-[100px]" />

            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-[8px] uppercase tracking-[0.35em] text-amber-300/60">
                  Transmission
                </p>

                <p className="mt-2 text-xs text-white/25">
                  Choose a channel
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400/70" />

                <span className="text-[7px] uppercase tracking-[0.25em] text-emerald-300/50">
                  Available
                </span>
              </div>
            </div>

            <div className="relative mt-8 space-y-3">
              {contacts.map((contact, index) => {
                const Icon = contact.icon;

                return (
                  <motion.a
                    key={contact.label}
                    href={contact.href}
                    target={
                      contact.href.startsWith("http")
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      contact.href.startsWith("http")
                        ? "noreferrer"
                        : undefined
                    }
                    initial={{
                      opacity: 0,
                      y: 15,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      delay: 0.35 + index * 0.1,
                      duration: 0.5,
                    }}
                    className="group flex items-center justify-between rounded-2xl border border-white/[0.07] bg-black/20 p-4 transition-all duration-300 hover:border-amber-300/25 hover:bg-amber-300/[0.025]"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.025]">
                        <Icon
                          size={16}
                          strokeWidth={1.3}
                          className="text-amber-300/55 transition group-hover:text-amber-300"
                        />
                      </div>

                      <div>
                        <p className="text-[7px] uppercase tracking-[0.3em] text-white/20">
                          {contact.label}
                        </p>

                        <p className="mt-1 text-xs text-white/45">
                          {contact.value}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.2}
                      className="text-white/20 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-300"
                    />
                  </motion.a>
                );
              })}
            </div>

            <motion.a
              href="mailto:ruchishya21@gmail.com"
              initial={{
                opacity: 0,
                scale: 0.97,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                delay: 0.65,
                duration: 0.6,
              }}
              className="group relative mt-7 flex items-center justify-between overflow-hidden rounded-2xl border border-amber-300/20 bg-amber-300/[0.045] p-5 transition-all duration-500 hover:border-amber-300/40 hover:bg-amber-300/[0.08]"
            >
              <div className="relative flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-300/20 bg-amber-300/[0.06]">
                  <Send
                    size={16}
                    strokeWidth={1.2}
                    className="text-amber-300/70"
                  />
                </div>

                <div>
                  <p className="text-[7px] uppercase tracking-[0.3em] text-amber-300/50">
                    Start a conversation
                  </p>

                  <p className="mt-1 text-sm font-medium text-white/70">
                    Say hello
                  </p>
                </div>
              </div>

              <ArrowRight
                size={18}
                strokeWidth={1.2}
                className="text-amber-300/60 transition-transform duration-300 group-hover:translate-x-1"
              />
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* BOTTOM */}

      <div className="absolute bottom-5 left-6 right-6 z-30 flex items-center justify-between sm:left-8 sm:right-8 lg:left-10 lg:right-10">
        <span className="text-[7px] uppercase tracking-[0.35em] text-white/15">
          Contact / 05
        </span>

        <span className="text-[7px] uppercase tracking-[0.35em] text-white/15">
          Open to opportunities
        </span>
      </div>
    </section>
  );
}