import { useState, useEffect, useRef } from "react";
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
import { Nav } from "./components/Nav";
import { Starfield } from "./components/Starfield";
import { CelestialCursor } from "./components/CelestialCursor";

function App() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;

    // system preference fallback
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  const [activeSection, setActiveSection] = useState<string>("hero");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const sectionsRef = useRef<{ [key: string]: HTMLElement | null }>({});

  useEffect(() => {
    const root = document.documentElement;

    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const observerOptions: IntersectionObserverInit = {
      root: null,
      rootMargin: "-40% 0px -55% 0px",
      threshold: 0,
    };

    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions,
    );

    Object.values(sectionsRef.current).forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    sectionsRef.current[sectionId]?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen relative bg-slate-50 text-slate-900 dark:bg-[#050816] dark:text-slate-100 transition-colors duration-300">
      <Starfield theme={theme} />
      <CelestialCursor theme={theme} />

      <div className="relative z-10">
        <Nav
          activeSection={activeSection}
          scrollToSection={scrollToSection}
          developer={developer}
          isMobileMenuOpen={isMobileMenuOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
          theme={theme}
          setTheme={setTheme}
        />

        <main>
          <Hero
            sectionsRef={sectionsRef}
            developer={developer}
            tagline={tagline}
            scrollToSection={scrollToSection}
          />

          <Skills sectionsRef={sectionsRef} skills={skills} />

          <Experience sectionsRef={sectionsRef} experiences={experiences} />

          <Projects projects={projects} sectionsRef={sectionsRef} />
        </main>

        <Footer scrollToSection={scrollToSection} />
      </div>
    </div>
  );
}

export default App;
