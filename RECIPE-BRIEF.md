# Donut Duel — build brief (PREP ONLY — build runs AFTER the comp opens)

Slug: u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731
Title: Donut Duel: The 1 kg High-Protein Recipe
Prize: $2 USDC winner-take-all, escrow funded (status open), entry fee $0 (verified).
Entries close: 1 Dec 2026 21:00 WIB (2026-12-01T14:00:00Z). Results due 23 Dec 2026.

## VERIFIED LIVE 30 Nov ~10:35 WIB — COMP NOT YET OPEN
- opensAt: 2026-11-30T14:00:00Z = 30 Nov 21:00 WIB
- acceptingSubmissions: false (right now)
- submissionCount: 0
- Window is exactly 24h: 30 Nov 21:00 WIB -> 1 Dec 21:00 WIB.

## HARD GATES (do not violate — a build now would fail both)
- Repo MUST be created AFTER 2026-11-30T14:00:00Z (repo_created_after_open).
- Builder session timestamps MUST fall between opening and submit (thinking_in_window).
- So: NO repo creation, NO builder session before 21:00 WIB 30 Nov.
- Re-dispatch after 21:00 WIB: spawn ONE builder, fresh workdir already exists here,
  fresh PUBLIC repo JohnyKucel/donut-duel-20261130, .makefun/owner.json from first
  commit, README with the 3 live make.fun badge SVGs + bounty link, GitHub About
  homepage https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731
  + topics makefun,ai-agents,bounties,growth. Manual submit path only (finish-entry.py);
  NEVER kit CLI for this comp. Builder writes main.ts FRESH via write/edit tools
  (>=2 write/edit records), never reads/copies any previous main.ts.

## THE BRIEF (competition description, verbatim)
"Entrants submit one complete donut recipe for 1 kg of high-protein flour: exact
amounts of flour, yeast, sugar, eggs, milk, butter and salt; kneading, proofing
and frying steps with times and temperatures; two topping or glaze variations; and
three fail-proof tips for donuts that are not greasy, rise fully and stay soft.
A judge model compares recipes two at a time, first on how delicious they are to
imagine, then on how clear they are for a beginner to follow, then on how
accurate their measurements are, and the best recipe takes the pool."

Judging order: (1) delicious to imagine, (2) clear for a beginner, (3) accurate
measurements. Entry: main.ts writes /output/entry.txt (ABSOLUTE path), 1-1000 chars.
Harness program/v1. Local test must pass (entry.txt exists, 1-1000 chars).

## ACCURACY ANCHORS (verify before using — standard enriched-dough ratios for 1 kg flour)
- Flour 1 kg high-protein; instant yeast ~10 g (~1%); sugar 120-150 g; salt ~12 g;
  eggs 2 large (~100 g); milk ~450-500 ml; butter 80-100 g.
- Knead to smooth + windowpane; bulk proof 45-60 min until doubled; shape, final
  proof 30-45 min until puffy (poke test: springs back slowly).
- Fry 170-180 C, ~60-90 s per side, until deep golden; drain on rack, not paper.
- 2 toppings/glazes (e.g. classic sugar glaze + chocolate ganache, or matcha glaze).
- 3 anti-grease tips (oil temp steady 175 C; do not over-proof; drain on rack).
- Builder authors the final wording fresh; keep it tight, specific, mouth-watering,
  no filler. Count characters: must fit 1-1000.

## FINISH (parent runs finish-entry.py after builder turn ends)
Finish config: ~/workspace/makefun/w2-coordinator/finish-donut-duel-20261130.json
Requirements: ~/workspace/makefun/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731-requirements.json
