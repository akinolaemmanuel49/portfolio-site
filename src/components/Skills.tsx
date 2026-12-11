import { useMemo, useState } from "react";
import type { Skill } from "../shared/types";
import { categoryOrder } from "../shared/data";

type Props = {
  sectionsRef: React.RefObject<{
    [key: string]: HTMLElement | null;
  }>;
  skills: Skill[];
};

export function Skills({ sectionsRef, skills }: Props) {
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
    <section
      id="skills"
      ref={(el) => {
        sectionsRef.current.skills = el;
      }}
      className="py-24 sm:py-28 px-4 sm:px-6"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="mb-10 sm:mb-12">
          <p className="font-mono text-xs sm:text-sm uppercase tracking-widest text-sky-600 dark:text-sky-400 mb-2">
            01 // Tech Stack
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              Skills &amp; Technologies
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
              Core languages, frameworks, databases, and cloud tooling I use in production.
            </p>
          </div>
        </div>

        {/* Category filter pills */}
        <div
          className="flex flex-wrap gap-2 mb-8"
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
                  font-mono text-xs px-3.5 py-1.5 rounded-full border transition-all duration-200 cursor-pointer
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

        {/* Skills grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
          {visibleSkills.map((skill) => (
            <div
              key={skill.name}
              className="
                group flex flex-col items-center text-center p-4 rounded-2xl
                border border-slate-200/80 dark:border-white/10
                bg-white/70 dark:bg-slate-900/50 backdrop-blur-md
                hover:-translate-y-1 hover:border-sky-400/50
                hover:shadow-lg hover:shadow-sky-500/10
                transition-all duration-200
              "
            >
              <div
                className="
                  w-12 h-12 rounded-xl mb-3 p-2
                  bg-slate-100/90 dark:bg-white/90
                  flex items-center justify-center shadow-xs
                  group-hover:scale-105 transition-transform duration-200
                "
              >
                <img
                  src={`/assets/icons/${skill.name}.png`}
                  alt={skill.name}
                  loading="lazy"
                  className="w-full h-full object-contain pointer-events-none"
                />
              </div>
              <span className="text-sm font-medium text-slate-800 dark:text-slate-100 leading-tight">
                {skill.name}
              </span>
              <span className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                {skill.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
