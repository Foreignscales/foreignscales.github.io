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
function rotZ(p: Vec3, a: number): Vec3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return { x: p.x * c - p.y * s, y: p.x * s + p.y * c, z: p.z };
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

    const stars: Star[] = Array.from({ length: 140 }, () => ({
      x: (Math.random() - 0.5) * 1600,
      y: (Math.random() - 0.5) * 1100,
      z: 180 + Math.random() * 1400,
      r: 0.5 + Math.random() * 1.6,
      a: 0.25 + Math.random() * 0.75,
    }));

    const motes: Mote[] = Array.from({ length: 48 }, () => ({
      x: (Math.random() - 0.5) * 700,
      y: (Math.random() - 0.5) * 480,
      z: -40 + Math.random() * 280,
      r: 0.8 + Math.random() * 1.8,
      warm: Math.random() > 0.45,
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

    const drawRing = (
      radius: number,
      tiltX: number,
      tiltY: number,
      spin: number,
      color: string,
      glow: string,
      cx: number,
      cy: number,
      fov: number,
      thickness: number,
    ) => {
      const steps = 72;
      const pts: { x: number; y: number; z: number; s: number }[] = [];
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * Math.PI * 2 + spin;
        let p = { x: Math.cos(t) * radius, y: 0, z: Math.sin(t) * radius };
        p = rotX(p, tiltX);
        p = rotY(p, tiltY);
        pts.push(project(p, cx, cy, fov));
      }
      ctx.save();
      ctx.beginPath();
      pts.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      ctx.strokeStyle = color;
      ctx.lineWidth = thickness;
      ctx.shadowColor = glow;
      ctx.shadowBlur = 12;
      ctx.stroke();
      ctx.restore();
    };

    const drawPrism = (cx: number, cy: number, fov: number, yaw: number, pitch: number) => {
      const verts: Vec3[] = [
        { x: 0, y: -46, z: 0 },
        { x: 40, y: 0, z: 0 },
        { x: 0, y: 0, z: 40 },
        { x: -40, y: 0, z: 0 },
        { x: 0, y: 0, z: -40 },
        { x: 0, y: 46, z: 0 },
      ].map((v) => rotY(rotX(v, pitch), yaw));

      const faces = [
        [0, 1, 2],
        [0, 2, 3],
        [0, 3, 4],
        [0, 4, 1],
        [5, 2, 1],
        [5, 3, 2],
        [5, 4, 3],
        [5, 1, 4],
      ];

      const projected = verts.map((v) => project(v, cx, cy, fov));
      const ordered = faces
        .map((face) => ({
          face,
          z: (verts[face[0]].z + verts[face[1]].z + verts[face[2]].z) / 3,
        }))
        .sort((a, b) => b.z - a.z);

      for (const item of ordered) {
        const [a, b, c] = item.face.map((i) => projected[i]);
        const shade = 0.28 + Math.max(0, item.z) / 180;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineTo(c.x, c.y);
        ctx.closePath();
        ctx.fillStyle = `rgba(${170 + shade * 50}, ${150 + shade * 40}, ${110 + shade * 30}, 0.55)`;
        ctx.fill();
        ctx.strokeStyle = "rgba(232, 214, 170, 0.55)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    const frame = (now: number) => {
      if (!running) return;
      raf = window.requestAnimationFrame(frame);
      if (!visible) return;

      const motion = !reduce.matches;
      if (motion) time = now * 0.001;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      const autoX = coarse.matches && motion ? Math.sin(time * 0.32) * 0.1 : 0;
      const autoY = coarse.matches && motion ? Math.cos(time * 0.24) * 0.06 : 0;
      const yaw = (pointer.x - 0.5 + autoX) * 0.7 + (motion ? time * 0.18 : 0);
      const pitch = (pointer.y - 0.5 + autoY) * 0.45 + scrollDepth * 0.2;
      const fov = Math.min(width, height) * 0.92;
      const cx = width * (width < 700 ? 0.62 : 0.68);
      const cy = height * (width < 700 ? 0.34 : 0.46);

      ctx.clearRect(0, 0, width, height);
      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, "#0d1016");
      bg.addColorStop(0.5, "#16141a");
      bg.addColorStop(1, "#111317");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      const horizon = ctx.createRadialGradient(width * 0.5, height * 1.05, 20, width * 0.5, height * 0.92, width * 0.7);
      horizon.addColorStop(0, "rgba(245, 186, 92, 0.22)");
      horizon.addColorStop(0.28, "rgba(125, 211, 252, 0.16)");
      horizon.addColorStop(1, "rgba(17, 19, 23, 0)");
      ctx.fillStyle = horizon;
      ctx.fillRect(0, 0, width, height);

      const sortedStars = stars
        .map((star) => {
          let p = rotY(rotX(star, pitch * 0.35), yaw * 0.25);
          if (motion) p = { ...p, z: p.z - ((time * 18) % 1400) };
          return { star, p: project(p, width * 0.5, height * 0.5, fov) };
        })
        .sort((a, b) => b.p.z - a.p.z);

      for (const item of sortedStars) {
        ctx.globalAlpha = item.star.a * Math.min(1, item.p.s * 1.4);
        ctx.fillStyle = item.star.r > 1.4 ? "#f4e6c8" : "#c9d6e8";
        ctx.beginPath();
        ctx.arc(item.p.x, item.p.y, item.star.r * item.p.s * 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      drawRing(168, 1.15, yaw * 0.4, time * 0.35, "rgba(214, 196, 150, 0.72)", "rgba(245, 186, 92, 0.45)", cx, cy, fov, 2.2);
      drawRing(132, 0.35, 1.2 + yaw * 0.2, -time * 0.28, "rgba(186, 214, 230, 0.7)", "rgba(125, 211, 252, 0.4)", cx, cy, fov, 1.8);
      drawRing(198, -0.7, 0.4, time * 0.16, "rgba(245, 186, 92, 0.55)", "rgba(245, 158, 11, 0.35)", cx, cy, fov, 1.5);
      drawRing(96, 0.9, -0.6, -time * 0.42, "rgba(232, 238, 247, 0.55)", "rgba(226, 232, 240, 0.3)", cx, cy, fov, 1.4);

      drawPrism(cx, cy, fov, yaw, pitch);

      const moteDraw = motes
        .map((mote) => {
          let p: Vec3 = { x: mote.x, y: mote.y, z: mote.z };
          if (motion) {
            p.x += Math.sin(time * 0.4 + mote.drift) * 8;
            p.y += Math.cos(time * 0.3 + mote.drift) * 6;
          }
          p = rotY(rotX(p, pitch), yaw * 0.5);
          return { mote, p: project(p, cx, cy, fov) };
        })
        .sort((a, b) => b.p.z - a.p.z);

      for (const item of moteDraw) {
        ctx.globalAlpha = 0.35 + item.p.s;
        ctx.fillStyle = item.mote.warm ? "#f0c27a" : "#d7e7f7";
        ctx.beginPath();
        ctx.arc(item.p.x, item.p.y, item.mote.r * item.p.s * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (width >= 760) {
        ctx.fillStyle = "rgba(232, 214, 170, 0.55)";
        ctx.font = "10px ui-monospace, SFMono-Regular, Menlo, monospace";
        ctx.fillText("FS · ARMILLARY 05", cx - 168, cy + 168);
        ctx.fillText("TUNGSTEN / ICE  ·  28.56°", cx + 42, cy - 150);
      }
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

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    }, { threshold: 0.05 });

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
