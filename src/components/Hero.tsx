import {
  ArrowRight,
  Briefcase,
  Code2,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import type { Developer } from "../shared/types";
import { TypewriterText } from "../shared/components/TypewriterText";

type HeroProps = {
  developer: Developer;
  tagline: string;
  onSelectSlide: (index: number) => void;
  skillsCount: number;
  experienceCount: number;
  projectsCount: number;
};

export function Hero({
  developer,
  tagline,
  onSelectSlide,
  skillsCount,
  experienceCount,
  projectsCount,
}: HeroProps) {
  return (
    <section
      id="hero"
      className="w-full max-w-7xl mx-auto py-2 sm:py-4"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-center">
        {/* Left: Editorial headline, tagline, bio, CTAs */}
        <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
          <div
            className="
              inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full mb-5
              border border-slate-200/80 dark:border-white/10
              bg-white/70 dark:bg-slate-900/60 backdrop-blur-md
              shadow-xs animate-fade-in
            "
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500 dark:bg-sky-400" />
            </span>
            <span className="font-mono text-xs sm:text-sm text-slate-700 dark:text-sky-200 tracking-wide">
              Backend-First Full-Stack Engineer
            </span>
          </div>

          <TypewriterText
            text={developer.name}
            speed={85}
            className="
              text-4xl sm:text-5xl xl:text-7xl font-bold tracking-tight mb-4
              bg-linear-to-b from-slate-900 via-slate-800 to-slate-600
              dark:from-white dark:via-sky-100 dark:to-sky-400
              bg-clip-text text-transparent
            "
          />

          <p className="text-lg sm:text-2xl font-medium text-slate-800 dark:text-slate-100 max-w-2xl mb-4 leading-snug">
            {tagline}
          </p>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mb-7 leading-relaxed">
            {developer.description}
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <button
              type="button"
              onClick={() => onSelectSlide(3)}
              className="
                inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full
                bg-slate-900 text-white dark:bg-sky-400 dark:text-slate-950
                font-medium text-sm sm:text-base
                shadow-lg shadow-slate-900/15 dark:shadow-sky-400/20
                hover:scale-[1.02] hover:bg-slate-800 dark:hover:bg-sky-300
                transition-all duration-200 cursor-pointer
              "
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onSelectSlide(2)}
              className="
                inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full
                border border-slate-300/90 dark:border-white/15
                bg-white/70 dark:bg-slate-900/50 backdrop-blur-md
                text-slate-800 dark:text-slate-100
                font-medium text-sm sm:text-base
                hover:border-sky-400/60 hover:text-sky-600 dark:hover:text-sky-400
                transition-all duration-200 cursor-pointer
              "
            >
              <span>Work Experience</span>
            </button>

            <a
              href={`mailto:${developer.email}`}
              className="
                inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full
                border border-slate-300/90 dark:border-white/15
                bg-white/70 dark:bg-slate-900/50 backdrop-blur-md
                text-slate-800 dark:text-slate-100
                font-medium text-sm sm:text-base
                hover:border-sky-400/60 hover:text-sky-600 dark:hover:text-sky-400
                transition-all duration-200
              "
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Get in Touch</span>
            </a>
          </div>
        </div>

        {/* Right: Celestial Observatory Telemetry Card */}
        <div className="lg:col-span-5">
          <div
            className="
              relative rounded-3xl overflow-hidden
              border border-slate-200/80 dark:border-white/10
              bg-white/70 dark:bg-slate-900/55 backdrop-blur-xl
              p-6 sm:p-7 shadow-2xl shadow-slate-900/5 dark:shadow-black/40
            "
          >
            {/* Subtle top celestial gradient bar */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-sky-400/80 to-transparent"
            />

            <div className="flex items-center justify-between gap-2 mb-5">
              <span className="font-mono text-xs uppercase tracking-widest text-sky-600 dark:text-sky-400">
                System Overview // 01
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Available
              </span>
            </div>

            {/* Quick-jump slide metric tiles */}
            <div className="grid grid-cols-3 gap-2.5 mb-5">
              <button
                type="button"
                onClick={() => onSelectSlide(1)}
                className="
                  group text-left p-3 rounded-2xl
                  border border-slate-200/80 dark:border-white/10
                  bg-slate-50/80 dark:bg-white/[0.03]
                  hover:border-sky-400/60 hover:-translate-y-0.5
                  transition-all cursor-pointer
                "
              >
                <Code2 className="w-4 h-4 text-sky-500 dark:text-sky-400 mb-2" aria-hidden="true" />
                <div className="font-mono text-xl font-bold text-slate-900 dark:text-white">
                  {skillsCount}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                  Technologies
                </div>
              </button>

              <button
                type="button"
                onClick={() => onSelectSlide(2)}
                className="
                  group text-left p-3 rounded-2xl
                  border border-slate-200/80 dark:border-white/10
                  bg-slate-50/80 dark:bg-white/[0.03]
                  hover:border-sky-400/60 hover:-translate-y-0.5
                  transition-all cursor-pointer
                "
              >
                <Briefcase className="w-4 h-4 text-sky-500 dark:text-sky-400 mb-2" aria-hidden="true" />
                <div className="font-mono text-xl font-bold text-slate-900 dark:text-white">
                  {experienceCount}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                  Roles
                </div>
              </button>

              <button
                type="button"
                onClick={() => onSelectSlide(3)}
                className="
                  group text-left p-3 rounded-2xl
                  border border-slate-200/80 dark:border-white/10
                  bg-slate-50/80 dark:bg-white/[0.03]
                  hover:border-sky-400/60 hover:-translate-y-0.5
                  transition-all cursor-pointer
                "
              >
                <FolderGit2 className="w-4 h-4 text-sky-500 dark:text-sky-400 mb-2" aria-hidden="true" />
                <div className="font-mono text-xl font-bold text-slate-900 dark:text-white">
                  {projectsCount}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                  Systems
                </div>
              </button>
            </div>

            {/* Core focus summary rows */}
            <div className="space-y-2.5 text-xs sm:text-sm py-4 border-y border-slate-200/70 dark:border-white/10">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-slate-500 dark:text-slate-400">
                  Languages
                </span>
                <span className="font-medium text-slate-800 dark:text-slate-100 text-right">
                  Go · TypeScript · Python
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-slate-500 dark:text-slate-400">
                  Infrastructure
                </span>
                <span className="font-medium text-slate-800 dark:text-slate-100 text-right">
                  AWS · Docker · PostgreSQL · MongoDB
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-slate-500 dark:text-slate-400">
                  Featured
                </span>
                <span className="font-medium text-sky-600 dark:text-sky-400 text-right">
                  Ọjà &amp; LockKeep
                </span>
              </div>
            </div>

            {/* Quick social row */}
            <div className="pt-4 flex items-center justify-between gap-3">
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                Use ← → or scroll to navigate
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={developer.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="
                    p-2 rounded-full border border-slate-200/80 dark:border-white/10
                    text-slate-600 dark:text-slate-300
                    hover:border-sky-400/50 hover:text-slate-900 dark:hover:text-white
                    transition-colors
                  "
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={developer.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="
                    p-2 rounded-full border border-slate-200/80 dark:border-white/10
                    text-slate-600 dark:text-slate-300
                    hover:border-sky-400/50 hover:text-sky-600 dark:hover:text-sky-400
                    transition-colors
                  "
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
