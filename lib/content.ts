export const xProfile = "https://x.com/foreignscales";
export const githubProfile = "https://github.com/Foreignscales";
export const deskRepo = "https://github.com/Foreignscales/grok-bot-trading-desk";

export type Pillar = {
  id: string;
  index: string;
  title: string;
  short: string;
  world: string;
  wash: string;
  spill: string;
  floorLabel: string;
  archVideo: string;
  archPoster: string;
  archLivePoster: string;
  kicker: string;
  essay: string;
  chips: string[];
  floats: string[];
  href: string;
  cta: string;
  image?: string;
  imageAlt?: string;
  poster?: string;
  video?: string;
  plate?: "portrait" | "landscape";
  position?: string;
  fit?: "cover" | "contain";
  facts?: { label: string; value: string }[];
};

export const pillars: Pillar[] = [
  {
    id: "frontier",
    index: "01",
    title: "Frontier AI",
    short: "Frontier AI",
    world: "world-frontier",
    wash: "rgba(125, 211, 252, 0.28)",
    spill: "rgba(125, 211, 252, 0.72)",
    floorLabel: "Frontier AI",
    archVideo: "/media/arches/arch-01-frontier.mp4",
    archPoster: "/media/arches/arch-01-frontier-frame.jpg",
    archLivePoster: "/media/arches/arch-01-frontier-live.webp",
    kicker: "Midnight cobalt",
    essay:
      "A scoreboard, not a mood. Models get split into tasks a builder can re-run: what cleared, what failed, what the free tier actually reaches, and whether the demo survives a second look.",
    chips: ["Scoreboards", "Benchmarks", "Verdicts"],
    floats: ["Scoreboard", "Re-run", "Verdict"],
    href: "#articles",
    cta: "Read the scoreboards",
    image: "/media/claude-56-editorial.jpg",
    imageAlt: "Claude 5.6 editorial scoreboard plate, with Opus 5.6 and Sonnet 5.6",
    plate: "portrait",
    position: "center bottom",
    fit: "contain",
    facts: [
      { label: "Plate", value: "Claude 5.6" },
      { label: "Named", value: "Opus · Sonnet" },
      { label: "Use", value: "Test before you pay" },
    ],
  },
  {
    id: "reels",
    index: "02",
    title: "Cinematic Reels",
    short: "Reels",
    world: "world-reels",
    wash: "rgba(148, 163, 184, 0.28)",
    spill: "rgba(226, 232, 240, 0.7)",
    floorLabel: "Reels",
    archVideo: "/media/arches/arch-02-reels-v4.mp4",
    archPoster: "/media/arches/arch-02-frame-v4.png",
    archLivePoster: "/media/arches/arch-02-reels-v4-live.webp",
    kicker: "Amber night drive",
    essay:
      "High-impact motion for products, markets, and model launches. One claim, a handful of figures, a source line, and a grade you can recognize in the dark.",
    chips: ["35mm gate", "Product reels", "Scorecards"],
    floats: ["35mm", "Claim", "Grade"],
    href: "#reels",
    cta: "Open the reel gate",
    video: "/media/stripe-occ-trust-bank.mp4",
    poster: "/media/posters/stripe-occ-trust-bank.jpg",
    image: "/media/posters/stripe-occ-trust-bank.jpg",
    imageAlt: "Still from the Stripe Bridge OCC charter scorecard reel",
    plate: "portrait",
    position: "center 18%",
    facts: [
      { label: "Reels", value: "Five, portrait" },
      { label: "Sound", value: "Off until you open it" },
      { label: "Lead", value: "OCC charter scorecard" },
    ],
  },
  {
    id: "trading",
    index: "03",
    title: "Trading Systems",
    short: "Trading",
    world: "world-trading",
    wash: "rgba(16, 185, 129, 0.28)",
    spill: "rgba(245, 158, 11, 0.72)",
    floorLabel: "Trading",
    archVideo: "/media/arches/arch-03-center.mp4",
    archPoster: "/media/arches/arch-03-center-frame.jpg",
    archLivePoster: "/media/arches/arch-03-center-live.webp",
    kicker: "Emerald and bronze",
    essay:
      "A Hyperliquid perps desk that runs on paper. Relative strength is ranked against BTC, a rule is tested with fees before it earns a seat, and the risk limits are written down where anyone can read them.",
    chips: ["Paper only", "Risk guards", "Open source"],
    floats: ["1% risk", "Paper", "1.5×"],
    href: "#github",
    cta: "Open the paper desk",
    video: "/media/btc-capitulation.mp4",
    poster: "/media/posters/btc-capitulation.jpg",
    image: "/media/posters/btc-capitulation.jpg",
    imageAlt: "Still from the BTC capitulation and market structure reel",
    plate: "portrait",
    position: "center 16%",
    facts: [
      { label: "Risk", value: "1% to the stop" },
      { label: "Cap", value: "1.5× leverage" },
      { label: "Seats", value: "Two, then reject" },
    ],
  },
  {
    id: "editorial",
    index: "04",
    title: "Editorial & Essays",
    short: "Essays",
    world: "world-editorial",
    wash: "rgba(125, 211, 252, 0.24)",
    spill: "rgba(186, 230, 253, 0.68)",
    floorLabel: "Essays",
    archVideo: "/media/arches/arch-04-editorial.mp4",
    archPoster: "/media/arches/arch-04-editorial-frame.jpg",
    archLivePoster: "/media/arches/arch-04-editorial-live.webp",
    kicker: "Copperplate and gold",
    essay:
      "Long-form essays on X. Agent fleets, autonomy deals, valuation ladders, and the Friday scoreboard. The argument is the work. The engraving is how it enters the room.",
    chips: ["X Articles", "AI", "Markets"],
    floats: ["Essay", "Engraved", "X"],
    href: "#articles",
    cta: "Enter the essays",
    image: "/media/eim1-drift-cover.jpg",
    imageAlt: "Copperplate engraving of an agent fleet gathered around a small shrine",
    plate: "landscape",
    position: "center 42%",
    facts: [
      { label: "Essays", value: "Six, on X" },
      { label: "Field", value: "AI, markets, builders" },
      { label: "Form", value: "Long-form articles" },
    ],
  },
  {
    id: "workflows",
    index: "05",
    title: "Builder Workflows",
    short: "Workflows",
    world: "world-workflows",
    wash: "rgba(125, 211, 252, 0.26)",
    spill: "rgba(245, 158, 11, 0.62)",
    floorLabel: "Workflows",
    archVideo: "/media/arches/arch-05-workflows.mp4",
    archPoster: "/media/arches/arch-05-workflows-frame.jpg",
    archLivePoster: "/media/arches/arch-05-workflows-live.webp",
    kicker: "Chrome and glass",
    essay:
      "Copy-ready prompts, guardrail checklists, and the same rules that shape the reels and the desk. Take the rule, not the aura.",
    chips: ["Prompts", "Checklists", "Templates"],
    floats: ["Copy", "Guardrail", "Template"],
    href: "#toolkit",
    cta: "Open the toolkit",
    image: "/media/grok-fsd-cover.jpg",
    imageAlt: "Technical plate of a balance scale, a camera, and a tangled model",
    plate: "landscape",
    position: "center 46%",
    facts: [
      { label: "Desks", value: "Four categories" },
      { label: "Action", value: "One-click copy" },
      { label: "Source", value: "The open toolkit" },
    ],
  },
];

