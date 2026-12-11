import { ArrowRight, ChevronDown, Github, Linkedin, Mail } from "lucide-react";
import type { Developer } from "../shared/types";
import { TypewriterText } from "../shared/components/TypewriterText";

type HeroProps = {
  sectionsRef: React.RefObject<{
    [key: string]: HTMLElement | null;
  }>;
  developer: Developer;
  tagline: string;
  scrollToSection: (sectionId: string) => void;
};

export function Hero({
  sectionsRef,
  developer,
  tagline,
  scrollToSection,
}: HeroProps) {
  return (
    <section
      id="hero"
      ref={(el) => {
        sectionsRef.current["hero"] = el;
      }}
      className="min-h-screen flex flex-col justify-center items-center relative pt-28 pb-16 px-4 sm:px-6"
    >
      <div className="max-w-4xl mx-auto w-full text-center flex flex-col items-center">
        {/* Eyebrow badge */}
        <div
          className="
            inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full mb-8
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

        {/* Name heading */}
        <TypewriterText
          text={developer.name}
          speed={90}
          className="
            text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6
            bg-linear-to-b from-slate-900 via-slate-800 to-slate-600
            dark:from-white dark:via-sky-100 dark:to-sky-400
            bg-clip-text text-transparent
            animate-slide-up
          "
        />

        {/* Lead tagline */}
        <p
          className="text-lg sm:text-2xl font-medium text-slate-800 dark:text-slate-100 max-w-2xl mx-auto mb-5 leading-snug animate-slide-up"
          style={{ animationDelay: "0.12s" }}
        >
          {tagline}
        </p>

        {/* Description */}
        <p
          className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-9 leading-relaxed animate-slide-up"
          style={{ animationDelay: "0.22s" }}
        >
          {developer.description}
        </p>

        {/* Primary & Secondary CTAs */}
        <div
          className="flex flex-wrap items-center justify-center gap-3.5 mb-9 animate-slide-up"
          style={{ animationDelay: "0.32s" }}
        >
          <button
            type="button"
            onClick={() => scrollToSection("projects")}
            className="
              inline-flex items-center gap-2 px-6 py-3 rounded-full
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

          <a
            href={`mailto:${developer.email}`}
            className="
              inline-flex items-center gap-2 px-6 py-3 rounded-full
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

        {/* Social icon row */}
        <div
          className="flex items-center justify-center gap-3 mb-14 animate-slide-up"
          style={{ animationDelay: "0.4s" }}
        >
          <a
            href={developer.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
            className="
              p-2.5 rounded-full
              border border-slate-200/80 dark:border-white/10
              bg-white/70 dark:bg-slate-900/50 backdrop-blur-md
              text-slate-600 dark:text-slate-300
              hover:text-slate-900 dark:hover:text-white
              hover:border-sky-400/50 hover:-translate-y-0.5
              transition-all duration-200
            "
          >
            <Github className="w-5 h-5" aria-hidden="true" />
          </a>
          <a
            href={developer.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
            className="
              p-2.5 rounded-full
              border border-slate-200/80 dark:border-white/10
              bg-white/70 dark:bg-slate-900/50 backdrop-blur-md
              text-slate-600 dark:text-slate-300
              hover:text-sky-600 dark:hover:text-sky-400
              hover:border-sky-400/50 hover:-translate-y-0.5
              transition-all duration-200
            "
          >
            <Linkedin className="w-5 h-5" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${developer.email}`}
            aria-label="Send email"
            title={developer.email}
            className="
              p-2.5 rounded-full
              border border-slate-200/80 dark:border-white/10
              bg-white/70 dark:bg-slate-900/50 backdrop-blur-md
              text-slate-600 dark:text-slate-300
              hover:text-sky-600 dark:hover:text-sky-400
              hover:border-sky-400/50 hover:-translate-y-0.5
              transition-all duration-200
            "
          >
            <Mail className="w-5 h-5" aria-hidden="true" />
          </a>
        </div>

        {/* Scroll cue */}
        <button
          type="button"
          onClick={() => scrollToSection("skills")}
          aria-label="Scroll to skills section"
          className="
            group flex flex-col items-center gap-1.5
            text-slate-400 dark:text-slate-500
            hover:text-sky-600 dark:hover:text-sky-400
            transition-colors cursor-pointer
          "
        >
          <span className="font-mono text-[11px] uppercase tracking-widest">
            Scroll
          </span>
          <ChevronDown
            className="w-5 h-5 animate-bounce text-sky-500 dark:text-sky-400"
            aria-hidden="true"
          />
        </button>
      </div>
    </section>
  );
}
