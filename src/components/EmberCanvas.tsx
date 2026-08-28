"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  alpha: number;
  hue: string;
  flicker: number;
}

export default function EmberCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = window.devicePixelRatio || 1;
    let w = 0;
    let h = 0;
    let particles: Particle[] = [];
    let rafId: number;

    function spawn(): Particle {
      return {
        x: Math.random() * w,
        y: h + Math.random() * 100,
        r: (Math.random() * 2.2 + 0.6) * dpr,
        speed: (Math.random() * 0.55 + 0.18) * dpr,
        drift: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.5 + 0.25,
        hue: Math.random() > 0.5 ? "198,67,43" : "212,162,76",
        flicker: Math.random() * Math.PI * 2,
      };
    }

    function resize() {
      if (!canvas) return;
      w = canvas.width = canvas.offsetWidth * dpr;
      h = canvas.height = canvas.offsetHeight * dpr;
    }

    function makeParticles() {
      const count = Math.floor((w * h) / 90000);
      particles = Array.from({ length: Math.max(18, Math.min(count, 55)) }, spawn);
    }

    function tick() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.y -= p.speed;
        p.x += Math.sin(p.flicker) * 0.3 + p.drift;
        p.flicker += 0.02;
        if (p.y < -20) Object.assign(p, spawn(), { y: h + 20 });
        const a = p.alpha * (0.6 + 0.4 * Math.sin(p.flicker));
        ctx.beginPath();
        ctx.fillStyle = `rgba(${p.hue},${a})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      if (!prefersReduced) rafId = requestAnimationFrame(tick);
    }

    resize();
    makeParticles();
    tick();

    const onResize = () => {
      resize();
      makeParticles();
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full opacity-85" />;
}
