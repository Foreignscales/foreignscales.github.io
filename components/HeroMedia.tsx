"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

const MOBILE = {
  poster: "/media/hero/hero-v6-mobile.jpg",
  livePoster: "/media/hero/hero-v6-mobile-live.webp",
  video: "/media/hero/hero-v6-mobile.mp4",
};
const DESKTOP = {
  poster: "/media/hero/hero-v6-desktop.jpg",
  video: "/media/hero/hero-v6-desktop.mp4",
};

export function HeroMedia() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const [desktop, setDesktop] = useState(false);
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState<"waiting" | "playing" | "blocked">("waiting");

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const apply = () => {
      setDesktop(mq.matches);
      setMode("waiting");
    };
    apply();
    setReady(true);
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const media = desktop ? DESKTOP : MOBILE;

  useEffect(() => {
    if (!ready) return;
    const el = videoRef.current;
    if (!el) return;

    let cancelled = false;
    el.muted = true;
    el.defaultMuted = true;
    el.playsInline = true;
    el.controls = false;
    el.setAttribute("playsinline", "true");
    el.setAttribute("webkit-playsinline", "true");

    const onPlaying = () => {
      if (!cancelled) setMode("playing");
    };
    const onError = () => {
      if (!cancelled) setMode("blocked");
    };

    el.addEventListener("playing", onPlaying);
    el.addEventListener("error", onError);

    const attempt = () => {
      const playPromise = el.play();
      if (playPromise) {
        playPromise.catch(() => {
          if (!cancelled) setMode("blocked");
        });
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) attempt();
        else el.pause();
      },
      { threshold: 0.08 },
    );
    observer.observe(el);
    attempt();

    return () => {
      cancelled = true;
      observer.disconnect();
      el.removeEventListener("playing", onPlaying);
      el.removeEventListener("error", onError);
    };
  }, [media.video, ready]);

  useEffect(() => {
    const node = parallaxRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let raf = 0;
    let running = true;

    const onPointer = (event: PointerEvent) => {
      pointer.tx = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 18;
      pointer.ty = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 12;
    };

    const tick = () => {
      if (!running) return;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      const scroll = Math.min(1, window.scrollY / Math.max(window.innerHeight, 1));
      node.style.transform = `translate3d(${pointer.x.toFixed(2)}px, ${(pointer.y + scroll * 28).toFixed(2)}px, 0)`;
      raf = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    raf = window.requestAnimationFrame(tick);

    return () => {
      running = false;
      window.cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <div className="hero-scene" aria-hidden>
      <div className="hero-scene-parallax" ref={parallaxRef}>
        <div className="hero-scene-stage">
          <picture>
            <source media="(min-width: 768px)" srcSet={DESKTOP.poster} />
            <img className="hero-poster" src={MOBILE.livePoster} alt="" />
          </picture>
          {ready && mode !== "blocked" ? (
            <video
              key={media.video}
              ref={videoRef}
              className={cn("hero-video", mode === "playing" && "is-playing")}
              src={media.video}
              poster={media.poster}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              controls={false}
              disablePictureInPicture
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
