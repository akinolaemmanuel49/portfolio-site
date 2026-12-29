import { useState } from "react";
import { ArrowUpRight, Calendar } from "lucide-react";
import type { Experience as ExperienceType } from "../shared/types";

type ExperienceProps = {
  experiences: ExperienceType[];
};

export function Experience({ experiences }: ExperienceProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const currentExp = experiences[selectedIndex] ?? experiences[0];

  if (!currentExp) return null;

  const hasMultipleProducts = currentExp.achievements.length > 1;

  return (
    <section
      id="experience"
      className="w-full max-w-7xl mx-auto py-2 sm:py-4"
    >
      {/* Compact header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6 sm:mb-8">
        <div>
          <p className="font-mono text-xs sm:text-sm uppercase tracking-widest text-sky-600 dark:text-sky-400 mb-1.5">
            03 // Experience
          </p>
          <h2 className="text-3xl sm:text-4xl xl:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            Work Experience
          </h2>
        </div>
        <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
          Select a role to inspect shipped products &amp; impact
        </p>
      </div>

      {/* 12-column Master-Detail Constellation Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
        {/* Left: Constellation role selector */}
        <div className="lg:col-span-4 relative pl-6 sm:pl-7 flex flex-col justify-center gap-3">
          <div
            aria-hidden="true"
            className="
              absolute left-2 sm:left-2.5 top-4 bottom-4 w-px
              bg-linear-to-b from-sky-500/75 via-indigo-400/40 to-transparent
            "
          />

          {experiences.map((exp, index) => {
            const isSelected = index === selectedIndex;
            return (
              <button
                key={`${exp.company}-${index}`}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-pressed={isSelected}
                className={`
                  relative text-left rounded-2xl p-3.5 sm:p-4 border transition-all duration-200 cursor-pointer
                  backdrop-blur-xl
                  ${
                    isSelected
                      ? "bg-white/90 dark:bg-slate-900/75 border-sky-400/70 shadow-lg shadow-sky-500/10"
                      : "bg-white/60 dark:bg-slate-900/40 border-slate-200/80 dark:border-white/10 hover:border-sky-400/40"
                  }
                `}
              >
                {/* Star node */}
                <span
                  aria-hidden="true"
                  className={`
                    absolute -left-6 sm:-left-7 top-5 w-4 h-4 rounded-full
                    flex items-center justify-center
                    bg-slate-50 dark:bg-[#050816] border transition-all
                    ${
                      isSelected
                        ? "border-sky-400 scale-110 shadow-[0_0_12px_2px_rgba(56,189,248,0.5)]"
                        : "border-slate-300 dark:border-white/25"
                    }
                  `}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isSelected
                        ? "bg-sky-500 dark:bg-sky-400"
                        : "bg-slate-400 dark:bg-slate-500"
                    }`}
                  />
                </span>

                <div className="flex items-start justify-between gap-2 mb-1">
                  <span className="font-semibold text-base sm:text-lg leading-snug min-w-0 text-sky-600 dark:text-sky-400">
                    {exp.company}
                  </span>
                  <span className="shrink-0 whitespace-nowrap mt-0.5 font-mono text-[11px] px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20">
                    {exp.achievements.length}{" "}
                    {exp.achievements.length === 1 ? "product" : "products"}
                  </span>
                </div>
                <div className="text-sm font-medium text-slate-900 dark:text-white mb-1.5">
                  {exp.title}
                </div>
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  <Calendar className="w-3 h-3 text-sky-500 dark:text-sky-400" aria-hidden="true" />
                  <span>{exp.period}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Active role detail panel */}
        <article
          className="
            lg:col-span-8 rounded-3xl border border-slate-200/80 dark:border-white/10
            bg-white/75 dark:bg-slate-900/55 backdrop-blur-xl
            p-6 sm:p-7 shadow-xl shadow-slate-900/5 dark:shadow-black/30
            flex flex-col
          "
        >
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {currentExp.title}
              </h3>
              <p className="text-base font-medium text-sky-600 dark:text-sky-400 mt-0.5">
                {currentExp.company}
              </p>
            </div>
            <div
              className="
                inline-flex items-center gap-1.5 self-start
                font-mono text-xs px-3 py-1.5 rounded-full
                bg-slate-100/90 dark:bg-white/5
                border border-slate-200/80 dark:border-white/10
                text-slate-600 dark:text-slate-300
              "
            >
              <Calendar className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400" aria-hidden="true" />
              <span>{currentExp.period}</span>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
            {currentExp.description}
          </p>

          {/* Product achievement blocks (side-by-side when multiple) */}
          <div
            className={`grid grid-cols-1 gap-4 ${
              hasMultipleProducts ? "md:grid-cols-2" : ""
            }`}
          >
            {currentExp.achievements.map((ach, i) => (
              <div
                key={`${ach.product}-${i}`}
                className="
                  rounded-2xl border border-slate-200/80 dark:border-white/10
                  bg-slate-50/75 dark:bg-white/[0.03] p-4 sm:p-5
                "
              >
                {ach.url ? (
                  <a
                    href={ach.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      inline-flex items-center gap-1.5 mb-3 px-3 py-1 rounded-full
                      text-xs sm:text-sm font-semibold
                      bg-sky-500/10 text-sky-700 dark:text-sky-300
                      border border-sky-500/20
                      hover:bg-sky-500/20 hover:border-sky-400/40
                      transition-colors
                    "
                  >
                    <span>{ach.product}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span
                    className="
                      inline-flex items-center gap-1.5 mb-3 px-3 py-1 rounded-full
                      text-xs sm:text-sm font-semibold
                      bg-sky-500/10 text-sky-700 dark:text-sky-300
                      border border-sky-500/20
                    "
                  >
                    <span>{ach.product}</span>
                  </span>
                )}

                <ul className="space-y-2">
                  {ach.points.map((point, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sky-500 dark:bg-sky-400 shrink-0"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