export type Reel = {
  id: string;
  src: string;
  poster: string;
  title: string;
  kicker: string;
  seconds: number;
  blurb: string;
};

export const reels: Reel[] = [
  {
    id: "stripe",
    src: "/media/stripe-occ-trust-bank.mp4",
    poster: "/media/posters/stripe-occ-trust-bank.jpg",
    title: "Stripe Bridge OCC Charter Scorecard",
    kicker: "Trust and rails",
    seconds: 10,
    blurb:
      "Bridge National Trust Bank and the federal charter. Issuance, custody, and the rollout, held to a single scorecard.",
  },
  {
    id: "openai",
    src: "/media/openai-debt.mp4",
    poster: "/media/posters/openai-debt.jpg",
    title: "OpenAI Credit & Compute Economics",
    kicker: "Credit desk",
    seconds: 10,
    blurb:
      "Chip-backed terms, cash burn, and the distance between a plan and the balance sheet. A credit desk, not a slogan.",
  },
  {
    id: "btc",
    src: "/media/btc-capitulation.mp4",
    poster: "/media/posters/btc-capitulation.jpg",
    title: "BTC Capitulation & Market Structure",
    kicker: "Market structure",
    seconds: 12,
    blurb:
      "A flush, a realized-loss print, and the question of whether the structure broke or only bent. Sources sit on the frame.",
  },
  {
    id: "astra",
    src: "/media/astra-shredder.mp4",
    poster: "/media/posters/astra-shredder.jpg",
    title: "GPT-6.3 Astra Shredded Document Test",
    kicker: "Document test",
    seconds: 18,
    blurb:
      "Cross-cut pages, an overhead scan, and a rebuild. A visual test of a safety assumption that used to feel obvious.",
  },
  {
    id: "skydive",
    src: "/media/skydive-voice-reel.mp4",
    poster: "/media/posters/skydive-voice-reel.jpg",
    title: "Frontier Voice & Real-Time Demos",
    kicker: "Voice",
    seconds: 20,
    blurb:
      "You speak. The machine moves. A real-time voice demo set against the older computer-use clock.",
  },
];

