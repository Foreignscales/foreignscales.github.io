"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "@/components/icons";
import { deskRepo, githubProfile, workflowCategories, workflows, type WorkflowCategory } from "@/lib/content";

export function Workflows() {
  const [category, setCategory] = useState<WorkflowCategory>("All");
  const [selectedId, setSelectedId] = useState(workflows[0].id);
  const [copied, setCopied] = useState("");
  const reduce = useReducedMotion();

  const visible = useMemo(
    () => (category === "All" ? workflows : workflows.filter((item) => item.category === category)),
    [category],
  );
  const selected = visible.find((item) => item.id === selectedId) ?? visible[0];

  function pickCategory(next: WorkflowCategory) {
    setCategory(next);
    const pool = next === "All" ? workflows : workflows.filter((item) => item.category === next);
    if (!pool.some((item) => item.id === selectedId)) setSelectedId(pool[0].id);
  }

  async function copyText() {
    const value = selected.text;
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await Promise.race([
          navigator.clipboard.writeText(value),
          new Promise((_, reject) => window.setTimeout(() => reject(new Error("clipboard-timeout")), 700)),
        ]);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const area = document.createElement("textarea");
        area.value = value;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.left = "-9999px";
        document.body.appendChild(area);
        area.select();
        ok = document.execCommand("copy");
        area.remove();
      } catch {
        ok = false;
      }
    }
    if (!ok) return;
    setCopied(selected.id);
    window.setTimeout(() => setCopied((current) => (current === selected.id ? "" : current)), 1600);
  }

  return (
    <section id="workflows" className="workflows">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">
            <span>04</span> Studio
          </p>
          <div>
            <h2>Copy the rule, not the aura.</h2>
            <p>Guardrails, paper-desk limits, reel grades, and launch verdicts. One click puts the text on your clipboard.</p>
          </div>
        </div>

        <div className="canvas">
          <div className="canvas-bar">
            <span className="traffic" aria-hidden>
              <i />
              <i />
              <i />
            </span>
            <p>studio / workflows</p>
            <span className="canvas-count">{String(visible.length).padStart(2, "0")} open</span>
          </div>

          <div className="filter-row" role="toolbar" aria-label="Filter workflows">
            {workflowCategories.map((item) => (
              <button key={item} type="button" aria-pressed={category === item} onClick={() => pickCategory(item)}>
                {item}
              </button>
            ))}
          </div>

          <div className="canvas-grid">
            <div className="template-list" role="listbox" aria-label="Workflows">
              {visible.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={item.id === selected.id}
                  onClick={() => setSelectedId(item.id)}
                >
                  <small>{item.category}</small>
                  <span>{item.title}</span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.article
                key={selected.id}
                className="sheet"
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <header>
                  <div>
                    <p className="eyebrow">
                      <span>{selected.category}</span>
                    </p>
                    <h3>{selected.title}</h3>
                    <p>{selected.summary}</p>
                  </div>
                  <button type="button" className="pill" onClick={copyText}>
                    {copied === selected.id ? "Copied" : "Copy"}
                  </button>
                </header>
                <pre>{selected.text}</pre>
                <p className="sr-only" aria-live="polite">
                  {copied === selected.id ? `Copied ${selected.title}` : ""}
                </p>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        <aside id="github" className="repo">
          <div className="repo-copy">
            <p className="eyebrow">
              <span>05</span> Open source
            </p>
            <h2>The paper desk, with the guards left on.</h2>
            <p>
              Foreignscales/grok-bot-trading-desk is a Hyperliquid paper-trading scanner, a backtest engine, and a set of hard risk rules. Public market data. Nothing in it can withdraw.
            </p>
            <ul className="repo-specs">
              <li>
                <strong>Scanner</strong>
                <span>Relative strength versus BTC. Read-only.</span>
              </li>
              <li>
                <strong>Backtest</strong>
                <span>Fees charged. Losing versions kept beside the rest.</span>
              </li>
              <li>
                <strong>Guards</strong>
                <span>1% risk, 1.5× cap, two seats, then a rejection.</span>
              </li>
            </ul>
            <div className="repo-actions">
              <a className="pill pill-solid" href={deskRepo} target="_blank" rel="noopener noreferrer">
                Open the desk <ArrowUpRight />
              </a>
              <a className="pill" href={githubProfile} target="_blank" rel="noopener noreferrer">
                GitHub / Foreignscales <ArrowUpRight />
              </a>
            </div>
            <p className="fine">Paper research. Not a recommendation to buy or sell anything.</p>
          </div>
          <div className="repo-plate" aria-hidden>
            <img src="/media/posters/btc-capitulation.jpg" alt="" />
            <div>
              <span>PAPER</span>
              <strong>Hyperliquid perps</strong>
              <em>Rules in the repo. Numbers labeled.</em>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
