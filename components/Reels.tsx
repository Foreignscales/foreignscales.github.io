"use client";

import { useEffect, useRef, useState } from "react";
import { IconMuted, IconNext, IconPause, IconPlay, IconPrev, IconSound } from "@/components/icons";
import { Tilt } from "@/components/Tilt";
import { orbitCards, reels } from "@/lib/content";
import { cn } from "@/lib/cn";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const whole = Math.floor(seconds);
  const minutes = Math.floor(whole / 60);
  const remain = whole % 60;
  return `${minutes}:${remain.toString().padStart(2, "0")}`;
}

export function Reels() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(reels[0].seconds);
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const playingRef = useRef(false);
  const switching = useRef(false);
  const reel = reels[index];

  playingRef.current = playing;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let cancel = false;
    const start = () => {
      if (cancel) return;
      switching.current = false;
      if (playingRef.current) {
        video.play().catch(() => setPlaying(false));
      }
    };
    video.addEventListener("loadeddata", start);
    return () => {
      cancel = true;
      video.removeEventListener("loadeddata", start);
    };
  }, [index]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        if (!entry.isIntersecting && video && !video.paused) video.pause();
      },
      { threshold: 0.12 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  function go(next: number) {
    switching.current = true;
    setProgress(0);
    setTime(0);
    setDuration(reels[(next + reels.length) % reels.length].seconds);
    setIndex((next + reels.length) % reels.length);
  }

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setMuted(nextMuted);
    if (!nextMuted) {
      video.volume = 1;
      if (video.paused) {
        video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      }
    }
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(index - 1);
    } else if (event.key === " " || event.key === "k") {
      event.preventDefault();
      togglePlay();
    } else if (event.key === "m") {
      event.preventDefault();
      toggleMute();
    }
  }

  return (
    <section id="reels" className="reels" ref={sectionRef}>
      <p className="stage-word" aria-hidden>
        FOREIGNSCALES
      </p>
      <div className="wrap reels-grid">
        <div className="reels-copy">
          <p className="eyebrow">
            <span>03</span> 35mm gate
          </p>
          <h2>Five reels. One frame.</h2>
          <p>
            Scorecards, market structure, and frontier demos, played inside a film gate. Sound stays off until you open it.
          </p>
          <div className="orbit">
            {orbitCards.map((card, cardIndex) => (
              <Tilt key={card.label}>
                <article className="glass-card" style={{ animationDelay: `${cardIndex * -1.4}s` }}>
                  <strong>{card.value}</strong>
                  <span>{card.label}</span>
                  <em>{card.note}</em>
                </article>
              </Tilt>
            ))}
          </div>
        </div>

        <Tilt className="film-stage">
        <div
          className="film-stage-inner"
          onKeyDown={onKeyDown}
          role="group"
          aria-label="Film reel player. Arrow keys change reels. Space plays. M toggles sound."
        >
          <div className="film">
            <div className="sprockets" aria-hidden>
              {Array.from({ length: 12 }).map((_, hole) => (
                <i key={hole} />
              ))}
            </div>
            <div className="gate">
              <video
                ref={videoRef}
                src={reel.src}
                poster={reel.poster}
                playsInline
                muted={muted}
                loop
                preload="metadata"
                aria-label={reel.title}
                onClick={togglePlay}
                onPlay={() => setPlaying(true)}
                onPause={() => {
                  if (!switching.current) setPlaying(false);
                }}
                onLoadedMetadata={(event) => {
                  const nextDuration = event.currentTarget.duration;
                  if (Number.isFinite(nextDuration)) setDuration(nextDuration);
                  switching.current = false;
                  if (playingRef.current) {
                    event.currentTarget.play().catch(() => setPlaying(false));
                  }
                }}
                onTimeUpdate={(event) => {
                  const video = event.currentTarget;
                  setTime(video.currentTime);
                  setProgress(video.duration ? video.currentTime / video.duration : 0);
                }}
              />
              <span className="gate-progress" style={{ transform: `scaleX(${progress})` }} />
              <button type="button" className="gate-arrow is-prev" onClick={() => go(index - 1)} aria-label="Previous reel">
                <IconPrev />
              </button>
              <button type="button" className="gate-arrow is-next" onClick={() => go(index + 1)} aria-label="Next reel">
                <IconNext />
              </button>
              {!playing ? (
                <button type="button" className="gate-play" onClick={togglePlay} aria-label={`Play ${reel.title}`}>
                  <IconPlay />
                </button>
              ) : null}
            </div>
            <div className="sprockets" aria-hidden>
              {Array.from({ length: 12 }).map((_, hole) => (
                <i key={hole} />
              ))}
            </div>
          </div>

          <div className="film-meta">
            <div>
              <p className="film-kicker">
                {reel.kicker} · FS {String(index + 1).padStart(2, "0")}
              </p>
              <h3>{reel.title}</h3>
              <p>{reel.blurb}</p>
            </div>
            <div className="transport" role="group" aria-label="Playback">
              <button type="button" onClick={togglePlay} aria-pressed={playing} aria-label={playing ? "Pause" : "Play"}>
                {playing ? <IconPause /> : <IconPlay />}
              </button>
              <span className="time">
                {formatTime(time)} / {formatTime(duration)}
              </span>
              <button type="button" className="sound" onClick={toggleMute} aria-pressed={!muted} aria-label={muted ? "Unmute" : "Mute"}>
                {muted ? <IconMuted /> : <IconSound />}
                <span>{muted ? "Sound" : "On"}</span>
              </button>
              <span className="film-index">
                {String(index + 1).padStart(2, "0")} / {String(reels.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          <div className="film-strip" role="listbox" aria-label="Choose a reel">
            {reels.map((item, itemIndex) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={itemIndex === index}
                className={cn("film-thumb", itemIndex === index && "is-active")}
                onClick={() => (itemIndex === index ? togglePlay() : go(itemIndex))}
              >
                <img src={item.poster} alt="" />
                <span>{String(itemIndex + 1).padStart(2, "0")}</span>
              </button>
            ))}
          </div>
        </div>
        </Tilt>
      </div>
    </section>
  );
}
