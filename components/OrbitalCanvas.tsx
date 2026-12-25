"use client";

import { useEffect, useRef } from "react";

type Vec3 = { x: number; y: number; z: number };
type Star = Vec3 & { r: number; a: number };
type Mote = Vec3 & { r: number; warm: boolean; drift: number };

function rotX(p: Vec3, a: number): Vec3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return { x: p.x, y: p.y * c - p.z * s, z: p.y * s + p.z * c };
}

function rotY(p: Vec3, a: number): Vec3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return { x: p.x * c + p.z * s, y: p.y, z: -p.x * s + p.z * c };
}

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

    const stars: Star[] = Array.from({ length: 70 }, () => ({
      x: (Math.random() - 0.5) * 1600,
      y: (Math.random() - 0.5) * 1100,
      z: 220 + Math.random() * 1400,
      r: 0.28 + Math.random() * 0.7,
      a: 0.12 + Math.random() * 0.38,
    }));

    const motes: Mote[] = Array.from({ length: 42 }, () => ({
      x: (Math.random() - 0.5) * 760,
      y: (Math.random() - 0.5) * 520,
      z: -20 + Math.random() * 280,
      r: 0.35 + Math.random() * 0.7,
      warm: Math.random() > 0.32,
      drift: Math.random() * Math.PI * 2,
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

    const project = (p: Vec3, cx: number, cy: number, fov: number) => {
      const z = p.z + 420;
      const s = fov / Math.max(80, z);
      return { x: cx + p.x * s, y: cy + p.y * s, s, z };
    };

    const frame = (now: number) => {
      if (!running) return;
      raf = window.requestAnimationFrame(frame);
      if (!visible) return;

      const motion = !reduce.matches;
      if (motion) time = now * 0.001;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      const autoX = coarse.matches && motion ? Math.sin(time * 0.32) * 0.08 : 0;
      const autoY = coarse.matches && motion ? Math.cos(time * 0.24) * 0.05 : 0;
      const yaw = (pointer.x - 0.5 + autoX) * 0.55 + (motion ? time * 0.08 : 0);
      const pitch = (pointer.y - 0.5 + autoY) * 0.35 + scrollDepth * 0.16;
      const fov = Math.min(width, height) * 0.92;

      ctx.clearRect(0, 0, width, height);

      const sortedStars = stars
        .map((star) => {
          let p = rotY(rotX(star, pitch * 0.28), yaw * 0.22);
          if (motion) p = { ...p, z: p.z - ((time * 14) % 1400) };
          return { star, p: project(p, width * 0.5, height * 0.46, fov) };
        })
        .sort((a, b) => b.p.z - a.p.z);

      for (const item of sortedStars) {
        ctx.globalAlpha = item.star.a * Math.min(1, item.p.s * 1.1);
        ctx.fillStyle = item.star.r > 0.7 ? "#f4e6c8" : "#d7e4f4";
        ctx.beginPath();
        ctx.arc(item.p.x, item.p.y, Math.max(0.4, item.star.r * item.p.s * 0.9), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      const moteDraw = motes
        .map((mote) => {
          let p: Vec3 = { x: mote.x, y: mote.y, z: mote.z };
          if (motion) {
            p.x += Math.sin(time * 0.38 + mote.drift) * 10;
            p.y += Math.cos(time * 0.28 + mote.drift) * 7;
          }
          p = rotY(rotX(p, pitch), yaw * 0.45);
          return { mote, p: project(p, width * 0.58, height * 0.42, fov) };
        })
        .sort((a, b) => b.p.z - a.p.z);

      for (const item of moteDraw) {
        const glow = Math.max(0.6, item.mote.r * item.p.s * 1.15);
        ctx.globalAlpha = 0.16 + item.p.s * 0.28;
        ctx.fillStyle = item.mote.warm ? "#f0c27a" : "#d7e7f7";
        ctx.beginPath();
        ctx.arc(item.p.x, item.p.y, glow, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const onPointer = (event: PointerEvent) => {
      if (reduce.matches) return;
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
    const onTouch = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      pointer.tx = touch.clientX / Math.max(window.innerWidth, 1);
      pointer.ty = touch.clientY / Math.max(window.innerHeight, 1);
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    raf = window.requestAnimationFrame(frame);

    return () => {
      running = false;
      window.cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <canvas ref={canvasRef} className="orbital-canvas" aria-hidden />;
}
