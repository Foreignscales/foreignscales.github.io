export const nichePresets = [
  "Frontier AI",
  "Crypto & Perps",
  "SaaS & Indie",
  "Macro & Markets",
  "Biotech",
] as const;

export const cadenceOptions = [
  "Breaking (Every 2h)",
  "Every 6h",
  "Daily Digest",
] as const;

export type Cadence = (typeof cadenceOptions)[number];

export type DeskRules = {
  recency: boolean;
  dedupe: boolean;
  quiet: boolean;
  primaryOnly: boolean;
  calibration: boolean;
};

export type DeskConfig = {
  niche: string;
  cadence: Cadence;
  rules: DeskRules;
  accounts: string;
};

export const defaultDeskConfig: DeskConfig = {
  niche: "Frontier AI",
  cadence: "Daily Digest",
  rules: {
    recency: true,
    dedupe: true,
    quiet: true,
    primaryOnly: true,
    calibration: true,
  },
  accounts: "",
};

export function compileDeskPrompt(config: DeskConfig) {
  const niche = config.niche.trim() || "Frontier AI";
  const accounts = config.accounts
    .split(/[,\n]/)
    .map((item) => item.trim())
    .filter(Boolean);

  const cadenceLine =
    config.cadence === "Breaking (Every 2h)"
      ? "Scan every 2 hours. Surface only what broke since the last pass."
      : config.cadence === "Every 6h"
        ? "Scan every 6 hours. Batch the strongest primary signals."
        : "Run once a day. Deliver a single digest, not a stream.";

  const rules = [
    config.rules.recency
      ? "24h Recency Filter: ON. Ignore anything older than 24 hours."
      : "24h Recency Filter: OFF. Still prefer the newest primary source.",
    config.rules.dedupe
      ? "Deduplication Log: ON. Record URL, claim, source, and timestamp. Skip repeats."
      : "Deduplication Log: OFF.",
    config.rules.quiet
      ? "Stay Quiet When Nothing Broke: ON. Silence is a valid output. Do not invent a post."
      : "Stay Quiet When Nothing Broke: OFF.",
    config.rules.primaryOnly
      ? "Primary Accounts Only: ON. Use founders, builders, and reporters. Skip aggregators."
      : "Primary Accounts Only: OFF.",
    config.rules.calibration
      ? "3-Day Taste Calibration Loop: ON. Every 3 days, drop remix accounts and add one missed primary source."
      : "3-Day Taste Calibration Loop: OFF.",
  ];

  return `GROK BOT RESEARCH DESK — ${niche}

NICHE
${niche}

CADENCE
${config.cadence}
${cadenceLine}

RULES
${rules.map((rule) => `- ${rule}`).join("\n")}

PRIMARY ACCOUNTS
${
  accounts.length
    ? accounts.map((account) => `- ${account}`).join("\n")
    : "- Build a private list of 8–12 primary accounts in this niche before the first scan."
}

OUTPUT
- 3 bullets max: what changed, who said it, why a builder should care.
- Keep the source URL on the same line as the claim.
- Label rumor vs confirmed.
- A claim without a primary link does not enter the draft.`;
}

export function compileStarterKit(config: DeskConfig) {
  const prompt = compileDeskPrompt(config);
  return `# Foreignscales Research Desk Starter Kit

Niche: ${config.niche.trim() || "Frontier AI"}
Cadence: ${config.cadence}

Drop the prompt below into Grok Bot as the desk operating system. Keep a dedupe log beside it.

## Setup
1. Name the niche before the first scan.
2. Write the primary account list down. If you cannot name them, the desk is not set up.
3. Scan on the cadence above. Log every candidate, then decide.
4. Recalibrate on the loop you enabled.

## Prompt

\`\`\`
${prompt}
\`\`\`

## Notes
- Silence is a valid output.
- Public sources only.
- foreignscales.github.io · @Foreignscales
`;
}
