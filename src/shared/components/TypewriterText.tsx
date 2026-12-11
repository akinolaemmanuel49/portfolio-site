import { useEffect, useState } from "react";

type TypewriterTextProps = {
  text: string;
  speed?: number;
  className?: string;
};

export function TypewriterText({
  text,
  speed = 90,
  className = "",
}: TypewriterTextProps) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let currentIndex = 0;

    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, currentIndex + 1));

      currentIndex++;

      if (currentIndex >= text.length) {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <h1 className={className}>
      {displayedText}
      <span
        aria-hidden="true"
        className="
          ml-1.5
          inline-block
          align-middle
          w-1
          h-[0.82em]
          rounded-full
          bg-sky-500
          dark:bg-sky-400
          animate-caret-blink
        "
      />
    </h1>
  );
}