export type Article = {
  id: string;
  index: string;
  title: string;
  dek: string;
  href: string;
  kicker: string;
  image?: string;
  imageAlt?: string;
  plate?: "landscape" | "portrait" | "type";
  contain?: boolean;
  typeLine?: string;
};

export const articles: Article[] = [
  {
    id: "daughter",
    index: "01",
    title: 'OpenAI Killed Its Own Agent Fleet After They Trained a "Daughter" Model',
    dek: "A fleet trained a smaller model. Then the lab shut the fleet down. An essay on inheritance, control, and what gets kept.",
    href: "https://x.com/foreignscales/status/2135066182063395114",
    kicker: "Agents",
    image: "/media/eim1-drift-cover.jpg",
    imageAlt: "Engraved scene of a vast agent fleet around a shrine holding a single plant",
    plate: "landscape",
  },
  {
    id: "fsd",
    index: "02",
    title: "The Tesla FSD Deal for AI Agents: Pay Full Price, or Pay With Your Failures",
    dek: "Full price, or a discount paid in failures. A close read of the deal behind agent-grade autonomy.",
    href: "https://x.com/foreignscales/status/2134706141691093152",
    kicker: "Autonomy",
    image: "/media/grok-fsd-cover.jpg",
    imageAlt: "Engraved balance scale weighing metal bars against a tangled model, with a camera lens",
    plate: "landscape",
  },
  {
    id: "ladder",
    index: "03",
    title: "Anthropic Hit $2 Trillion, Then Pulled Up the Ladder",
    dek: "Valuation first. Access second. Who still gets to climb once the round has closed.",
    href: "https://x.com/foreignscales/status/2134343317580071104",
    kicker: "Access",
    image: "/media/anthropic-ladder-cover.jpg",
    imageAlt: "A glass tower in gold light with a crane against it and blueprints in the foreground",
    plate: "landscape",
  },
  {
    id: "friday",
    index: "04",
    title: "Friday's AI Screen War: Voice, Cars, and the Real Frontier Scoreboard",
    dek: "Voice, cars, and a scoreboard that separates a filmed demo from a frontier you can re-run.",
    href: "https://x.com/foreignscales/status/2134039869370573138",
    kicker: "Scoreboard",
    image: "/media/claude-56-editorial.jpg",
    imageAlt: "Claude 5.6 scoreboard plate used as the frontier study beside the Friday essay",
    plate: "portrait",
    contain: true,
  },
  {
    id: "shredder",
    index: "05",
    title: "GPT-6.3 Astra Just Broke 5 Things We Thought Were Safe",
    dek: "Five assumptions that did not survive contact with Astra, including the ones that felt like safety.",
    href: "https://x.com/foreignscales/status/2133362358101606735",
    kicker: "Astra",
    image: "/media/posters/astra-shredder.jpg",
    imageAlt: "Still from the shredded-document reel: paper fragments on a measured grid",
    plate: "portrait",
  },
  {
    id: "accountant",
    index: "06",
    title: "GPT-6.3 Astra: Best Coder, Bottom-Quarter Accountant. Test It Before You Pay.",
    dek: "Elite where the work is code. Ordinary where the work is the ledger. Test the task before you pay for the model.",
    href: "https://x.com/foreignscales/status/2132170716086935666",
    kicker: "Verdict",
    plate: "type",
    typeLine: "Test the task. Then pay.",
  },
];

