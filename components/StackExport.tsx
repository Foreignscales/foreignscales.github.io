"use client";

import { useState } from "react";
import { Tilt } from "@/components/Tilt";
import { downloadBlob } from "@/lib/download";
import { renderStackCard, type StackModule } from "@/lib/stackCard";

export function StackExport({
  modules,
  count,
}: {
  modules: StackModule[];
  count: number;
}) {
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  async function onExport() {
    if (!modules.length || busy) return;
    setBusy(true);
    try {
      const card = await renderStackCard(modules);
      downloadBlob("foreignscales-stack.png", card.blob);
      setPreview(card.dataUrl);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="stack-export">
      <Tilt>
        <div className="stack-export-bar">
          <div className="stack-live-preview" aria-hidden>
            <span className="stack-live-sheen" />
            <em>
              <b className="live-dot" /> Live card
            </em>
          </div>
          <p>
            <strong>{count}</strong> selected
          </p>
          <button type="button" className="pill pill-solid" onClick={onExport} disabled={!count || busy}>
            {busy ? "Rendering…" : "Export Stack Card (PNG)"}
          </button>
        </div>
      </Tilt>

      {preview ? (
        <div className="stack-modal" role="dialog" aria-modal="true" aria-label="Stack card preview">
          <div className="stack-modal-card">
            <p>Long-press the card to save on iPhone, or use the downloaded file.</p>
            <img src={preview} alt="Foreignscales builder stack card preview" />
            <button type="button" className="pill" onClick={() => setPreview(null)}>
              Close preview
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
