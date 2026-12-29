import { useMemo, useState } from "react";
import type { Skill } from "../shared/types";
import { categoryOrder } from "../shared/data";

type Props = {
  skills: Skill[];
};

export function Skills({ skills }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const { orderedSkills, categories } = useMemo(() => {
    const grouped = skills.reduce(
      (acc, skill) => {
        (acc[skill.category] ||= []).push(skill);
        return acc;
      },
      {} as Record<string, Skill[]>,
    );

    const availableCategories = categoryOrder.filter(
      (category) => (grouped[category] || []).length > 0,
    );

    const flat = availableCategories.flatMap(
      (category) => grouped[category] || [],
    );

    return {
      orderedSkills: flat,
      categories: ["All", ...availableCategories],
    };
  }, [skills]);

  const visibleSkills =
    selectedCategory === "All"
      ? orderedSkills
      : orderedSkills.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="w-full max-w-7xl mx-auto py-2 sm:py-4">
      {/* Compact widescreen header + filter bar */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <p className="font-mono text-xs sm:text-sm uppercase tracking-widest text-sky-600 dark:text-sky-400 mb-1.5">
            02 // Tech Stack
          </p>
          <h2 className="text-3xl sm:text-4xl xl:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            Skills &amp; Technologies
          </h2>
        </div>

        <div
          className="flex flex-wrap gap-1.5 sm:gap-2"
          role="tablist"
          aria-label="Filter skills by category"
        >
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`
                  font-mono text-xs px-3 py-1.5 rounded-full border transition-all duration-200 cursor-pointer
                  ${
                    isSelected
                      ? "bg-slate-900 text-white border-slate-900 dark:bg-sky-400 dark:text-slate-950 dark:border-sky-400 shadow-xs"
                      : "bg-white/65 dark:bg-slate-900/50 text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-white/10 hover:border-sky-400/50 hover:text-slate-900 dark:hover:text-white"
                  }
                `}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact horizontal widescreen tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {visibleSkills.map((skill) => (
          <div
            key={skill.name}
            className="
              group flex items-center gap-3 p-3.5 rounded-2xl
              border border-slate-200/80 dark:border-white/10
              bg-white/70 dark:bg-slate-900/50 backdrop-blur-md
              hover:-translate-y-0.5 hover:border-sky-400/50
              hover:shadow-lg hover:shadow-sky-500/10
              transition-all duration-200
            "
          >
            <div
              className="
                w-10 h-10 rounded-xl p-1.5 shrink-0
                bg-slate-100/90 dark:bg-white/90
                flex items-center justify-center shadow-xs
                group-hover:scale-105 transition-transform duration-200
              "
            >
              <img
                src={skill.icon ?? `/assets/icons/${skill.name}.png`}
                alt={skill.name}
                loading="lazy"
                className="w-full h-full object-contain pointer-events-none"
              />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">
                {skill.name}
              </div>
              <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {skill.category}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
