"use client";

import { useMemo, useState } from "react";
import { Tilt } from "@/components/Tilt";
import { useAnimatedNumber } from "@/lib/animate";

type RateCard = {
  id: string;
  label: string;
  input: number;
  cached: number;
};

const defaultRates: RateCard[] = [
  { id: "planner", label: "Frontier Planner", input: 5, cached: 1.25 },
  { id: "workhorse", label: "Mid-Tier Workhorse", input: 1.5, cached: 0.3 },
  { id: "flash", label: "Flash Swarm Tier", input: 0.1, cached: 0.006 },
];

function money(value: number) {
  return value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
}

function blended(rate: RateCard, cacheHit: number) {
  return rate.input * (1 - cacheHit) + rate.cached * cacheHit;
}

export function SwarmCalculator() {
  const [volumeM, setVolumeM] = useState(80);
  const [cachePct, setCachePct] = useState(40);
  const [offloadPct, setOffloadPct] = useState(85);
  const [rates, setRates] = useState(defaultRates);

  const result = useMemo(() => {
    const cacheHit = cachePct / 100;
    const offload = offloadPct / 100;
    const planner = rates.find((rate) => rate.id === "planner") ?? defaultRates[0];
    const flash = rates.find((rate) => rate.id === "flash") ?? defaultRates[2];
    const frontier = volumeM * blended(planner, cacheHit);
    const hybrid = volumeM * (1 - offload) * blended(planner, cacheHit) + volumeM * offload * blended(flash, cacheHit);
    const savings = Math.max(0, frontier - hybrid);
    const savingsPct = frontier > 0 ? (savings / frontier) * 100 : 0;
    return { frontier, hybrid, savings, savingsPct };
  }, [volumeM, cachePct, offloadPct, rates]);

  function updateRate(id: string, field: "input" | "cached", value: string) {
    const next = Number(value);
    setRates((current) =>
      current.map((rate) => (rate.id === id ? { ...rate, [field]: Number.isFinite(next) ? next : 0 } : rate)),
    );
  }

  const maxBar = Math.max(result.frontier, result.hybrid, 1);
  const frontierShown = useAnimatedNumber(result.frontier);
  const hybridShown = useAnimatedNumber(result.hybrid);
  const savingsShown = useAnimatedNumber(result.savings);
  const savingsPctShown = useAnimatedNumber(result.savingsPct);
  const frontierBar = useAnimatedNumber((result.frontier / maxBar) * 100);
  const hybridBar = useAnimatedNumber((result.hybrid / maxBar) * 100);

  return (
    <Tilt>
    <section id="calculator" className="cockpit calculator" aria-labelledby="calculator-title">
      <div className="cockpit-head">
        <p className="eyebrow">
          <span>02.2</span> Telemetry
        </p>
        <h3 id="calculator-title">AI Model Economics & Swarm Calculator</h3>
        <p>
          Model monthly input spend for an all-frontier desk versus a Planner + Flash Swarm split. Rates below are editable reference prices, not a live quote.
        </p>
      </div>

      <div className="calc-grid">
        <div className="cockpit-controls">
          <label className="slider-field">
            <span>
              Monthly Input Volume <strong>{volumeM}M tokens</strong>
            </span>
            <input
              type="range"
              min={1}
              max={500}
              value={volumeM}
              onChange={(event) => setVolumeM(Number(event.target.value))}
            />
          </label>
          <label className="slider-field">
            <span>
              Cache Hit Rate <strong>{cachePct}%</strong>
            </span>
            <input
              type="range"
              min={0}
              max={90}
              value={cachePct}
              onChange={(event) => setCachePct(Number(event.target.value))}
            />
          </label>
          <label className="slider-field">
            <span>
              Work Offloaded to Flash Swarm <strong>{offloadPct}%</strong>
            </span>
            <input
              type="range"
              min={0}
              max={95}
              value={offloadPct}
              onChange={(event) => setOffloadPct(Number(event.target.value))}
            />
          </label>

          <div className="rate-table">
            <p className="fine">Editable reference rates, $ per million tokens.</p>
            {rates.map((rate) => (
              <div key={rate.id} className="rate-row">
                <strong>{rate.label}</strong>
                <label>
                  Input
                  <input
                    type="number"
                    min={0}
                    step={0.001}
                    value={rate.input}
                    onChange={(event) => updateRate(rate.id, "input", event.target.value)}
                  />
                </label>
                <label>
                  Cached
                  <input
                    type="number"
                    min={0}
                    step={0.001}
                    value={rate.cached}
                    onChange={(event) => updateRate(rate.id, "cached", event.target.value)}
                  />
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="telemetry">
          <article>
            <span>
              <b className="live-dot" /> All-Frontier Monthly Cost
            </span>
            <strong>{money(frontierShown)}</strong>
          </article>
          <article>
            <span>
              <b className="live-dot" /> Hybrid Planner + Swarm Cost
            </span>
            <strong>{money(hybridShown)}</strong>
          </article>
          <article className="is-save">
            <span>
              <b className="live-dot" /> Monthly Savings
            </span>
            <strong>
              {money(savingsShown)} · {savingsPctShown.toFixed(1)}%
            </strong>
          </article>
          <div className="bar-compare" aria-hidden>
            <div>
              <span>Frontier</span>
              <i style={{ width: `${frontierBar}%` }} />
            </div>
            <div>
              <span>Hybrid</span>
              <i className="is-hybrid" style={{ width: `${hybridBar}%` }} />
            </div>
          </div>
        </div>
      </div>
    </section>
    </Tilt>
  );
}
