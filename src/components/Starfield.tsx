import { useEffect, useRef } from "react";

type StarfieldProps = {
  theme: "light" | "dark";
};

type BgStar = {
  x: number;
  y: number;
  radius: number;
  z: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  tint: "white" | "sky" | "indigo";
};

type ShootingStar = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  width: number;
  life: number;
  maxLife: number;
  delay: number;
};

export function Starfield({ theme }: StarfieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isDark = theme === "dark";
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const tints: BgStar["tint"][] = ["white", "sky", "indigo"];
    const stars: BgStar[] = Array.from({ length: 165 }, (_, i) => {
      const layer = i % 3;
      const z = layer === 0 ? 0.35 : layer === 1 ? 0.65 : 1.0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: (0.6 + Math.random() * 1.4) * (0.65 + z * 0.45),
        z,
        baseAlpha: 0.25 + Math.random() * 0.65,
        twinkleSpeed: 0.6 + Math.random() * 1.6,
        twinklePhase: Math.random() * Math.PI * 2,
        tint: tints[i % 5 === 0 ? 1 : i % 7 === 0 ? 2 : 0],
      };
    });

    const createShootingStar = (initialDelay = 0): ShootingStar => {
      const angle = (22 + Math.random() * 16) * (Math.PI / 180);
      const speed = 780 + Math.random() * 480;
      return {
        x: Math.random() * width * 0.85 - width * 0.1,
        y: Math.random() * height * 0.45 - height * 0.05,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 130 + Math.random() * 130,
        width: 1.4 + Math.random() * 1.1,
        life: 0,
        maxLife: 0.75 + Math.random() * 0.55,
        delay: initialDelay,
      };
    };

    const shootingStars: ShootingStar[] = [
      createShootingStar(0.15),
      createShootingStar(0.85),
    ];

    const drawShootingStar = (s: ShootingStar, alpha: number) => {
      const speed = Math.hypot(s.vx, s.vy);
      if (speed === 0) return;

      const ux = s.vx / speed;
      const uy = s.vy / speed;
      const tailX = s.x - ux * s.length;
      const tailY = s.y - uy * s.length;

      const gradient = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
      if (isDark) {
        gradient.addColorStop(0, `rgba(240, 249, 255, ${alpha})`);
        gradient.addColorStop(0.2, `rgba(56, 189, 248, ${alpha * 0.85})`);
        gradient.addColorStop(0.6, `rgba(99, 102, 241, ${alpha * 0.35})`);
        gradient.addColorStop(1, "rgba(99, 102, 241, 0)");
      } else {
        gradient.addColorStop(0, `rgba(2, 132, 199, ${alpha * 0.75})`);
        gradient.addColorStop(0.3, `rgba(14, 165, 233, ${alpha * 0.45})`);
        gradient.addColorStop(0.7, `rgba(99, 102, 241, ${alpha * 0.2})`);
        gradient.addColorStop(1, "rgba(99, 102, 241, 0)");
      }

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(tailX, tailY);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = s.width;
      ctx.lineCap = "round";
      ctx.stroke();

      // Luminous meteor head
      const headRadius = s.width * 3.2;
      const headGlow = ctx.createRadialGradient(
        s.x,
        s.y,
        0,
        s.x,
        s.y,
        headRadius,
      );
      if (isDark) {
        headGlow.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
        headGlow.addColorStop(0.45, `rgba(125, 211, 252, ${alpha * 0.65})`);
        headGlow.addColorStop(1, "rgba(56, 189, 248, 0)");
      } else {
        headGlow.addColorStop(0, `rgba(2, 132, 199, ${alpha * 0.7})`);
        headGlow.addColorStop(0.5, `rgba(56, 189, 248, ${alpha * 0.3})`);
        headGlow.addColorStop(1, "rgba(56, 189, 248, 0)");
      }
      ctx.fillStyle = headGlow;
      ctx.beginPath();
      ctx.arc(s.x, s.y, headRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawBgStars = (timeSec: number, scrollY: number) => {
      for (const star of stars) {
        const twinkle =
          0.55 + 0.45 * Math.sin(timeSec * star.twinkleSpeed + star.twinklePhase);
        const alpha = star.baseAlpha * twinkle * (isDark ? 1 : 0.45);
        const parallaxOffset = (scrollY * star.z * 0.12) % height;
        const drawY = (star.y - parallaxOffset + height) % height;
        const drawX = star.x % width;

        let fill: string;
        if (isDark) {
          fill =
            star.tint === "sky"
              ? `rgba(125, 211, 252, ${alpha})`
              : star.tint === "indigo"
                ? `rgba(165, 180, 252, ${alpha})`
                : `rgba(248, 250, 252, ${alpha})`;
        } else {
          fill =
            star.tint === "sky"
              ? `rgba(14, 165, 233, ${alpha})`
              : star.tint === "indigo"
                ? `rgba(99, 102, 241, ${alpha})`
                : `rgba(100, 116, 139, ${alpha})`;
        }

        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.arc(drawX, drawY, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (reducedMotion) {
      ctx.clearRect(0, 0, width, height);
      drawBgStars(0, 0);
      drawShootingStar(
        {
          x: width * 0.36,
          y: height * 0.24,
          vx: 850,
          vy: 420,
          length: 160,
          width: 1.8,
          life: 0.4,
          maxLife: 1,
          delay: 0,
        },
        0.75,
      );
      drawShootingStar(
        {
          x: width * 0.78,
          y: height * 0.38,
          vx: 800,
          vy: 380,
          length: 140,
          width: 1.5,
          life: 0.4,
          maxLife: 1,
          delay: 0,
        },
        0.6,
      );
      window.addEventListener("resize", resize);
      return () => window.removeEventListener("resize", resize);
    }

    let animationFrameId = 0;
    let lastTime = performance.now();
    let spawnTimer = 0.6;
    let nextSpawnInterval = 1.4;

    const frame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const timeSec = now / 1000;
      const scrollY = window.scrollY;

      ctx.clearRect(0, 0, width, height);
      drawBgStars(timeSec, scrollY);

      spawnTimer += dt;
      if (spawnTimer >= nextSpawnInterval && shootingStars.length < 4) {
        shootingStars.push(createShootingStar(0));
        spawnTimer = 0;
        nextSpawnInterval = 1.2 + Math.random() * 1.6;
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        if (s.delay > 0) {
          s.delay -= dt;
          continue;
        }

        s.life += dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;

        const progress = s.life / s.maxLife;
        if (progress >= 1 || s.x - s.length > width + 100 || s.y - s.length > height + 100) {
          shootingStars.splice(i, 1);
          continue;
        }

        const fadeIn = Math.min(progress / 0.16, 1);
        const fadeOut = 1 - Math.max((progress - 0.55) / 0.45, 0);
        const alpha = Math.max(0, Math.min(1, fadeIn * fadeOut));
        drawShootingStar(s, alpha);
      }

      animationFrameId = requestAnimationFrame(frame);
    };

    window.addEventListener("resize", resize);
    animationFrameId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
    };
  }, [theme]);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle atmospheric nebula / daylight sky gradients */}
      <div
        className="
          absolute -top-40 left-1/2 -translate-x-1/2 w-[56rem] h-[34rem] rounded-full blur-3xl
          bg-radial from-sky-400/20 via-indigo-400/10 to-transparent
          dark:from-sky-500/15 dark:via-indigo-600/15 dark:to-transparent
          animate-pulse-slow
        "
      />
      <div
        className="
          absolute bottom-0 right-0 w-[40rem] h-[30rem] rounded-full blur-3xl
          bg-radial from-indigo-300/15 via-cyan-300/10 to-transparent
          dark:from-indigo-500/10 dark:via-cyan-500/10 dark:to-transparent
        "
      />
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
