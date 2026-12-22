"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; z: number; r: number; a: number };
type Particle = { ring: number; t: number; speed: number; size: number };

export function OrbitalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    let width = 0;
    let height = 0;
    let raf = 0;
    let running = true;
    let visible = true;
    let time = 0;
    let scrollDepth = 0;
    const pointer = { x: 0.5, y: 0.42, tx: 0.5, ty: 0.42 };

    const stars: Star[] = Array.from({ length: 110 }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.25 + Math.random() * 0.75,
      r: 0.4 + Math.random() * 1.3,
      a: 0.25 + Math.random() * 0.7,
    }));

    const particles: Particle[] = Array.from({ length: 36 }, (_, index) => ({
      ring: index % 3,
      t: Math.random() * Math.PI * 2,
      speed: 0.0016 + (index % 5) * 0.00035,
      size: 1.1 + (index % 3) * 0.5,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawHorizon = (parallaxX: number, parallaxY: number) => {
      const cx = width * 0.5 + parallaxX * 18;
      const cy = height * 1.08 + parallaxY * 10 + scrollDepth * 40;
      const rx = width * 0.92;
      const ry = height * 0.42;
      const glow = ctx.createRadialGradient(cx, cy - ry * 0.72, ry * 0.1, cx, cy - ry * 0.2, rx);
      glow.addColorStop(0, "rgba(125, 211, 252, 0.34)");
      glow.addColorStop(0.35, "rgba(56, 189, 248, 0.14)");
      glow.addColorStop(1, "rgba(17, 19, 23, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, Math.PI, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx * 0.98, ry * 0.98, 0, Math.PI, Math.PI * 2);
      ctx.strokeStyle = "rgba(186, 230, 253, 0.55)";
      ctx.lineWidth = 1.4;
      ctx.shadowColor = "rgba(125, 211, 252, 0.65)";
      ctx.shadowBlur = 18;
      ctx.stroke();
      ctx.restore();

      ctx.beginPath();
      ctx.ellipse(cx, cy, rx * 0.9, ry * 0.86, 0, Math.PI, Math.PI * 2);
      ctx.strokeStyle = "rgba(245, 158, 11, 0.18)";
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    const drawRing = (
      cx: number,
      cy: number,
      rx: number,
      ry: number,
      rot: number,
      color: string,
      widthPx: number,
    ) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = color;
      ctx.lineWidth = widthPx;
      ctx.stroke();
      ctx.restore();
    };

    const frame = (now: number) => {
      if (!running) return;
      raf = window.requestAnimationFrame(frame);
      if (!visible) return;

      const motion = !reduce.matches;
      if (motion) time = now * 0.001;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      const autoX = coarse.matches && motion ? Math.sin(time * 0.35) * 0.08 : 0;
      const autoY = coarse.matches && motion ? Math.cos(time * 0.28) * 0.05 : 0;
      const px = (pointer.x - 0.5 + autoX) * (coarse.matches ? 10 : 28);
      const py = (pointer.y - 0.5 + autoY) * (coarse.matches ? 8 : 18) + scrollDepth * 24;

      ctx.clearRect(0, 0, width, height);
      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, "#111317");
      bg.addColorStop(0.55, "#181b21");
      bg.addColorStop(1, "#111317");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      for (const star of stars) {
        const sx = ((star.x + px * 0.0008 * star.z) % 1 + 1) % 1;
        const sy = ((star.y + py * 0.0008 * star.z + (motion ? time * 0.004 * star.z : 0)) % 1 + 1) % 1;
        ctx.globalAlpha = Math.min(1, star.a * (0.75 + star.z * 0.45));
        ctx.fillStyle = star.z > 0.7 ? "#e2e8f0" : "#94a3b8";
        ctx.beginPath();
        ctx.arc(sx * width, sy * height, star.r * star.z, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      drawHorizon(px / 28, py / 18);

      const cx = width * 0.62 + px;
      const cy = height * 0.42 + py * 0.6;
      const rings = [
        { rx: width * 0.28, ry: height * 0.11, rot: -0.42 + (motion ? time * 0.05 : 0), color: "rgba(214, 224, 240, 0.42)" },
        { rx: width * 0.36, ry: height * 0.15, rot: 0.28 - (motion ? time * 0.035 : 0), color: "rgba(125, 211, 252, 0.48)" },
        { rx: width * 0.46, ry: height * 0.19, rot: -0.12 + (motion ? time * 0.022 : 0), color: "rgba(245, 158, 11, 0.32)" },
      ];

      rings.forEach((ring, index) => {
        drawRing(cx, cy, ring.rx, ring.ry, ring.rot, ring.color, index === 1 ? 1.4 : 1);
      });

      for (const particle of particles) {
        if (motion) particle.t += particle.speed;
        const ring = rings[particle.ring];
        const x = Math.cos(particle.t) * ring.rx;
        const y = Math.sin(particle.t) * ring.ry;
        const cos = Math.cos(ring.rot);
        const sin = Math.sin(ring.rot);
        const pxp = cx + x * cos - y * sin;
        const pyp = cy + x * sin + y * cos;
        ctx.fillStyle = particle.ring === 2 ? "rgba(245, 158, 11, 0.9)" : "rgba(186, 230, 253, 0.95)";
        ctx.beginPath();
        ctx.arc(pxp, pyp, particle.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const onPointer = (event: PointerEvent) => {
      if (coarse.matches || reduce.matches) return;
      pointer.tx = event.clientX / Math.max(window.innerWidth, 1);
      pointer.ty = event.clientY / Math.max(window.innerHeight, 1);
    };

    const onScroll = () => {
      const hero = canvas.closest(".hero");
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      scrollDepth = Math.min(1, Math.max(0, -rect.top / Math.max(rect.height, 1)));
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );

    resize();
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    raf = window.requestAnimationFrame(frame);

    return () => {
      running = false;
      window.cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <canvas ref={canvasRef} className="orbital-canvas" aria-hidden />;
}
