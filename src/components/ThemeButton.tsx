import { Moon, Sun } from "lucide-react";

type ThemeButtonProps = {
  theme: "light" | "dark";
  setTheme: React.Dispatch<React.SetStateAction<"dark" | "light">>;
};

export function ThemeButton({ theme, setTheme }: ThemeButtonProps) {
  const isDarkMode = theme === "dark";

  const toggleTheme = () => {
    setTheme(isDarkMode ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
      title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
      className="
        w-9 h-9 rounded-full flex items-center justify-center
        border border-slate-200/80 dark:border-white/10
        bg-slate-100/80 dark:bg-white/5
        text-slate-700 dark:text-slate-200
        hover:border-sky-400/50 hover:text-sky-600 dark:hover:text-sky-400
        hover:bg-sky-500/10
        transition-all duration-200 cursor-pointer
      "
    >
      {isDarkMode ? (
        <Sun className="w-4 h-4" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4" aria-hidden="true" />
      )}
    </button>
  );
}
