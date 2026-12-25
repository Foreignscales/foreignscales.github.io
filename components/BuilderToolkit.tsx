"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "@/components/icons";
import { PromptConfigurator } from "@/components/PromptConfigurator";
import { StackExport } from "@/components/StackExport";
import { SwarmCalculator } from "@/components/SwarmCalculator";
import { Tilt } from "@/components/Tilt";
import { copyText } from "@/lib/copy";
import { deskRepo, githubProfile } from "@/lib/content";
import {
  toolkitCategories,
  toolkitItems,
  type ToolkitCategory,
} from "@/lib/toolkit";
import { cn } from "@/lib/cn";

const defaultStack = ["research-desk", "paper-desk", "launch-scorecard"];

export function BuilderToolkit() {
  const [category, setCategory] = useState<ToolkitCategory>("All");
  const [openId, setOpenId] = useState<string | null>(toolkitItems[0].id);
  const [copied, setCopied] = useState("");
  const [stack, setStack] = useState<string[]>(defaultStack);

  const visible = useMemo(
    () =>
      category === "All"
        ? toolkitItems
        : toolkitItems.filter((item) => item.categories.includes(category)),
    [category],
  );

  const selectedModules = toolkitItems
    .filter((item) => stack.includes(item.id))
    .map((item) => ({ title: item.title, badge: item.badge }));

  async function onCopy(id: string, value: string) {
    const ok = await copyText(value);
    if (!ok) return;
    setCopied(id);
    window.setTimeout(() => setCopied((current) => (current === id ? "" : current)), 1600);
  }

  function toggleStack(id: string) {
    setStack((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  return (
    <section id="toolkit" className="toolkit">
      <span id="workflows" className="anchor-alias" />
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">
            <span>02</span> Builder Toolkit
          </p>
          <div>
            <h2>Packages, scripts, prompts, and how-to guides.</h2>
            <p>
              The open hub for builders. Filter the desk, copy a prompt or command, and open the full guide in place.
            </p>
          </div>
        </div>

        <div className="filter-row" role="toolbar" aria-label="Filter toolkit">
          {toolkitCategories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <StackExport modules={selectedModules} count={stack.length} />

        <div className="toolkit-grid">
          {visible.map((item) => {
            const open = openId === item.id;
            const inStack = stack.includes(item.id);
            return (
              <Tilt key={item.id} className="toolkit-card">
                <article>
                  <header>
                    <p className="toolkit-badge">{item.badge}</p>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <ul className="chip-row">
                      {item.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </header>
                  <div className="toolkit-actions">
                    <button type="button" className="pill pill-solid" onClick={() => onCopy(item.id, item.copyText)}>
                      {copied === item.id ? "Copied" : item.copyLabel}
                    </button>
                    <button
                      type="button"
                      className="pill"
                      aria-expanded={open}
                      onClick={() => setOpenId(open ? null : item.id)}
                    >
                      {open ? "Close" : item.expandLabel}
                    </button>
                    <button
                      type="button"
                      className={cn("pill", inStack && "is-stacked")}
                      aria-pressed={inStack}
                      onClick={() => toggleStack(item.id)}
                    >
                      {inStack ? "In Stack" : "+ Add to Stack"}
                    </button>
                    {item.href ? (
                      <a className="pill" href={item.href} target="_blank" rel="noopener noreferrer">
                        {item.hrefLabel ?? "Open"} <ArrowUpRight />
                      </a>
                    ) : null}
                  </div>
                  <div className={cn("toolkit-panel", open && "is-open")} hidden={!open}>
                    <pre>{item.id === "research-desk" || item.id === "launch-scorecard" ? item.copyText : item.body}</pre>
                    {item.id === "research-desk" || item.id === "launch-scorecard" ? <p>{item.body}</p> : null}
                  </div>
                  <p className="sr-only" aria-live="polite">
                    {copied === item.id ? `Copied ${item.title}` : ""}
                  </p>
                </article>
              </Tilt>
            );
          })}
        </div>

        <PromptConfigurator />
        <SwarmCalculator />

        <Tilt>
        <aside id="github" className="repo">
          <div className="repo-copy">
            <p className="eyebrow">
              <span>Open source</span>
            </p>
            <h2>The paper desk, with the guards left on.</h2>
            <p>
              Foreignscales/grok-bot-trading-desk is a Hyperliquid paper-trading scanner, a backtest engine, and a set of hard risk rules. Public market data. Nothing in it can withdraw.
            </p>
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
        </aside>
        </Tilt>
      </div>
    </section>
  );
}
