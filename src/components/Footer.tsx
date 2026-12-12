import { ChevronLeft, ChevronRight, Github, Linkedin, Mail } from "lucide-react";
import { developer } from "../shared/data";
import type { SlideMeta } from "./Nav";

type FooterProps = {
  slides: readonly SlideMeta[];
  activeSlide: number;
  onSelectSlide: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
};

export function Footer({
  slides,
  activeSlide,
  onSelectSlide,
  onPrev,
  onNext,
}: FooterProps) {
  const isFirst = activeSlide === 0;
  const isLast = activeSlide === slides.length - 1;
  const current = slides[activeSlide];

  return (
    <footer className="fixed bottom-3 sm:bottom-4 inset-x-0 z-40 px-4 sm:px-6 pointer-events-none">
      <div
        className="
          pointer-events-auto max-w-7xl mx-auto rounded-full
          border border-slate-200/80 dark:border-white/10
          bg-white/75 dark:bg-slate-950/75 backdrop-blur-xl
          shadow-lg shadow-slate-900/5 dark:shadow-black/35
          px-3.5 sm:px-5 h-12 flex items-center justify-between gap-3
        "
      >
        {/* Left: Social links + subtle copyright */}
        <div className="flex items-center gap-2">
          <a
            href={developer.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
            className="
              p-1.5 rounded-full text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-white/5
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
            title="LinkedIn"
            className="
              p-1.5 rounded-full text-slate-600 dark:text-slate-400
              hover:text-sky-600 dark:hover:text-sky-400 hover:bg-slate-100/80 dark:hover:bg-white/5
              transition-colors
            "
          >
            <Linkedin className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${developer.email}`}
            aria-label="Send email"
            title={developer.email}
            className="
              p-1.5 rounded-full text-slate-600 dark:text-slate-400
              hover:text-sky-600 dark:hover:text-sky-400 hover:bg-slate-100/80 dark:hover:bg-white/5
              transition-colors
            "
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
          </a>
          <span className="hidden lg:inline-block ml-2 pl-3 border-l border-slate-200/80 dark:border-white/10 font-mono text-[11px] text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} {developer.name}
          </span>
        </div>

        {/* Center: Constellation slide progress */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5" role="tablist" aria-label="Slides">
            {slides.map((slide, index) => {
              const isActive = index === activeSlide;
              const isPassed = index < activeSlide;
              return (
                <div key={slide.id} className="flex items-center gap-1.5">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Slide ${index + 1}: ${slide.label}`}
                    title={slide.label}
                    onClick={() => onSelectSlide(index)}
                    className={`
                      rounded-full transition-all duration-300 cursor-pointer
                      ${
                        isActive
                          ? "w-7 h-2 bg-sky-500 dark:bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.65)]"
                          : isPassed
                            ? "w-2.5 h-2 bg-sky-400/55 hover:bg-sky-400"
                            : "w-2.5 h-2 bg-slate-300 dark:bg-white/20 hover:bg-slate-400 dark:hover:bg-white/40"
                      }
                    `}
                  />
                  {index < slides.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={`w-3 h-px ${
                        isPassed
                          ? "bg-sky-400/60"
                          : "bg-slate-200 dark:bg-white/10"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>

          <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
            <span className="text-sky-600 dark:text-sky-400 font-semibold">
              0{activeSlide + 1}
            </span>
            <span className="opacity-45"> / 0{slides.length}</span>
            <span className="hidden md:inline text-slate-400 dark:text-slate-500">
              {" "}
              · {current?.label}
            </span>
          </span>
        </div>

        {/* Right: Prev / Next controls */}
        <div className="flex items-center gap-1.5">
          <span className="hidden xl:inline-block mr-1.5 font-mono text-[11px] text-slate-400 dark:text-slate-500">
            ← → keys
          </span>
          <button
            type="button"
            onClick={onPrev}
            disabled={isFirst}
            aria-label="Previous slide"
            className="
              w-8 h-8 rounded-full flex items-center justify-center
              border border-slate-200/80 dark:border-white/10
              bg-slate-100/80 dark:bg-white/5
              text-slate-700 dark:text-slate-200
              hover:border-sky-400/60 hover:text-sky-600 dark:hover:text-sky-400
              disabled:opacity-35 disabled:pointer-events-none
              transition-all cursor-pointer
            "
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={isLast}
            aria-label="Next slide"
            className="
              w-8 h-8 rounded-full flex items-center justify-center
              bg-slate-900 text-white dark:bg-sky-400 dark:text-slate-950
              hover:bg-sky-600 dark:hover:bg-sky-300
              disabled:opacity-35 disabled:pointer-events-none
              transition-all cursor-pointer
            "
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
