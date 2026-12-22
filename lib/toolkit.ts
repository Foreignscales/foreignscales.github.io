import { deskRepo } from "@/lib/content";

export const toolkitCategories = [
  "All",
  "Packages",
  "Scripts & Prompts",
  "How-To Guides",
  "Ideas",
] as const;

export type ToolkitCategory = (typeof toolkitCategories)[number];

export type ToolkitItem = {
  id: string;
  categories: Exclude<ToolkitCategory, "All">[];
  badge: string;
  title: string;
  description: string;
  tags: string[];
  copyLabel: string;
  copyText: string;
  expandLabel: string;
  body: string;
  href?: string;
  hrefLabel?: string;
};

export const toolkitItems: ToolkitItem[] = [
  {
    id: "research-desk",
    categories: ["Scripts & Prompts", "How-To Guides"],
    badge: "Prompts + How-To",
    title: "Research Desk Setup",
    description:
      "A dedicated research loop: 8–12 primary accounts, a 24-hour recency filter, a dedupe log, silence when nothing cleared, and a 3-day calibration pass.",
    tags: ["Research", "Primary sources", "24h filter"],
    copyLabel: "Copy prompt",
    expandLabel: "View full prompt",
    copyText: `RESEARCH DESK — daily scan

Goal: surface primary signals, not recycled takes.

SETUP
1. Build a private list of 8–12 primary niche accounts: founders, builders, and reporters who ship or break news. Skip aggregators, quote-tweet farms, and accounts that only remix.
2. Each session, scan only posts from the last 24 hours.
3. Keep a dedupe log with: URL, claim, source, timestamp, and whether you already used it.
4. If nothing new cleared the bar, stay silent. Do not invent a post to fill the day.

FILTER
- Prefer the original speaker over a recap.
- A claim without a primary link does not enter the draft.
- Label rumor vs confirmed.
- Drop anything already in the dedupe log.

CALIBRATION — every 3 days
- Review what you posted vs what you skipped.
- Drop accounts that only remix. Add one primary source you missed.
- Tighten the niche if the list drifted into general AI chatter.

OUTPUT
- 3 bullets max: what changed, who said it, why a builder should care.
- Keep the source URL on the same line as the claim.`,
    body: `How to run it

1. Choose one niche for the desk. Mixing five niches makes the 24-hour scan noisy.
2. Write the 8–12 names down before you open the timeline. If you cannot name them, the desk is not set up.
3. Scan once. Log every candidate. Then decide.
4. Silence is a valid output. A quiet day is better than a recycled take.
5. Recalibrate every 3 days against the log, not against memory.

The prompt is the operating system. The log is the memory.`,
  },
  {
    id: "paper-desk",
    categories: ["Packages"],
    badge: "Packages",
    title: "Hyperliquid Paper-Trading Desk",
    description:
      "Relative-strength vs BTC perps, hard risk rails, and a live dashboard. Public market data only. Nothing in the repo can withdraw.",
    tags: ["Hyperliquid", "Paper only", "Risk rails"],
    copyLabel: "Copy clone",
    expandLabel: "Open guide",
    href: deskRepo,
    hrefLabel: "Open GitHub",
    copyText: `git clone https://github.com/Foreignscales/grok-bot-trading-desk.git
cd grok-bot-trading-desk`,
    body: `What you get
- Relative strength ranked against BTC, not raw movers.
- A paper desk with fees on and losing versions kept beside the rest.
- Hard rails: 1% risk to the stop, 1.5× leverage cap, two open seats, then a rejection.

How to use it
1. Clone the repo.
2. Read the risk rules before you run a scan.
3. Treat every number as paper research on public data.

Not financial advice. Not a recommendation to buy or sell anything.
Repo: ${deskRepo}`,
  },
  {
    id: "agent-triage",
    categories: ["How-To Guides", "Ideas"],
    badge: "How-To + Ideas",
    title: "3-Bucket Agent Triage Framework",
    description:
      "Sort multi-agent asks by reversibility: auto-execute with a nightly one-line digest, a 48-hour auto-expiring backlog, and one pinned slot-1 blocker.",
    tags: ["Agents", "Reversibility", "Triage"],
    copyLabel: "Copy spec",
    expandLabel: "Open guide",
    copyText: `3-BUCKET AGENT TRIAGE

Sort every incoming ask by reversibility.

BUCKET 1 — AUTO-EXECUTE
- Reversible, low blast radius, already specified.
- Run it.
- Write one line in the nightly digest: what ran, the result, and the link.
- If it fails, stop and move it to bucket 3.

BUCKET 2 — 48H BACKLOG
- Useful, not urgent, reversible.
- Park it with an expiry timestamp 48 hours out.
- If nobody claims it by expiry, drop it. Do not silently revive.

BUCKET 3 — PINNED SLOT-1 BLOCKERS
- Irreversible, public, money, access, or unclear owner.
- One pinned slot only. Everything else waits.
- Do not start bucket 1 work that would collide with the blocker.

RULE
If you cannot name the undo path, it is not bucket 1.`,
    body: `Decision order
1. Can this be undone in one step? If no, it is bucket 3.
2. Is the spec complete enough to run without a follow-up question? If no, it is bucket 2 or 3.
3. Does it collide with the pinned blocker? If yes, it waits.

Nightly digest
- One line per auto-executed item.
- No essay. No backlog dump.
- If bucket 1 was empty, say so in one line.

The framework fails when everything is treated as urgent. Slot-1 exists so the rest of the system can stay boring.`,
  },
  {
    id: "launch-scorecard",
    categories: ["Scripts & Prompts"],
    badge: "Scripts & Prompts",
    title: "Frontier Launch Scorecard Prompt",
    description:
      "Turn a breaking model or product drop into a sharp one-line verdict and a four-bullet economic scorecard within minutes.",
    tags: ["Launches", "Scorecard", "Verdict"],
    copyLabel: "Copy prompt",
    expandLabel: "View full prompt",
    copyText: `FRONTIER LAUNCH SCORECARD

You are scoring a breaking model or product drop for a builder who has minutes, not an afternoon.

INPUT
- Product / model name and exact tier
- What shipped, in one sentence
- Price, limits, and availability if known
- Primary source URL

OUTPUT — nothing else
1. VERDICT — one line. Sharp. No hedge stack.
2. SCORECARD — exactly four bullets:
   - Task: the job a builder can re-run today
   - Failure: what broke, or what still needs a human
   - Access: free tier, waitlist, region, or paid wall
   - Economics: what it costs to find out, including time
3. SOURCE LINE — whose claim, whose test, and the clock.

RULES
- Do not average a strong task and a weak task into one score.
- If a cell is marketing, mark it as theirs.
- If a cell is unknown, write UNKNOWN. Do not invent a number.
- A demo is not a re-run. Say which one you have.`,
    body: `Use this in the first ten minutes after a drop.

Write the verdict last, after the four bullets exist. If a bullet is UNKNOWN, the verdict has to stay narrow.

Good verdict: "Strong on the coding task they filmed. Unproven on the ledger task they skipped."
Weak verdict: "Huge leap for humanity."

The scorecard is done when a builder can decide whether to spend an afternoon, or money, without reading the thread.`,
  },
  {
    id: "ffmpeg-reels",
    categories: ["Scripts & Prompts"],
    badge: "Scripts & Prompts",
    title: "Vertical 35mm Reel FFmpeg Pipeline",
    description:
      "Ready-to-run ffmpeg commands that normalize vertical 720×1280 and 1080×1440 H.264 yuv420p faststart reels for crisp X playback.",
    tags: ["ffmpeg", "H.264", "faststart"],
    copyLabel: "Copy commands",
    expandLabel: "Open guide",
    copyText: `# 1080×1440 master — portrait reel for X
ffmpeg -y -i input.mp4 \\
  -vf "scale=1080:1440:force_original_aspect_ratio=increase,crop=1080:1440,fps=30,format=yuv420p" \\
  -c:v libx264 -preset slow -crf 18 -profile:v high -level 4.1 \\
  -movflags +faststart \\
  -c:a aac -b:a 160k -ar 48000 \\
  reel-1080x1440.mp4

# 720×1280 delivery — lighter vertical cut
ffmpeg -y -i input.mp4 \\
  -vf "scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,fps=30,format=yuv420p" \\
  -c:v libx264 -preset slow -crf 20 -profile:v high -level 4.0 \\
  -movflags +faststart \\
  -c:a aac -b:a 128k -ar 48000 \\
  reel-720x1280.mp4`,
    body: `Why these flags
- yuv420p keeps playback compatible on phones.
- +faststart moves the moov atom forward so the reel starts before the full file downloads.
- 30 fps is enough for a 10–20s scorecard. Higher frame rates inflate size without helping the claim.
- CRF 18 on the 1080 master, CRF 20 on the 720 delivery.

Check the result
ffprobe -hide_banner reel-1080x1440.mp4

Confirm: 1080×1440 or 720×1280, h264, yuv420p, and aac if the source had sound.

If the source is already vertical, still run the scale/crop so every reel in the gate shares one frame.`,
  },
  {
    id: "essay-blueprint",
    categories: ["How-To Guides", "Ideas"],
    badge: "How-To + Ideas",
    title: "High-Bookmark Essay Blueprint",
    description:
      "An editorial framework for turning breaking AI and market shifts into long-form essays that earn real bookmarks and replies.",
    tags: ["Essays", "Bookmarks", "Editing"],
    copyLabel: "Copy blueprint",
    expandLabel: "Open guide",
    copyText: `HIGH-BOOKMARK ESSAY BLUEPRINT

A bookmark is a promise to return. Write the piece someone will need later.

1. THE SHIFT
- Name the change in one sentence.
- Date it. A shift without a clock is a mood.

2. THE SPLIT
- What actually changed.
- What people are pretending changed.
- Who pays, who waits, who gets locked out.

3. THE MECHANISM
- Show the moving part: incentive, limit, price, access, or eval.
- One concrete example beats three metaphors.

4. THE BUILDER TEST
- What can a reader re-run, check, or refuse this week?
- If the essay cannot survive that question, it is commentary.

5. THE CLOSE
- One line worth saving.
- A source list a stranger can open.
- No call to worship. No fake urgency.

EDIT PASS
- Cut any sentence that only restates the headline.
- Keep figures labeled and sourced.
- Read it once as a skeptic who will bookmark only if the piece still works tomorrow.`,
    body: `When to use this
Use it when a launch, filing, or market print will still matter after the timeline moves on.

What earns the bookmark
- A split the reader can reuse
- A mechanism they did not have language for
- A test they can run without you

What earns a reply
- A precise disagreement
- A missing source
- A builder asking how to apply the test

Do not chase either with a hotter adjective. Chase them with a cleaner split.`,
  },
];
