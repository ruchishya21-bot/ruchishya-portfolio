"use client";

import { motion } from "motion/react";
import {
  Award,
  Briefcase,
  Code2,
  GraduationCap,
  Mail,
  User,
  X,
} from "lucide-react";

type Section =
  | "about"
  | "skills"
  | "projects"
  | "education"
  | "certifications"
  | "contact"
  | null;

type NavigableSection = Exclude<Section, null>;

interface WorldNavigationProps {
  activeScreen: Section;
  onNavigate: (section: NavigableSection) => void;
  onReturn: () => void;
}

const items: {
  id: NavigableSection;
  label: string;
  icon: typeof User;
}[] = [
  {
    id: "about",
    label: "About",
    icon: User,
  },
  {
    id: "skills",
    label: "Skills",
    icon: Code2,
  },
  {
    id: "projects",
    label: "Projects",
    icon: Briefcase,
  },
  {
    id: "education",
    label: "Education",
    icon: GraduationCap,
  },
  {
    id: "certifications",
    label: "Certifications",
    icon: Award,
  },
  {
    id: "contact",
    label: "Contact",
    icon: Mail,
  },
];

export default function WorldNavigation({
  activeScreen,
  onNavigate,
  onReturn,
}: WorldNavigationProps) {
  return (
    <nav className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2">
      <div className="flex items-center gap-1 rounded-full border border-white/10 bg-[#090806]/85 p-2 shadow-2xl backdrop-blur-2xl">
        {items.map((item) => {
          const Icon = item.icon;
          const active = activeScreen === item.id;

          return (
            <motion.button
              key={item.id}
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => onNavigate(item.id)}
              className={`group relative flex h-11 items-center gap-2 rounded-full px-4 transition ${
                active
                  ? "bg-amber-300/10 text-amber-200"
                  : "text-white/35 hover:bg-white/[0.05] hover:text-white"
              }`}
            >
              <Icon size={15} strokeWidth={1.5} />

              <span className="hidden text-[8px] uppercase tracking-[0.16em] sm:block">
                {item.label}
              </span>

              {active && (
                <motion.span
                  layoutId="active-nav"
                  className="absolute inset-0 -z-10 rounded-full border border-amber-300/20"
                />
              )}
            </motion.button>
          );
        })}

        <div className="mx-1 h-6 w-px bg-white/10" />

        <button
          type="button"
          onClick={onReturn}
          className="flex h-11 w-11 items-center justify-center rounded-full text-white/25 transition hover:bg-white/[0.05] hover:text-amber-200"
          aria-label="Return to introduction"
        >
          <X size={16} />
        </button>
      </div>
    </nav>
  );
}