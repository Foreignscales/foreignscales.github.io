"use client";

import { useEffect, useRef } from "react";

type Mote = { x: number; y: number; z: number; r: number; vx: number; vy: number; warm: boolean };

export function Atmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let raf = 0;
    let running = true;
    let time = 0;
    const pointer = { x: 0.5, y: 0.4, tx: 0.5, ty: 0.4 };

    const motes: Mote[] = Array.from({ length: 42 }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.2 + Math.random() * 0.8,
      r: 0.6 + Math.random() * 1.6,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -0.00008 - Math.random() * 0.00016,
      warm: Math.random() > 0.55,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const frame = (now: number) => {
      if (!running) return;
      raf = window.requestAnimationFrame(frame);
      const motion = !reduce.matches;
      if (motion) time = now * 0.001;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      const scroll = window.scrollY * 0.00018;
      const px = (pointer.x - 0.5) * 18;
      const py = (pointer.y - 0.5) * 12;

      ctx.clearRect(0, 0, width, height);

      ctx.save();
      ctx.translate(width * 0.78 + px, height * 0.22 + py - scroll * 40);
      ctx.rotate(-0.4 + (motion ? time * 0.03 : 0));
      ctx.beginPath();
      ctx.ellipse(0, 0, Math.min(width, 520) * 0.42, 70, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(245, 186, 92, 0.08)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.translate(width * 0.18 - px, height * 0.72 + py + scroll * 30);
      ctx.rotate(0.5 - (motion ? time * 0.02 : 0));
      ctx.beginPath();
      ctx.ellipse(0, 0, Math.min(width, 480) * 0.36, 54, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(125, 211, 252, 0.07)";
      ctx.stroke();
      ctx.restore();

      for (const mote of motes) {
        if (motion) {
          mote.x += mote.vx + px * 0.00001 * mote.z;
          mote.y += mote.vy;
          if (mote.y < -0.05) mote.y = 1.05;
          if (mote.x < -0.05) mote.x = 1.05;
          if (mote.x > 1.05) mote.x = -0.05;
        }
        ctx.globalAlpha = 0.18 + mote.z * 0.28;
        ctx.fillStyle = mote.warm ? "#f0c27a" : "#d6e4f5";
        ctx.beginPath();
        ctx.arc(mote.x * width, mote.y * height, mote.r * mote.z, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const onPointer = (event: PointerEvent) => {
      if (reduce.matches) return;
      pointer.tx = event.clientX / Math.max(window.innerWidth, 1);
      pointer.ty = event.clientY / Math.max(window.innerHeight, 1);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    raf = window.requestAnimationFrame(frame);

    return () => {
      running = false;
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="atmosphere-canvas" aria-hidden />
      <div className="film-grain" aria-hidden />
      <div className="light-leak" aria-hidden />
      <div className="reticle" aria-hidden>
        <i />
        <i />
        <i />
        <i />
      </div>
    </>
  );
}
