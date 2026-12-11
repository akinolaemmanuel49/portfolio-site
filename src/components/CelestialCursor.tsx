import { useEffect, useRef } from "react";

type CelestialCursorProps = {
  theme: "light" | "dark";
};

type TrailSample = {
  x: number;
  y: number;
  age: number;
};

type ClickSpark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  maxAge: number;
  size: number;
};

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], input, textarea, select, label';

export function CelestialCursor({ theme }: CelestialCursorProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!finePointer || reducedMotion) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const root = document.documentElement;
    root.classList.add("has-celestial-cursor");

    const isDark = theme === "dark";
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

    const state = {
      x: -100,
      y: -100,
      ringX: -100,
      ringY: -100,
      ringRadius: 14,
      starAngle: 0,
      visible: false,
      isHovering: false,
      isPressed: false,
    };

    const trail: TrailSample[] = [];
    const sparks: ClickSpark[] = [];
    const TRAIL_TTL = 0.22;

    const handleMouseMove = (e: MouseEvent) => {
      if (!state.visible) {
        state.ringX = e.clientX;
        state.ringY = e.clientY;
      }
      state.x = e.clientX;
      state.y = e.clientY;
      state.visible = true;

      const target = e.target as Element | null;
      state.isHovering = Boolean(target?.closest(INTERACTIVE_SELECTOR));

      const last = trail[trail.length - 1];
      if (!last || Math.hypot(e.clientX - last.x, e.clientY - last.y) >= 2) {
        trail.push({ x: e.clientX, y: e.clientY, age: 0 });
        if (trail.length > 18) {
          trail.shift();
        }
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      state.isPressed = true;
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI * 2 * i) / 6 + (Math.random() - 0.5) * 0.4;
        const speed = 75 + Math.random() * 65;
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          age: 0,
          maxAge: 0.32 + Math.random() * 0.1,
          size: 1.4 + Math.random() * 0.9,
        });
      }
    };

    const handleMouseUp = () => {
      state.isPressed = false;
    };

    const handleHide = () => {
      state.visible = false;
      state.isPressed = false;
      state.isHovering = false;
      trail.length = 0;
    };

    const drawFourPointStar = (
      cx: number,
      cy: number,
      outerR: number,
      innerR: number,
      angle: number,
    ) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const a = (i * Math.PI) / 4;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) {
          ctx.moveTo(px, py);
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.closePath();
      ctx.restore();
    };

    let animationFrameId = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Update trail ages
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].age += dt;
        if (trail[i].age >= TRAIL_TTL) {
          trail.splice(i, 1);
        }
      }

      // Draw tapered comet trail
      if (trail.length >= 2) {
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let i = 0; i < trail.length - 1; i++) {
          const p0 = trail[i];
          const p1 = trail[i + 1];
          const lifeRatio = 1 - p1.age / TRAIL_TTL;
          const posRatio = (i + 1) / (trail.length - 1);
          const alpha = Math.max(0, lifeRatio * posRatio * (isDark ? 0.65 : 0.45));
          const lineW = Math.max(0.5, 2.4 * posRatio * lifeRatio);

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = isDark
            ? posRatio > 0.55
              ? `rgba(125, 211, 252, ${alpha})`
              : `rgba(129, 140, 248, ${alpha})`
            : posRatio > 0.55
              ? `rgba(2, 132, 199, ${alpha})`
              : `rgba(99, 102, 241, ${alpha})`;
          ctx.lineWidth = lineW;
          ctx.stroke();
        }
        ctx.restore();
      }

      // Update & draw click starburst sparks
      const drag = Math.exp(-5 * dt);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.age += dt;
        if (sp.age >= sp.maxAge) {
          sparks.splice(i, 1);
          continue;
        }
        sp.vx *= drag;
        sp.vy *= drag;
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;

        const alpha = (1 - sp.age / sp.maxAge) * (isDark ? 0.9 : 0.75);
        ctx.fillStyle = isDark
          ? `rgba(186, 230, 253, ${alpha})`
          : `rgba(2, 132, 199, ${alpha})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * (1 - (sp.age / sp.maxAge) * 0.4), 0, Math.PI * 2);
        ctx.fill();
      }

      if (state.visible) {
        // Smooth orbital halo tracking
        const follow = 1 - Math.exp(-18 * dt);
        state.ringX += (state.x - state.ringX) * follow;
        state.ringY += (state.y - state.ringY) * follow;

        const targetRadius = state.isPressed ? 10 : state.isHovering ? 21 : 14;
        state.ringRadius += (targetRadius - state.ringRadius) * (1 - Math.exp(-16 * dt));

        // Gentle rotation on interactive elements
        state.starAngle += (state.isHovering ? 2.2 : 0.45) * dt;

        // Soft ambient glow behind core
        const glowRadius = state.isHovering ? 24 : 16;
        const glow = ctx.createRadialGradient(
          state.x,
          state.y,
          0,
          state.x,
          state.y,
          glowRadius,
        );
        if (isDark) {
          glow.addColorStop(0, "rgba(56, 189, 248, 0.25)");
          glow.addColorStop(1, "rgba(56, 189, 248, 0)");
        } else {
          glow.addColorStop(0, "rgba(2, 132, 199, 0.14)");
          glow.addColorStop(1, "rgba(2, 132, 199, 0)");
        }
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(state.x, state.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // Orbital hairline ring
        ctx.save();
        ctx.beginPath();
        ctx.arc(state.ringX, state.ringY, state.ringRadius, 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? state.isHovering
            ? "rgba(56, 189, 248, 0.8)"
            : "rgba(186, 230, 253, 0.45)"
          : state.isHovering
            ? "rgba(2, 132, 199, 0.8)"
            : "rgba(15, 23, 42, 0.35)";
        ctx.lineWidth = state.isHovering ? 1.5 : 1.1;
        ctx.stroke();
        ctx.restore();

        // Zero-lag 4-point starlight core
        const outerR = state.isPressed ? 5.5 : state.isHovering ? 8.5 : 6.5;
        const innerR = outerR * 0.28;
        drawFourPointStar(state.x, state.y, outerR, innerR, state.starAngle);
        ctx.fillStyle = isDark ? "#f0f9ff" : "#0284c7";
        ctx.fill();

        // Crisp center pinpoint
        ctx.fillStyle = isDark ? "#ffffff" : "#0f172a";
        ctx.beginPath();
        ctx.arc(state.x, state.y, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(frame);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("mouseleave", handleHide);
    window.addEventListener("blur", handleHide);
    animationFrameId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mouseleave", handleHide);
      window.removeEventListener("blur", handleHide);
      root.classList.remove("has-celestial-cursor");
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-9999 block w-full h-full"
    />
  );
}
