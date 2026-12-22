"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "@/components/icons";
import { xProfile } from "@/lib/content";
import { cn } from "@/lib/cn";

const links = [
  { href: "#pillars", id: "pillars", label: "Pillars" },
  { href: "#reels", id: "reels", label: "Reels" },
  { href: "#articles", id: "articles", label: "Articles" },
  { href: "#workflows", id: "workflows", label: "Workflows" },
  { href: "#github", id: "github", label: "GitHub" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const nodes = links
      .map((link) => document.getElementById(link.id))
      .filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setCurrent(visible.target.id);
      },
      { rootMargin: "-45% 0px -48% 0px", threshold: [0.05, 0.2, 0.45] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function close() {
    setOpen(false);
  }

  return (
    <header className={cn("nav", scrolled && "is-scrolled", open && "is-open")}>
      <a className="skip" href="#pillars">
        Skip to the pillars
      </a>
      <div className="nav-bar wrap">
        <a className="wordmark" href="#top">
          Foreignscales
        </a>
        <nav className="nav-links" aria-label="Sections">
          {links.map((link) => (
            <a key={link.id} href={link.href} aria-current={current === link.id ? "true" : undefined}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="pill" href={xProfile} target="_blank" rel="noopener noreferrer">
            Follow on X <ArrowUpRight />
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className="menu-glyph" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>
      <div id="mobile-menu" className={cn("mobile-menu", open && "is-open")} hidden={!open}>
        <nav aria-label="Mobile">
          {links.map((link) => (
            <a key={link.id} href={link.href} onClick={close}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="pill" href={xProfile} target="_blank" rel="noopener noreferrer" onClick={close}>
          Follow on X <ArrowUpRight />
        </a>
      </div>
    </header>
  );
}
