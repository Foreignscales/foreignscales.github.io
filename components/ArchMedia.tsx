"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export function ArchMedia({
  video,
  poster,
  livePoster,
}: {
  video: string;
  poster: string;
  livePoster: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<"waiting" | "playing" | "blocked">("waiting");

  useEffect(() => {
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
      { threshold: 0.12 },
    );
    observer.observe(el);
    attempt();

    return () => {
      cancelled = true;
      observer.disconnect();
      el.removeEventListener("playing", onPlaying);
      el.removeEventListener("error", onError);
    };
  }, [video]);

  return (
    <span className="arch-media-stack">
      <img className="arch-poster" src={livePoster} alt="" />
      <span className="arch-sweep" aria-hidden />
      {mode !== "blocked" ? (
        <video
          ref={videoRef}
          className={cn("arch-media", mode === "playing" && "is-playing")}
          src={video}
          poster={poster}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          controls={false}
          disablePictureInPicture
          aria-hidden
        />
      ) : null}
    </span>
  );
}
