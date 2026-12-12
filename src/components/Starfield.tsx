import { useEffect, useRef } from "react";

type StarfieldProps = {
  theme: "light" | "dark";
  activeSlide?: number;
  slideDirection?: 1 | -1;
  warpTrigger?: number;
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
  driftVx: number;
  driftVy: number;
  ox: number;
  oy: number;
  ovx: number;
  ovy: number;
  glowBoost: number;
};

type TrailPoint = {
  x: number;
  y: number;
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
  trail: TrailPoint[];
  sparkCooldown: number;
};

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  radius: number;
};

export function Starfield({
  theme,
  activeSlide = 0,
  slideDirection = 1,
  warpTrigger = 0,
}: StarfieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const slideRef = useRef(activeSlide);
  const directionRef = useRef<1 | -1>(slideDirection);
  const pendingWarpRef = useRef(0);

  useEffect(() => {
    slideRef.current = activeSlide;
  }, [activeSlide]);

  useEffect(() => {
    directionRef.current = slideDirection;
  }, [slideDirection]);

  useEffect(() => {
    if (warpTrigger > 0) {
      pendingWarpRef.current += 1;
    }
  }, [warpTrigger]);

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
    const stars: BgStar[] = Array.from({ length: 175 }, (_, i) => {
      const layer = i % 3;
      const z = layer === 0 ? 0.35 : layer === 1 ? 0.65 : 1.0;
      const driftAngle = -0.25 + (Math.random() - 0.5) * 0.45;
      const driftSpeed = (2 + Math.random() * 5) * z;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: (0.6 + Math.random() * 1.45) * (0.65 + z * 0.45),
        z,
        baseAlpha: 0.25 + Math.random() * 0.65,
        twinkleSpeed: 0.6 + Math.random() * 1.6,
        twinklePhase: Math.random() * Math.PI * 2,
        tint: tints[i % 5 === 0 ? 1 : i % 7 === 0 ? 2 : 0],
        driftVx: Math.cos(driftAngle) * driftSpeed,
        driftVy: Math.sin(driftAngle) * driftSpeed + 1.1 * z,
        ox: 0,
        oy: 0,
        ovx: 0,
        ovy: 0,
        glowBoost: 0,
      };
    });

    const createShootingStar = (
      initialDelay = 0,
      energyBoost = 1,
    ): ShootingStar => {
      const angle = (20 + Math.random() * 18) * (Math.PI / 180);
      const speed = (780 + Math.random() * 480) * energyBoost;
      const startX = Math.random() * width * 0.85 - width * 0.1;
      const startY = Math.random() * height * 0.45 - height * 0.05;
      return {
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: (130 + Math.random() * 130) * energyBoost,
        width: (1.4 + Math.random() * 1.1) * (energyBoost > 1 ? 1.15 : 1),
        life: 0,
        maxLife: 0.72 + Math.random() * 0.52,
        delay: initialDelay,
        trail: [{ x: startX, y: startY }],
        sparkCooldown: 0,
      };
    };

    const shootingStars: ShootingStar[] = [
      createShootingStar(0.15),
      createShootingStar(0.85),
    ];
    const sparks: Spark[] = [];

    const pointer = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      lastX: -9999,
      lastY: -9999,
      active: false,
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!pointer.active) {
        pointer.lastX = e.clientX;
        pointer.lastY = e.clientY;
      } else {
        pointer.lastX = pointer.x;
        pointer.lastY = pointer.y;
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.vx = Math.max(-900, Math.min(900, (pointer.x - pointer.lastX) * 28));
      pointer.vy = Math.max(-900, Math.min(900, (pointer.y - pointer.lastY) * 28));
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.vx = 0;
      pointer.vy = 0;
    };

    const drawShootingStar = (s: ShootingStar, alpha: number) => {
      const points =
        s.trail.length >= 2
          ? s.trail
          : [
              {
                x: s.x - (s.vx / (Math.hypot(s.vx, s.vy) || 1)) * s.length,
                y: s.y - (s.vy / (Math.hypot(s.vx, s.vy) || 1)) * s.length,
              },
              { x: s.x, y: s.y },
            ];

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      const totalSegments = points.length - 1;
      for (let i = 0; i < totalSegments; i++) {
        const p0 = points[i];
        const p1 = points[i + 1];
        const t = (i + 1) / totalSegments;
        const segAlpha = alpha * Math.pow(t, 1.7);
        const segWidth = Math.max(0.35, s.width * t);

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        if (isDark) {
          ctx.strokeStyle =
            t > 0.72
              ? `rgba(224, 242, 254, ${segAlpha})`
              : t > 0.35
                ? `rgba(56, 189, 248, ${segAlpha * 0.85})`
                : `rgba(99, 102, 241, ${segAlpha * 0.55})`;
        } else {
          ctx.strokeStyle =
            t > 0.72
              ? `rgba(2, 132, 199, ${segAlpha * 0.8})`
              : t > 0.35
                ? `rgba(14, 165, 233, ${segAlpha * 0.55})`
                : `rgba(99, 102, 241, ${segAlpha * 0.3})`;
        }
        ctx.lineWidth = segWidth;
        ctx.stroke();
      }

      const headRadius = s.width * 3.4;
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

    const brightNodes: { x: number; y: number }[] = [];

    const drawBgStarsAndConstellations = (
      timeSec: number,
      dt: number,
      warpStrength: number,
      warpDir: 1 | -1,
    ) => {
      const disruptRadius = 140;
      const maxOffset = 64;
      const springK = 14;
      const damping = Math.exp(-4.2 * dt);

      brightNodes.length = 0;

      for (const star of stars) {
        if (dt > 0) {
          const warpDrift = warpStrength * 340 * star.z * -warpDir;
          star.x = (star.x + (star.driftVx + warpDrift) * dt + width) % width;
          star.y = (star.y + star.driftVy * dt + height) % height;
        }

        const baseX = star.x % width;
        const baseY = star.y % height;

        if (dt > 0) {
          const curX = baseX + star.ox;
          const curY = baseY + star.oy;

          if (pointer.active) {
            const dx = curX - pointer.x;
            const dy = curY - pointer.y;
            const dist = Math.hypot(dx, dy);

            if (dist < disruptRadius && dist > 0.001) {
              const falloff = Math.pow(1 - dist / disruptRadius, 2);
              const nx = dx / dist;
              const ny = dy / dist;
              const repelForce = 920 * falloff * (0.55 + star.z * 0.45);

              star.ovx += (nx * repelForce + pointer.vx * 0.45 * falloff) * dt;
              star.ovy += (ny * repelForce + pointer.vy * 0.45 * falloff) * dt;
              star.glowBoost = Math.max(star.glowBoost, falloff);
            }
          }

          star.ovx += -star.ox * springK * dt;
          star.ovy += -star.oy * springK * dt;
          star.ovx *= damping;
          star.ovy *= damping;

          star.ox += star.ovx * dt;
          star.oy += star.ovy * dt;

          const offsetMag = Math.hypot(star.ox, star.oy);
          if (offsetMag > maxOffset) {
            const scale = maxOffset / offsetMag;
            star.ox *= scale;
            star.oy *= scale;
          }

          star.glowBoost = Math.max(0, star.glowBoost - dt * 2.2);
        }

        const drawX = baseX + star.ox;
        const drawY = baseY + star.oy;

        if (star.z >= 0.65) {
          brightNodes.push({ x: drawX, y: drawY });
        }

        const twinkle =
          0.55 + 0.45 * Math.sin(timeSec * star.twinkleSpeed + star.twinklePhase);
        const alpha = Math.min(
          1,
          (star.baseAlpha * twinkle + star.glowBoost * 0.45 + warpStrength * 0.25) *
            (isDark ? 1 : 0.5),
        );
        const radius = star.radius * (1 + star.glowBoost * 0.55);

        let fill: string;
        if (isDark) {
          fill =
            star.tint === "sky" || star.glowBoost > 0.25
              ? `rgba(125, 211, 252, ${alpha})`
              : star.tint === "indigo"
                ? `rgba(165, 180, 252, ${alpha})`
                : `rgba(248, 250, 252, ${alpha})`;
        } else {
          fill =
            star.tint === "sky" || star.glowBoost > 0.25
              ? `rgba(14, 165, 233, ${alpha})`
              : star.tint === "indigo"
                ? `rgba(99, 102, 241, ${alpha})`
                : `rgba(100, 116, 139, ${alpha})`;
        }

        // Subtle horizontal warp streak during slide transitions
        if (warpStrength > 0.04) {
          const streakLen = warpStrength * 26 * star.z;
          ctx.strokeStyle = fill;
          ctx.lineWidth = Math.max(0.8, radius * 1.15);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(drawX, drawY);
          ctx.lineTo(drawX + streakLen * warpDir, drawY);
          ctx.stroke();
        } else {
          ctx.fillStyle = fill;
          ctx.beginPath();
          ctx.arc(drawX, drawY, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Delicate constellation filaments between nearby bright stars
      const linkDist = 105;
      const linkDistSq = linkDist * linkDist;
      ctx.lineWidth = 0.7;
      for (let i = 0; i < brightNodes.length; i++) {
        const a = brightNodes[i];
        for (let j = i + 1; j < brightNodes.length; j++) {
          const b = brightNodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq > linkDistSq) continue;

          const dist = Math.sqrt(dSq);
          let lineAlpha = (1 - dist / linkDist) * (isDark ? 0.075 : 0.05);

          if (pointer.active) {
            const mx = (a.x + b.x) * 0.5 - pointer.x;
            const my = (a.y + b.y) * 0.5 - pointer.y;
            const pDist = Math.hypot(mx, my);
            if (pDist < 170) {
              lineAlpha += (1 - pDist / 170) * (isDark ? 0.22 : 0.14);
            }
          }

          ctx.strokeStyle = isDark
            ? `rgba(125, 211, 252, ${lineAlpha})`
            : `rgba(2, 132, 199, ${lineAlpha})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    };

    if (reducedMotion) {
      ctx.clearRect(0, 0, width, height);
      drawBgStarsAndConstellations(0, 0, 0, 1);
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
          trail: [],
          sparkCooldown: 0,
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
          trail: [],
          sparkCooldown: 0,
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
    let warpRemaining = 0;
    const WARP_DURATION = 0.55;

    const frame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const timeSec = now / 1000;

      // Consume pending slide-transition warp impulse
      if (pendingWarpRef.current > 0) {
        pendingWarpRef.current = 0;
        warpRemaining = WARP_DURATION;
        if (shootingStars.length < 6) {
          shootingStars.push(createShootingStar(0, 1.25));
          shootingStars.push(createShootingStar(0.12, 1.15));
        }
      }

      if (warpRemaining > 0) {
        warpRemaining = Math.max(0, warpRemaining - dt);
      }
      const warpStrength =
        warpRemaining > 0 ? Math.pow(warpRemaining / WARP_DURATION, 1.4) : 0;

      const ptrDecay = Math.exp(-10 * dt);
      pointer.vx *= ptrDecay;
      pointer.vy *= ptrDecay;

      ctx.clearRect(0, 0, width, height);
      drawBgStarsAndConstellations(
        timeSec,
        dt,
        warpStrength,
        directionRef.current,
      );

      spawnTimer += dt;
      if (spawnTimer >= nextSpawnInterval && shootingStars.length < 4) {
        shootingStars.push(createShootingStar(0));
        spawnTimer = 0;
        nextSpawnInterval = 1.2 + Math.random() * 1.6;
      }

      const meteorDisruptRadius = 170;

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        if (s.delay > 0) {
          s.delay -= dt;
          continue;
        }

        s.life += dt;
        s.sparkCooldown = Math.max(0, s.sparkCooldown - dt);

        if (pointer.active) {
          const dx = s.x - pointer.x;
          const dy = s.y - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < meteorDisruptRadius && dist > 0.001) {
            const falloff = Math.pow(1 - dist / meteorDisruptRadius, 1.5);
            const nx = dx / dist;
            const ny = dy / dist;
            const currentSpeed = Math.hypot(s.vx, s.vy) || 850;

            s.vx += (nx * 2400 * falloff + pointer.vx * 1.4 * falloff) * dt;
            s.vy += (ny * 2400 * falloff + pointer.vy * 1.4 * falloff) * dt;

            const newSpeed = Math.hypot(s.vx, s.vy) || 1;
            const clampedSpeed = Math.max(
              650,
              Math.min(1450, Math.max(currentSpeed, newSpeed)),
            );
            s.vx = (s.vx / newSpeed) * clampedSpeed;
            s.vy = (s.vy / newSpeed) * clampedSpeed;

            if (dist < 110 && s.sparkCooldown <= 0) {
              const count = 4 + Math.floor(Math.random() * 3);
              for (let k = 0; k < count; k++) {
                const scatterAngle = Math.random() * Math.PI * 2;
                const scatterSpeed = 90 + Math.random() * 220;
                sparks.push({
                  x: s.x,
                  y: s.y,
                  vx: s.vx * 0.25 + Math.cos(scatterAngle) * scatterSpeed,
                  vy: s.vy * 0.25 + Math.sin(scatterAngle) * scatterSpeed,
                  life: 0,
                  maxLife: 0.35 + Math.random() * 0.3,
                  radius: 0.9 + Math.random() * 1.2,
                });
              }
              s.sparkCooldown = 0.18;
            }
          }
        }

        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > 14) {
          s.trail.shift();
        }

        const progress = s.life / s.maxLife;
        if (
          progress >= 1 ||
          s.x < -s.length - 120 ||
          s.x > width + s.length + 120 ||
          s.y < -s.length - 120 ||
          s.y > height + s.length + 120
        ) {
          shootingStars.splice(i, 1);
          continue;
        }

        const fadeIn = Math.min(progress / 0.16, 1);
        const fadeOut = 1 - Math.max((progress - 0.55) / 0.45, 0);
        const alpha = Math.max(0, Math.min(1, fadeIn * fadeOut));
        drawShootingStar(s, alpha);
      }

      const sparkDrag = Math.exp(-3.5 * dt);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.life += dt;
        if (sp.life >= sp.maxLife) {
          sparks.splice(i, 1);
          continue;
        }

        sp.vx *= sparkDrag;
        sp.vy *= sparkDrag;
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;

        const spAlpha = (1 - sp.life / sp.maxLife) * (isDark ? 0.95 : 0.7);
        ctx.fillStyle = isDark
          ? `rgba(186, 230, 253, ${spAlpha})`
          : `rgba(2, 132, 199, ${spAlpha})`;
        ctx.beginPath();
        ctx.arc(
          sp.x,
          sp.y,
          sp.radius * (1 - (sp.life / sp.maxLife) * 0.4),
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(frame);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handlePointerLeave);
    window.addEventListener("blur", handlePointerLeave);
    animationFrameId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
    };
  }, [theme]);

  const parallaxX = (activeSlide - 1.5) * -4.5;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Multi-layer cosmic nebula clouds with smooth slide parallax */}
      <div
        className="absolute inset-0 transition-transform duration-1000 ease-out"
        style={{ transform: `translate3d(${parallaxX}%, 0, 0)` }}
      >
        <div
          className="
            absolute -top-48 left-1/2 -translate-x-1/2 w-[68rem] h-[36rem] rounded-full blur-3xl
            bg-radial from-sky-400/22 via-indigo-400/12 to-transparent
            dark:from-sky-500/18 dark:via-indigo-600/18 dark:to-transparent
            animate-pulse-slow
          "
        />
        <div
          className="
            absolute -bottom-32 -left-24 w-[48rem] h-[32rem] rounded-full blur-3xl
            bg-radial from-violet-300/18 via-sky-300/10 to-transparent
            dark:from-violet-600/15 dark:via-sky-500/10 dark:to-transparent
          "
        />
        <div
          className="
            absolute top-1/3 -right-24 w-[44rem] h-[30rem] rounded-full blur-3xl
            bg-radial from-cyan-300/15 via-indigo-300/10 to-transparent
            dark:from-cyan-500/12 dark:via-indigo-500/12 dark:to-transparent
          "
        />
      </div>
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
