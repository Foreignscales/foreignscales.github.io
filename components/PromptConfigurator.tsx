"use client";

import { useMemo, useState } from "react";
import { Tilt } from "@/components/Tilt";
import { copyText } from "@/lib/copy";
import {
  cadenceOptions,
  compileDeskPrompt,
  compileStarterKit,
  defaultDeskConfig,
  nichePresets,
  type Cadence,
  type DeskRules,
} from "@/lib/configurator";
import { downloadText } from "@/lib/download";

const ruleLabels: { key: keyof DeskRules; label: string }[] = [
  { key: "recency", label: "24h Recency Filter" },
  { key: "dedupe", label: "Deduplication Log" },
  { key: "quiet", label: "Stay Quiet When Nothing Broke" },
  { key: "primaryOnly", label: "Primary Accounts Only (Skip Aggregators)" },
  { key: "calibration", label: "3-Day Taste Calibration Loop" },
];

export function PromptConfigurator() {
  const [niche, setNiche] = useState(defaultDeskConfig.niche);
  const [cadence, setCadence] = useState<Cadence>(defaultDeskConfig.cadence);
  const [rules, setRules] = useState<DeskRules>(defaultDeskConfig.rules);
  const [accounts, setAccounts] = useState(defaultDeskConfig.accounts);
  const [copied, setCopied] = useState(false);

  const config = useMemo(
    () => ({ niche, cadence, rules, accounts }),
    [niche, cadence, rules, accounts],
  );
  const prompt = useMemo(() => compileDeskPrompt(config), [config]);

  async function onCopy() {
    const ok = await copyText(prompt);
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  function onDownload() {
    downloadText("foreignscales-research-desk.md", compileStarterKit(config));
  }

  return (
    <Tilt>
    <section id="configurator" className="cockpit" aria-labelledby="configurator-title">
      <div className="cockpit-head">
        <p className="eyebrow">
          <span>02.1</span> Grok Bot Workflow
        </p>
        <h3 id="configurator-title">Prompt Configurator</h3>
        <p>Build a Research Desk setup, watch the prompt compile live, then copy it or download the starter kit.</p>
      </div>

      <div className="cockpit-grid">
        <div className="cockpit-controls">
          <label className="field">
            <span>Niche</span>
            <input
              value={niche}
              onChange={(event) => setNiche(event.target.value)}
              placeholder="Frontier AI"
              autoComplete="off"
            />
          </label>
          <div className="preset-row" role="group" aria-label="Niche presets">
            {nichePresets.map((preset) => (
              <button
                key={preset}
                type="button"
                className={niche === preset ? "is-active" : ""}
                onClick={() => setNiche(preset)}
              >
                {preset}
              </button>
            ))}
          </div>

          <fieldset className="cadence">
            <legend>Cadence</legend>
            <div className="preset-row">
              {cadenceOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={cadence === option ? "is-active" : ""}
                  aria-pressed={cadence === option}
                  onClick={() => setCadence(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="switch-list">
            {ruleLabels.map((rule) => (
              <label key={rule.key} className="switch-row">
                <span>{rule.label}</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={rules[rule.key]}
                  className={rules[rule.key] ? "switch is-on" : "switch"}
                  onClick={() => setRules((current) => ({ ...current, [rule.key]: !current[rule.key] }))}
                >
                  <i />
                </button>
              </label>
            ))}
          </div>

          <label className="field">
            <span>Optional primary accounts</span>
            <input
              value={accounts}
              onChange={(event) => setAccounts(event.target.value)}
              placeholder="@handle1, @handle2"
              autoComplete="off"
            />
          </label>
        </div>

        <div className="cockpit-output">
          <div className="cockpit-output-bar">
            <span>
              <b className="live-dot" /> Live prompt
            </span>
            <span>{niche.trim() || "Frontier AI"}</span>
          </div>
          <pre aria-live="polite">{prompt}</pre>
          <div className="toolkit-actions">
            <button type="button" className="pill pill-solid" onClick={onCopy}>
              {copied ? "Copied" : "Copy Custom Prompt"}
            </button>
            <button type="button" className="pill" onClick={onDownload}>
              Download Starter Kit (.md)
            </button>
          </div>
        </div>
      </div>
    </section>
    </Tilt>
  );
}
