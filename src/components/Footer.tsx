import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { developer } from "../shared/data";

type FooterProps = {
  scrollToSection: (sectionId: string) => void;
};

export function Footer({ scrollToSection }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-slate-950/70 backdrop-blur-xl py-12 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Top callout */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 pb-8 border-b border-slate-200/70 dark:border-white/10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-sky-600 dark:text-sky-400 mb-1.5">
              Open to opportunities
            </p>
            <p className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
              Let&apos;s build something remarkable together
            </p>
          </div>

          <a
            href={`mailto:${developer.email}`}
            className="
              inline-flex items-center justify-center gap-2 self-start sm:self-auto
              px-5 py-2.5 rounded-full text-sm font-medium
              bg-slate-900 text-white dark:bg-sky-400 dark:text-slate-950
              hover:bg-sky-600 dark:hover:bg-sky-300
              transition-colors
            "
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>{developer.email}</span>
          </a>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} {developer.name} • All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={developer.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="
                p-2 rounded-full border border-slate-200/80 dark:border-white/10
                text-slate-600 dark:text-slate-400
                hover:text-slate-900 dark:hover:text-white hover:border-sky-400/50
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
              className="
                p-2 rounded-full border border-slate-200/80 dark:border-white/10
                text-slate-600 dark:text-slate-400
                hover:text-sky-600 dark:hover:text-sky-400 hover:border-sky-400/50
                transition-colors
              "
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${developer.email}`}
              aria-label="Send email"
              className="
                p-2 rounded-full border border-slate-200/80 dark:border-white/10
                text-slate-600 dark:text-slate-400
                hover:text-sky-600 dark:hover:text-sky-400 hover:border-sky-400/50
                transition-colors
              "
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => scrollToSection("hero")}
              aria-label="Back to top"
              className="
                ml-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full
                border border-slate-200/80 dark:border-white/10
                font-mono text-xs text-slate-600 dark:text-slate-300
                hover:border-sky-400/50 hover:text-sky-600 dark:hover:text-sky-400
                transition-colors cursor-pointer
              "
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
