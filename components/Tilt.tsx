"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

export function Tilt({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function setTilt(rx: number, ry: number, gx = 50, gy = 40) {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty("--rx", `${rx}deg`);
    node.style.setProperty("--ry", `${ry}deg`);
    node.style.setProperty("--gx", `${gx}%`);
    node.style.setProperty("--gy", `${gy}%`);
  }

  function reset() {
    const node = ref.current;
    if (!node) return;
    node.classList.remove("is-tilting");
    if (window.matchMedia("(pointer: fine)").matches) setTilt(0, 0);
  }

  function onMove(event: React.PointerEvent<HTMLDivElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / Math.max(rect.width, 1);
    const y = (event.clientY - rect.top) / Math.max(rect.height, 1);
    setTilt((0.5 - y) * 7, (x - 0.5) * 9, x * 100, y * 100);
    node.classList.add("is-tilting");
  }

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      if (window.matchMedia("(pointer: fine)").matches) return;
      if (node.classList.contains("is-tilting")) return;
      const rect = node.getBoundingClientRect();
      const view = window.innerHeight || 1;
      const mid = rect.top + rect.height / 2;
      const t = Math.max(-1, Math.min(1, (mid - view / 2) / view));
      setTilt(t * -2.4, t * 1.1, 50 + t * 12, 42);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn("tilt", className)}
      onPointerMove={onMove}
      onPointerLeave={reset}
      onPointerUp={reset}
      onPointerCancel={reset}
    >
      {children}
    </div>
  );
}
