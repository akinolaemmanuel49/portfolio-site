import { Mail, Menu, X } from "lucide-react";
import type { Developer } from "../shared/types";
import { ThemeButton } from "./ThemeButton";

export type SlideMeta = {
  id: string;
  label: string;
};

type NavProps = {
  slides: readonly SlideMeta[];
  activeSlide: number;
  onSelectSlide: (index: number) => void;
  developer: Developer;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
  theme: "light" | "dark";
  setTheme: React.Dispatch<React.SetStateAction<"dark" | "light">>;
};

export function Nav({
  slides,
  activeSlide,
  onSelectSlide,
  developer,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  theme,
  setTheme,
}: NavProps) {
  return (
    <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div
          className="
            rounded-full border border-slate-200/80 dark:border-white/10
            bg-white/75 dark:bg-slate-950/70 backdrop-blur-xl
            shadow-lg shadow-slate-900/5 dark:shadow-black/30
            px-4 sm:px-5 h-13 sm:h-14 flex items-center justify-between gap-4
          "
        >
          {/* Brand */}
          <button
            type="button"
            onClick={() => onSelectSlide(0)}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
            aria-label="Go to overview slide"
          >
            <span
              className="
                w-2 h-2 rounded-full bg-sky-500 dark:bg-sky-400
                shadow-[0_0_10px_2px_rgba(56,189,248,0.75)]
                group-hover:scale-125 transition-transform
              "
              aria-hidden="true"
            />
            <span className="font-mono font-semibold text-sm sm:text-base tracking-tight text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors truncate">
              {developer.name}
            </span>
          </button>

          {/* Desktop slide pills */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Slide navigation"
          >
            {slides.map((slide, index) => {
              const isActive = activeSlide === index;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => onSelectSlide(index)}
                  className={`
                    text-sm font-medium px-3.5 py-1.5 rounded-full
                    transition-all duration-200 cursor-pointer border
                    ${
                      isActive
                        ? "bg-sky-500/12 text-sky-600 dark:text-sky-300 border-sky-500/30 shadow-[0_0_16px_rgba(56,189,248,0.16)]"
                        : "border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-white/5"
                    }
                  `}
                  aria-label={`Go to ${slide.label} slide`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span className="font-mono text-[11px] opacity-60 mr-1.5">
                    0{index + 1}
                  </span>
                  {slide.label}
                </button>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <ThemeButton theme={theme} setTheme={setTheme} />

            <a
              href={`mailto:${developer.email}`}
              className="
                hidden md:inline-flex items-center gap-1.5
                text-xs font-medium px-3.5 py-2 rounded-full
                bg-slate-900 text-white dark:bg-white dark:text-slate-950
                hover:bg-sky-600 dark:hover:bg-sky-300
                transition-colors duration-200
              "
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Contact</span>
            </a>

            <button
              type="button"
              className="
                md:hidden w-9 h-9 rounded-full flex items-center justify-center
                border border-slate-200/80 dark:border-white/10
                bg-slate-100/80 dark:bg-white/5
                text-slate-700 dark:text-slate-200
                hover:text-sky-600 dark:hover:text-sky-400
                transition-colors cursor-pointer
              "
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {isMobileMenuOpen && (
          <div
            className="
              md:hidden mt-2 rounded-2xl border border-slate-200/80 dark:border-white/10
              bg-white/85 dark:bg-slate-950/85 backdrop-blur-xl
              shadow-xl shadow-slate-900/10 dark:shadow-black/40 p-3
            "
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {slides.map((slide, index) => {
                const isActive = activeSlide === index;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => onSelectSlide(index)}
                    className={`
                      text-left text-sm font-medium py-2.5 px-3.5 rounded-xl transition-colors cursor-pointer flex items-center gap-2
                      ${
                        isActive
                          ? "bg-sky-500/10 text-sky-600 dark:text-sky-400"
                          : "text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-white/5"
                      }
                    `}
                    aria-label={`Go to ${slide.label} slide`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <span className="font-mono text-xs opacity-60">
                      0{index + 1}
                    </span>
                    <span>{slide.label}</span>
                  </button>
                );
              })}
              <a
                href={`mailto:${developer.email}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="
                  mt-1 flex items-center justify-center gap-2 text-sm font-medium py-2.5 px-3.5 rounded-xl
                  bg-slate-900 text-white dark:bg-sky-400 dark:text-slate-950
                  transition-colors
                "
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Get in Touch</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
