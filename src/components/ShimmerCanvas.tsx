import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  radius: number;
  speed: number;
  opacity: number;
  life: number;
  maxLife: number;
  freq: number;
  offset: number;
  dx: number;
}

export function ShimmerCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const rafRef = useRef<number>(0);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const PARTICLE_COUNT = isMobile ? 20 : 40;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resize();

    const createParticle = (): Particle => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      return {
        x: Math.random() * w,
        y: h + Math.random() * 100,
        radius: 1 + Math.random() * 3,
        speed: 0.3 + Math.random() * 0.7,
        opacity: 0,
        life: 0,
        maxLife: 200 + Math.random() * 200,
        freq: 0.002 + Math.random() * 0.003,
        offset: Math.random() * Math.PI * 2,
        dx: 0,
      };
    };

    particlesRef.current = Array.from({ length: PARTICLE_COUNT }, createParticle);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    canvas.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      timeRef.current++;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      const mouse = mouseRef.current;

      ctx.clearRect(0, 0, w, h);

      particlesRef.current.forEach((p) => {
        p.life++;

        // Fade in/out
        if (p.life < 30) {
          p.opacity = (p.life / 30) * 0.6;
        } else if (p.life > p.maxLife - 30) {
          p.opacity = ((p.maxLife - p.life) / 30) * 0.6;
        }

        // Movement
        p.y -= p.speed;
        p.x += Math.sin(timeRef.current * p.freq + p.offset) * 0.3;

        // Mouse repulsion
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150 && dist > 0) {
          const force = (1 - dist / 150) * 0.5;
          p.x += (dx / dist) * force;
          p.y += (dy / dist) * force;
        }

        // Respawn
        if (p.life >= p.maxLife || p.y < -10) {
          const newP = createParticle();
          Object.assign(p, newP);
        }

        // Draw
        if (p.opacity > 0) {
          const gradient = ctx.createRadialGradient(
            p.x,
            p.y,
            0,
            p.x,
            p.y,
            p.radius
          );
          gradient.addColorStop(0, `rgba(212, 165, 116, ${p.opacity})`);
          gradient.addColorStop(
            0.4,
            `rgba(212, 165, 116, ${p.opacity * 0.25})`
          );
          gradient.addColorStop(1, "rgba(212, 165, 116, 0)");

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = gradient;
          ctx.fill();
        }
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(rafRef.current);
      canvas.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 1,
        pointerEvents: "none",
        width: "100%",
        height: "100%",
      }}
    />
  );
}