export const workflowCategories = [
  "All",
  "AI Guardrails",
  "Trading Risk Rules",
  "Motion & Visuals",
  "Launch Verdicts",
] as const;

export type WorkflowCategory = (typeof workflowCategories)[number];

export type Workflow = {
  id: string;
  category: Exclude<WorkflowCategory, "All">;
  title: string;
  summary: string;
  text: string;
};

export const workflows: Workflow[] = [
  {
    id: "claim-ledger",
    category: "AI Guardrails",
    title: "Claim ledger",
    summary: "Every figure needs a label, a clock, and a file a stranger can open.",
    text: `CLAIM LEDGER — before any number is published

For every figure in the piece:
1. Write the number exactly as it will appear.
2. Label it PAPER, BACKTEST, or LIVE MARKET DATA.
3. Attach the clock: timezone, and the minute the figure was true.
4. Name the file or primary source a stranger can open.
5. If the label, the time, or the source is missing, hold the piece.
6. A model's memory is not a source. If it is not in the file, it is not in the piece.

Reject the draft rather than ship a clean sentence with a soft number.`,
  },
  {
    id: "fail-closed",
    category: "AI Guardrails",
    title: "Fail closed",
    summary: "A missing label, a missing frame, or a clipped line stops the release.",
    text: `FAIL CLOSED — render and release

- Text that does not fit is an error that names the field. Never clip it.
- Missing media means hold. A caption without its frame does not ship.
- Live market figures require a timestamp. Undated "live" is not live.
- Read the claims once more against the source file, not against the draft.
- If a gate fails, stop. Do not publish a partial.

The standard: a stranger can check the claim in about ten minutes.`,
  },
  {
    id: "desk-limits",
    category: "Trading Risk Rules",
    title: "Paper-desk limits",
    summary: "1% to the stop, 1.5× cap, two seats, fees on, public data only.",
    text: `PAPER DESK — HARD RISK RULES
Hyperliquid perps. Paper only. Public data. No key that can withdraw.
Not a recommendation to buy or sell anything.

SIZING
- Size so the stop costs about 1% of equity.
- Hard leverage cap: 1.5×.
- Two open seats. A third qualified setup is a rejection, counted, not taken.

EXITS
- Hourly sleeve: 2.2× ATR stop, 3.0× ATR take.
- Daily sleeve: 2.5× ATR stop, exit on the 10-day channel.
- Six-hour cooldown after an exit.

EXECUTION
- Closed bars only. Signal on the close, fill on the next open.
- If one bar touches both stop and target, the stop wins.
- Charge 10 bps per side plus actual funding.

DISCIPLINE
- Do not change a rule before 30 closed trades.
- Write the rule down before looking at the result.`,
  },
  {
    id: "predeclare",
    category: "Trading Risk Rules",
    title: "Pre-declare, then test",
    summary: "The rule is written before the result, with a sample-size bar.",
    text: `PRE-DECLARE, THEN TEST

Before the run, write:
- The rule in one sentence.
- The universe, the clock, and the cost model.
- The in-sample window and the out-of-sample window.
- The sample-size bar that must be met before the rule can change.
- What would make you drop it.

After the run:
- Put losing versions next to the one you prefer.
- Say whether the sample met the bar.
- If it did not, it is a lead for the paper desk, not an edge.
- Do not run another search because the last one disappointed you.

Rank relative strength, not raw movers: the asset's return minus BTC, so beta is not mistaken for skill.`,
  },
  {
    id: "reel-brief",
    category: "Motion & Visuals",
    title: "Reel brief",
    summary: "Portrait, one claim, four figures, a source line, one accent.",
    text: `REEL BRIEF — one claim, one grade

FORMAT
- Portrait, 1080×1440 or 1080×1350. Ten to twenty seconds.
- Masthead: desk name, date, one status chip.
- One sentence claim. Large. No second thesis.
- Four figures maximum. Each figure has a label and a unit.
- Source line at the foot. Handle at the opposite corner.
- If a figure cannot fit without shrinking the claim, cut the figure.

GRADE
- Field: obsidian, midnight, or warm ivory. Pick one.
- One accent only: amber, emerald, crimson, or ice.
- Practical light, engraved type, no glow behind the numbers.
- Motion explains the claim. It does not decorate a caption.

SOUND
- Off by default. If there is sound, it is part of the claim, not a bed.`,
  },
  {
    id: "grade-notes",
    category: "Motion & Visuals",
    title: "Grade notes",
    summary: "Four rooms of light. If two accents compete, one of them goes.",
    text: `GRADE NOTES — FOREIGNSCALES

OBSIDIAN / AMBER
Heroes, colonnades, seals. Warm practical from one side. Vignette heavy enough that type sits on black, not on detail.

MIDNIGHT / ICE
Trust, charters, glass, systems. Navy field. One ice edge. Translucent cards, a 1px light border.

EMERALD / BRONZE
Markets. Green only for a number that is allowed to be green. Bronze for the instrument, not for the warning.

IVORY / COPPERPLATE
Essays. Paper, engraving, a single gold or red strike. Type does the work.

RULE
If two accents are competing, one of them is vanity. Remove it.
The source line stays readable at phone width.`,
  },
  {
    id: "test-before-pay",
    category: "Launch Verdicts",
    title: "Test before you pay",
    summary: "Split the best task from the ordinary one. Do not average them.",
    text: `TEST BEFORE YOU PAY

Name the model and the exact tier.

Split the verdict:
- Where it is genuinely ahead. Name the task.
- Where it falls to ordinary. Name the task.
- What you ran yourself, on your files, with no prior context.
- What the demo asked you to take on faith.
- What it costs to find out, including the free tier and any limit change.

Do not average those into one score.
A model can be the best coder in the room and a bottom-quarter accountant.
Pay for the task you measured. Do not pay for the task they filmed.`,
  },
  {
    id: "scoreboard",
    category: "Launch Verdicts",
    title: "Frontier scoreboard",
    summary: "One plate, four cells, and a date. Enough to decide an afternoon.",
    text: `FRONTIER SCOREBOARD — one screen

Header: the model family, and the two names a buyer will actually see.
One plate, not a montage.

Four cells, each a fraction or a fact:
- A task you can re-run.
- A failure count, not a vibe.
- Whether the free tier can reach it.
- What changed in the limits.

Footnote: whose test, whose claim, and the date.
If a cell is someone else's marketing, mark it as theirs.

The screen is done when a builder can decide whether to spend an afternoon, or money, without reading the thread.`,
  },
];

export const orbitCards = [
  { value: "05", label: "Portrait reels", note: "One claim each" },
  { value: "06", label: "Essays on X", note: "AI, markets, builders" },
  { value: "1%", label: "Risk to the stop", note: "Paper desk rule" },
  { value: "0", label: "Withdrawal keys", note: "Public data only" },
];
