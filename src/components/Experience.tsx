import { ArrowUpRight, Calendar } from "lucide-react";
import type { Experience as ExperienceType } from "../shared/types";

type ExperienceProps = {
  sectionsRef: React.RefObject<{
    [key: string]: HTMLElement | null;
  }>;
  experiences: ExperienceType[];
};

export function Experience({ sectionsRef, experiences }: ExperienceProps) {
  return (
    <section
      id="experience"
      ref={(el) => {
        sectionsRef.current.experience = el;
      }}
      className="py-24 sm:py-28 px-4 sm:px-6"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="mb-12 sm:mb-14">
          <p className="font-mono text-xs sm:text-sm uppercase tracking-widest text-sky-600 dark:text-sky-400 mb-2">
            02 // Experience
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            Work Experience
          </h2>
        </div>

        {/* Constellation timeline */}
        <div className="relative pl-6 sm:pl-10 space-y-8">
          {/* Vertical gradient line */}
          <div
            aria-hidden="true"
            className="
              absolute left-2 sm:left-3.5 top-2 bottom-2 w-px
              bg-linear-to-b from-sky-500/70 via-indigo-400/40 to-transparent
            "
          />

          {experiences.map((exp, index) => (
            <article key={`${exp.company}-${index}`} className="relative group">
              {/* Glowing star node */}
              <span
                aria-hidden="true"
                className="
                  absolute -left-6 sm:-left-10 top-7
                  w-4 h-4 sm:w-5 sm:h-5 rounded-full
                  flex items-center justify-center
                  bg-slate-50 dark:bg-[#050816]
                  border border-sky-400/60
                  shadow-[0_0_12px_2px_rgba(56,189,248,0.35)]
                  group-hover:scale-110 transition-transform duration-200
                "
              >
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500 dark:bg-sky-400" />
              </span>

              <div
                className="
                  rounded-2xl border border-slate-200/80 dark:border-white/10
                  bg-white/75 dark:bg-slate-900/50 backdrop-blur-xl
                  p-6 sm:p-8
                  hover:border-sky-400/45 hover:shadow-xl hover:shadow-sky-500/5
                  transition-all duration-300
                "
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                      {exp.title}
                    </h3>
                    <p className="text-base sm:text-lg font-medium text-sky-600 dark:text-sky-400 mt-0.5">
                      {exp.company}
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
                    <span>{exp.period}</span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {exp.description}
                </p>

                {/* Product achievements */}
                <div className="space-y-6">
                  {exp.achievements.map((ach, i) => (
                    <div
                      key={`${ach.product}-${i}`}
                      className="pt-5 border-t border-slate-200/70 dark:border-white/10 first:pt-0 first:border-t-0"
                    >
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

                      <ul className="space-y-2.5">
                        {ach.points.map((point, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-500 dark:bg-sky-400 shrink-0"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
