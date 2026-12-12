import { useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Server,
} from "lucide-react";
import type { Project, ProjectImage } from "../shared/types";

type ProjectsProps = {
  projects: Project[];
};

function ProjectPreview({ project }: { project: Project }) {
  const slides: ProjectImage[] =
    project.images && project.images.length > 0
      ? project.images
      : [{ src: project.image, caption: `${project.title} preview` }];

  const [activeIndex, setActiveIndex] = useState(0);
  const currentIndex = activeIndex >= slides.length ? 0 : activeIndex;
  const activeSlide = slides[currentIndex];
  const hasMultiple = slides.length > 1;

  const groups = slides.reduce<string[]>((acc, slide) => {
    if (slide.group && !acc.includes(slide.group)) {
      acc.push(slide.group);
    }
    return acc;
  }, []);
  const hasMultipleGroups = groups.length > 1;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const jumpToGroup = (groupName: string) => {
    const idx = slides.findIndex((slide) => slide.group === groupName);
    if (idx !== -1) {
      setActiveIndex(idx);
    }
  };

  return (
    <div
      className="
        group relative aspect-16/10 w-full h-full min-h-[240px]
        rounded-3xl overflow-hidden
        border border-slate-200/80 dark:border-white/10
        bg-slate-900 shadow-2xl shadow-slate-900/10 dark:shadow-black/45
      "
    >
      <img
        src={activeSlide.src}
        alt={
          activeSlide.group
            ? `${project.title} (${activeSlide.group}) — ${activeSlide.caption}`
            : activeSlide.caption
        }
        loading="lazy"
        className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-slate-950/75 via-slate-950/10 to-transparent pointer-events-none"
      />

      {hasMultiple && (
        <>
          <div
            className={`
              absolute top-3.5 left-3.5 px-3 py-1 rounded-full
              bg-slate-950/75 backdrop-blur-md border border-white/15
              font-mono text-[11px] text-slate-100 truncate
              ${hasMultipleGroups ? "max-w-[48%]" : "max-w-[calc(100%-5.5rem)]"}
            `}
          >
            {hasMultipleGroups
              ? activeSlide.caption
              : activeSlide.group
                ? `${activeSlide.group} · ${activeSlide.caption}`
                : activeSlide.caption}
          </div>

          {hasMultipleGroups && (
            <div
              className="
                absolute top-3.5 right-3.5 flex items-center gap-0.5 p-0.5 rounded-full
                bg-slate-950/75 backdrop-blur-md border border-white/15
              "
              role="group"
              aria-label="Screenshot product view"
            >
              {groups.map((groupName) => {
                const isGroupActive = activeSlide.group === groupName;
                return (
                  <button
                    key={groupName}
                    type="button"
                    onClick={() => jumpToGroup(groupName)}
                    aria-pressed={isGroupActive}
                    className={`
                      px-2.5 py-0.5 rounded-full font-mono text-[11px] transition-colors cursor-pointer
                      ${
                        isGroupActive
                          ? "bg-sky-400 text-slate-950 font-semibold"
                          : "text-slate-200 hover:text-white"
                      }
                    `}
                  >
                    {groupName}
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous screenshot"
            className="
              absolute left-3 top-1/2 -translate-y-1/2
              w-9 h-9 rounded-full flex items-center justify-center
              bg-slate-950/70 backdrop-blur-md border border-white/15
              text-white hover:bg-sky-500 hover:border-sky-400
              transition-colors cursor-pointer
            "
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next screenshot"
            className="
              absolute right-3 top-1/2 -translate-y-1/2
              w-9 h-9 rounded-full flex items-center justify-center
              bg-slate-950/70 backdrop-blur-md border border-white/15
              text-white hover:bg-sky-500 hover:border-sky-400
              transition-colors cursor-pointer
            "
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/65 backdrop-blur-md border border-white/10">
            {slides.map((slide, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={`${slide.src}-${idx}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View screenshot ${idx + 1}: ${slide.caption}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`
                    h-1.5 rounded-full transition-all duration-200 cursor-pointer
                    ${
                      isActive
                        ? "w-5 bg-sky-400"
                        : "w-1.5 bg-white/40 hover:bg-white/70"
                    }
                  `}
                />
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export function Projects({ projects }: ProjectsProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeProject = projects[selectedIndex] ?? projects[0];

  if (!activeProject) return null;

  return (
    <section
      id="projects"
      className="w-full max-w-7xl mx-auto py-2 sm:py-4"
    >
      {/* Compact header + project switcher */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-5 sm:mb-6">
        <div>
          <p className="font-mono text-xs sm:text-sm uppercase tracking-widest text-sky-600 dark:text-sky-400 mb-1.5">
            04 // Featured Work
          </p>
          <h2 className="text-3xl sm:text-4xl xl:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            Featured Projects
          </h2>
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Select featured project"
        >
          {projects.map((project, index) => {
            const isSelected = index === selectedIndex;
            const shortLabel = project.title.split("–")[0].trim();
            return (
              <button
                key={project.title}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedIndex(index)}
                className={`
                  font-mono text-xs sm:text-sm px-4 py-2 rounded-full border transition-all duration-200 cursor-pointer
                  ${
                    isSelected
                      ? "bg-slate-900 text-white border-slate-900 dark:bg-sky-400 dark:text-slate-950 dark:border-sky-400 shadow-md shadow-sky-500/15"
                      : "bg-white/65 dark:bg-slate-900/50 text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-white/10 hover:border-sky-400/50 hover:text-slate-900 dark:hover:text-white"
                  }
                `}
              >
                0{index + 1} · {shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* 12-column Widescreen Project Spotlight */}
      <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Widescreen Screenshot Gallery */}
        <div className="lg:col-span-7 flex">
          <ProjectPreview key={activeProject.title} project={activeProject} />
        </div>

        {/* Right: Project Details, Sides, Tech & Links */}
        <div
          className="
            lg:col-span-5 rounded-3xl border border-slate-200/80 dark:border-white/10
            bg-white/75 dark:bg-slate-900/55 backdrop-blur-xl
            p-5 sm:p-6 flex flex-col shadow-xl shadow-slate-900/5 dark:shadow-black/30
          "
        >
          {activeProject.subtitle && (
            <p className="font-mono text-[11px] text-sky-600 dark:text-sky-400 uppercase tracking-wider mb-1">
              {activeProject.subtitle}
            </p>
          )}

          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-2">
            {activeProject.title}
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
            {activeProject.description}
          </p>

          {/* Two-sided product breakdown */}
          {activeProject.sides && activeProject.sides.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
              {activeProject.sides.map((side) => (
                <div
                  key={side.name}
                  className="
                    rounded-xl border border-slate-200/80 dark:border-white/10
                    bg-slate-50/80 dark:bg-white/[0.03]
                    p-3 flex flex-col
                  "
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-sky-500 dark:bg-sky-400 shrink-0"
                    />
                    <h4 className="font-semibold text-xs sm:text-sm text-slate-900 dark:text-white">
                      {side.name}
                    </h4>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed mt-1 mb-2.5">
                    {side.summary}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-1.5">
                    {side.appUrl && (
                      <a
                        href={side.appUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium
                          bg-slate-900 text-white dark:bg-sky-400 dark:text-slate-950
                          hover:bg-sky-600 dark:hover:bg-sky-300
                          transition-colors
                        "
                      >
                        <span>Web App</span>
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                    {side.apiUrl && (
                      <a
                        href={side.apiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium
                          border border-slate-300/80 dark:border-white/15
                          text-slate-700 dark:text-slate-200
                          hover:border-sky-400/60 hover:text-sky-600 dark:hover:text-sky-400
                          transition-colors
                        "
                      >
                        <Server className="w-3 h-3" aria-hidden="true" />
                        <span>API</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tech pills */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {activeProject.tech.map((tech, i) => (
              <span
                key={`${tech}-${i}`}
                className="
                  font-mono text-[11px] px-2 py-0.5 rounded-full
                  bg-sky-500/10 text-sky-700 dark:text-sky-300
                  border border-sky-500/20
                "
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action bar */}
          <div className="mt-auto pt-4 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap items-center gap-2">
            {activeProject.liveUrl && (
              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium
                  bg-slate-900 text-white dark:bg-sky-400 dark:text-slate-950
                  hover:bg-sky-600 dark:hover:bg-sky-300
                  transition-colors
                "
              >
                <span>Live Site</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}

            {activeProject.demoUrl && (
              <a
                href={activeProject.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium
                  bg-slate-900 text-white dark:bg-sky-400 dark:text-slate-950
                  hover:bg-sky-600 dark:hover:bg-sky-300
                  transition-colors
                "
              >
                <span>
                  {activeProject.demoUrl.includes("youtu")
                    ? "Watch Demo"
                    : "Live Demo"}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}

            {activeProject.githubUrl && (
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium
                  border border-slate-300/90 dark:border-white/15
                  text-slate-700 dark:text-slate-200
                  hover:border-sky-400/60 hover:text-sky-600 dark:hover:text-sky-400
                  transition-colors
                "
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Source Code</span>
              </a>
            )}

            {activeProject.apiUrl && (
              <a
                href={activeProject.apiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium
                  border border-slate-300/90 dark:border-white/15
                  text-slate-700 dark:text-slate-200
                  hover:border-sky-400/60 hover:text-sky-600 dark:hover:text-sky-400
                  transition-colors
                "
              >
                <Server className="w-3.5 h-3.5" aria-hidden="true" />
                <span>API</span>
              </a>
            )}
          </div>
        </div>
      </article>
    </section>
  );
}
