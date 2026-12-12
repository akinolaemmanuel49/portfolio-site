import { useState, useEffect, useRef, useCallback } from "react";
import {
  developer,
  experiences,
  projects,
  skills,
  tagline,
} from "./shared/data";
import { Footer } from "./components/Footer";
import { Projects } from "./components/Projects";
import { Hero } from "./components/Hero";
import { Skills } from "./components/Skills";
import { Experience } from "./components/Experience";
import { Nav, type SlideMeta } from "./components/Nav";
import { Starfield } from "./components/Starfield";
import { CelestialCursor } from "./components/CelestialCursor";

const SLIDES: readonly SlideMeta[] = [
  { id: "hero", label: "Overview" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
];

function App() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [warpTrigger, setWarpTrigger] = useState<number>(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const slideScrollRef = useRef<HTMLDivElement | null>(null);
  const activeSlideRef = useRef(activeSlide);
  const wheelLockRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    activeSlideRef.current = activeSlide;
  }, [activeSlide]);

  useEffect(() => {
    const root = document.documentElement;

    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  const goToSlide = useCallback((targetIndex: number) => {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, targetIndex));
    const current = activeSlideRef.current;

    if (clamped === current) {
      setIsMobileMenuOpen(false);
      return;
    }

    setSlideDirection(clamped > current ? 1 : -1);
    setActiveSlide(clamped);
    setWarpTrigger((prev) => prev + 1);
    setIsMobileMenuOpen(false);

    if (slideScrollRef.current) {
      slideScrollRef.current.scrollTop = 0;
    }
  }, []);

  const goPrev = useCallback(() => {
    goToSlide(activeSlideRef.current - 1);
  }, [goToSlide]);

  const goNext = useCallback(() => {
    goToSlide(activeSlideRef.current + 1);
  }, [goToSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "Home") {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goToSlide(SLIDES.length - 1);
      } else if (e.key >= "1" && e.key <= String(SLIDES.length)) {
        goToSlide(Number(e.key) - 1);
      }
    };

    const handleWheel = (e: WheelEvent) => {
      const now = performance.now();
      if (now - wheelLockRef.current < 650) {
        return;
      }

      const deltaY = e.deltaY;
      const deltaX = e.deltaX;
      const useHorizontal = Math.abs(deltaX) > Math.abs(deltaY);
      const primaryDelta = useHorizontal ? deltaX : deltaY;

      if (Math.abs(primaryDelta) < 25) return;

      // Allow inner scroll if slide overflows vertically on smaller viewports
      if (!useHorizontal && slideScrollRef.current) {
        const el = slideScrollRef.current;
        const canScroll = el.scrollHeight > el.clientHeight + 4;
        if (canScroll) {
          const atTop = el.scrollTop <= 2;
          const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
          if ((primaryDelta < 0 && !atTop) || (primaryDelta > 0 && !atBottom)) {
            return;
          }
        }
      }

      wheelLockRef.current = now;
      if (primaryDelta > 0) {
        goNext();
      } else {
        goPrev();
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const start = touchStartRef.current;
      const touch = e.changedTouches[0];
      touchStartRef.current = null;
      if (!start || !touch) return;

      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) {
          goNext();
        } else {
          goPrev();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [goNext, goPrev, goToSlide]);

  const slideAnimationClass =
    slideDirection === 1
      ? "animate-slide-enter-next"
      : "animate-slide-enter-prev";

  return (
    <div className="h-dvh w-screen overflow-hidden relative bg-slate-50 text-slate-900 dark:bg-[#050816] dark:text-slate-100 transition-colors duration-300">
      <Starfield
        theme={theme}
        activeSlide={activeSlide}
        slideDirection={slideDirection}
        warpTrigger={warpTrigger}
      />
      <CelestialCursor theme={theme} />

      <div className="relative z-10 h-full flex flex-col">
        <Nav
          slides={SLIDES}
          activeSlide={activeSlide}
          onSelectSlide={goToSlide}
          developer={developer}
          isMobileMenuOpen={isMobileMenuOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
          theme={theme}
          setTheme={setTheme}
        />

        <main className="flex-1 min-h-0 pt-20 pb-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
          <div
            ref={slideScrollRef}
            className="slide-scroll w-full max-h-full overflow-y-auto py-2"
          >
            <div key={activeSlide} className={slideAnimationClass}>
              {activeSlide === 0 && (
                <Hero
                  developer={developer}
                  tagline={tagline}
                  onSelectSlide={goToSlide}
                  skillsCount={skills.length}
                  experienceCount={experiences.length}
                  projectsCount={projects.length}
                />
              )}

              {activeSlide === 1 && <Skills skills={skills} />}

              {activeSlide === 2 && <Experience experiences={experiences} />}

              {activeSlide === 3 && <Projects projects={projects} />}
            </div>
          </div>
        </main>

        <Footer
          slides={SLIDES}
          activeSlide={activeSlide}
          onSelectSlide={goToSlide}
          onPrev={goPrev}
          onNext={goNext}
        />
      </div>
    </div>
  );
}

export default App;
