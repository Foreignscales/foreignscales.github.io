"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArchMedia } from "@/components/ArchMedia";
import { ArrowUpRight } from "@/components/icons";
import { Tilt } from "@/components/Tilt";
import { pillars } from "@/lib/content";
import { cn } from "@/lib/cn";

const CENTER = 2;

export function Pillars() {
  const [active, setActive] = useState(CENTER);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const shouldScrollPanel = useRef(false);
  const ignoreObserver = useRef(true);
  const floorRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const pillar = pillars[active];

  function choose(index: number, fromTap: boolean) {
    shouldScrollPanel.current = fromTap;
    setActive(index);
    const root = scrollerRef.current;
    const card = document.getElementById(`pillar-${pillars[index].id}`);
    if (fromTap && root && card && root.scrollWidth > root.clientWidth + 8) {
      ignoreObserver.current = true;
      window.setTimeout(() => {
        ignoreObserver.current = false;
      }, 700);
      const left =
        card.getBoundingClientRect().left -
        root.getBoundingClientRect().left +
        root.scrollLeft -
        root.clientWidth / 2 +
        card.clientWidth / 2;
      root.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
    }
    const tab = floorRef.current?.querySelector<HTMLElement>(`[data-floor="${index}"]`);
    if (tab && floorRef.current && floorRef.current.scrollWidth > floorRef.current.clientWidth + 4) {
      const left = tab.offsetLeft - floorRef.current.clientWidth / 2 + tab.clientWidth / 2;
      floorRef.current.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
    }
  }

  useEffect(() => {
    const root = scrollerRef.current;
    const card = document.getElementById(`pillar-${pillars[CENTER].id}`);
    const center = () => {
      if (!root || !card || root.scrollWidth <= root.clientWidth + 8) {
        ignoreObserver.current = false;
        return;
      }
      const left =
        card.getBoundingClientRect().left -
        root.getBoundingClientRect().left +
        root.scrollLeft -
        root.clientWidth / 2 +
        card.clientWidth / 2;
      root.scrollTo({ left, behavior: "auto" });
      const tab = floorRef.current?.querySelector<HTMLElement>(`[data-floor="${CENTER}"]`);
      if (tab && floorRef.current) {
        const tabLeft = tab.offsetLeft - floorRef.current.clientWidth / 2 + tab.clientWidth / 2;
        floorRef.current.scrollTo({ left: tabLeft, behavior: "auto" });
      }
      window.setTimeout(() => {
        ignoreObserver.current = false;
      }, 400);
    };
    const frame = window.requestAnimationFrame(center);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!shouldScrollPanel.current) return;
    shouldScrollPanel.current = false;
    panelRef.current?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "nearest",
    });
  }, [active, reduce]);

  useEffect(() => {
    const root = scrollerRef.current;
    if (!root) return;
    const media = window.matchMedia("(max-width: 1099px)");

    let observer: IntersectionObserver | null = null;
    const connect = () => {
      observer?.disconnect();
      observer = null;
      if (!media.matches) return;
      observer = new IntersectionObserver(
        (entries) => {
          const best = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (!best || ignoreObserver.current) return;
          const index = Number((best.target as HTMLElement).dataset.index);
          if (!Number.isNaN(index)) setActive(index);
        },
        { root, threshold: [0.62] },
      );
      root.querySelectorAll<HTMLElement>("[data-pillar]").forEach((card) => observer?.observe(card));
    };

    connect();
    media.addEventListener("change", connect);
    return () => {
      media.removeEventListener("change", connect);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      document.querySelectorAll<HTMLElement>(".pillar").forEach((node) => {
        const rect = node.getBoundingClientRect();
        const view = window.innerHeight || 1;
        const t = Math.max(-1, Math.min(1, (rect.top + rect.height / 2 - view / 2) / view));
        node.style.setProperty("--scroll-tilt", `${t * -3.5}deg`);
      });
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
  }, [reduce]);

  function onArchTilt(event: React.PointerEvent<HTMLElement>) {
    if (reduce) return;
    const node = event.currentTarget;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    node.style.setProperty("--tilt-x", `${(0.5 - y) * 9}deg`);
    node.style.setProperty("--tilt-y", `${(x - 0.5) * 11}deg`);
  }

  function resetArchTilt(event: React.PointerEvent<HTMLElement>) {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  }

  function onArchKey(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next =
      event.key === "ArrowRight"
        ? Math.min(index + 1, pillars.length - 1)
        : Math.max(index - 1, 0);
    choose(next, true);
    document.getElementById(`pillar-${pillars[next].id}`)?.focus();
  }

  return (
    <section
      id="pillars"
      className="pillars"
      style={{ "--wash": pillar.wash, "--spill": pillar.spill } as React.CSSProperties}
    >
      <div className="colonnade-stage">
        <div className="colonnade-wall" aria-hidden />
        <div className="chamber-glow" aria-hidden />
        <div className="colonnade-copy">
          <h2>
            <span>Five worlds</span>
            <span>One frontier</span>
          </h2>
          <p>Each portal keeps its own light. Step through, and the room changes.</p>
          <a className="colonnade-cta" href="#pillar-detail">
            Explore pillars
          </a>
        </div>

        <div className="colonnade" ref={scrollerRef}>
          {pillars.map((item, index) => {
            const selected = index === active;
            const focal = index === CENTER;
            return (
              <article
                key={item.id}
                className={cn("pillar", selected && "is-active", focal && "is-focal")}
                style={{ "--spill": item.spill } as React.CSSProperties}
                onPointerMove={onArchTilt}
                onPointerLeave={resetArchTilt}
              >
                <button
                  id={`pillar-${item.id}`}
                  type="button"
                  data-pillar
                  data-index={index}
                  aria-pressed={selected}
                  aria-controls="pillar-detail"
                  aria-label={`${item.index} ${item.floorLabel}`}
                  onClick={() => choose(index, true)}
                  onKeyDown={(event) => onArchKey(event, index)}
                >
                  <ArchCrown grand={focal} />
                  <span className="arch-shell">
                    <span className="arch-void">
                      <ArchMedia
                        video={item.archVideo}
                        poster={item.archPoster}
                        livePoster={item.archLivePoster}
                      />
                    </span>
                  </span>
                </button>
              </article>
            );
          })}
        </div>

        <div className="colonnade-floor">
          <div className="floor-tabs" role="tablist" aria-label="Pillar index" ref={floorRef}>
            {pillars.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                data-floor={index}
                aria-selected={index === active}
                className={index === active ? "is-active" : ""}
                onClick={() => choose(index, true)}
              >
                <span>{item.index}</span>
                <em>{item.floorLabel}</em>
              </button>
            ))}
          </div>
          <p className="floor-active">
            {pillar.index} {pillar.floorLabel}
          </p>
        </div>
      </div>

      <div className="wrap" ref={panelRef}>
        <AnimatePresence mode="wait">
          <motion.div
            id="pillar-detail"
            key={pillar.id}
            className="detail-motion"
            role="region"
            aria-live="polite"
            aria-label={pillar.title}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <Tilt className="detail">
            <div>
              <p className="eyebrow">
                <span>{pillar.index}</span> {pillar.title}
              </p>
              <h3>{pillar.title}</h3>
              <p className="detail-essay">{pillar.essay}</p>
              <ul className="chip-row">
                {pillar.chips.map((chip) => (
                  <li key={chip}>{chip}</li>
                ))}
              </ul>
              <a className="pill" href={pillar.href}>
                {pillar.cta} <ArrowUpRight />
              </a>
              {pillar.id === "trading" ? (
                <p className="fine">Paper research on public market data. Not financial advice.</p>
              ) : null}
            </div>
            <div className="detail-side">
              {pillar.image ? (
                <figure className={cn("plate", pillar.plate === "portrait" && "is-portrait")}>
                  <img src={pillar.image} alt={pillar.imageAlt ?? ""} />
                </figure>
              ) : null}
              {pillar.facts ? (
                <dl className="fact-list">
                  {pillar.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
            </Tilt>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function ArchCrown({ grand }: { grand: boolean }) {
  return (
    <svg className={cn("arch-crown", grand && "is-grand")} viewBox="0 0 120 42" aria-hidden>
      <path
        d="M8 34c10-2 16-10 18-18 3 8 8 12 14 12 6 0 11-5 14-14 3 9 8 14 14 14 6 0 11-4 14-12 2 8 8 16 18 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path d="M46 18c4-10 10-14 14-14s10 4 14 14c-4-3-9-5-14-5s-10 2-14 5Z" fill="currentColor" />
      <circle cx="60" cy="8" r="2.2" fill="currentColor" />
      <path d="M18 34h84" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
