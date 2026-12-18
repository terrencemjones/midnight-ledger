# Midnight Ledger: Six Debts Before Dawn

[![make.fun](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/terrencemjones/midnight-ledger/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/terrencemjones/midnight-ledger/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

Outbid six underworld creditors with a shrinking hand of four-suit cards, across a
retro low-poly 3D ledger desk: chunky flat-shaded polygons, a limited midnight
palette, and slight pixel artifacts from a low-resolution render pass — while the
cards and ledger chrome stay crisp on top.

**24 unique cards. 4 suits. 6 rival profiles. 36 contracts across a six-encounter campaign. Offline solo play.**

## How to play

Open `game/index.html` in a desktop browser. That is the whole install: one static
file, no network requests, no external fonts or libraries.

## Rules

- The deck is 24 cards: four original suits — **Key, Eye, Bell, Quill** — valued 1–6.
- Each of the six encounters is one debt against one creditor. Six contracts are
  revealed in a track; every contract favors one suit and pays 1–3 seals.
  Six encounters × six contracts = **36 contract positions** (seeded schedules,
  not 36 different mechanics).
- You and the rival are each dealt 5 cards from the shared deck; the rival's hand
  stays face down. Both hands refill after turns 1–5.
- Every turn, the rival **commits a hidden card before you pick**. You select a
  card and confirm; both bids are revealed.
- Strength = printed value **+2 if the suit matches the contract**. Higher
  strength takes the seals; a tie pays nobody.
- After six turns the higher seal total wins the encounter. **A tied total is a
  house win** — the house rule is stated in the ledger rail and on the loss screen.
- Winning advances to the next creditor; losing offers a retry of the same debt.
  Clearing the sixth creditor completes the campaign.

The six rivals (Mara Voss, Old Fenwick, The Cartographer, Sister Bellamy,
Casper Quill, Madame Ledger) each have a named tendency — suit-matching,
high bidding, conserving strong cards, or a balanced mix — that weights how
they choose their committed card. Shuffles and contract schedules are seeded
per encounter, so a retry replays the same deal against the same rival.

## Controls

- **Mouse:** click a card to select it, click it again (or *Confirm bid*) to play it.
- **Keyboard:** ← / → select a card, Enter confirms / continues, Esc pauses
  (resume or quit to title). Selection and focus are always visible; nothing
  is hover-only.

## Source outline

Everything lives in `game/index.html` (inline CSS and JavaScript):

- **Encounter logic** — a small pure core (`newEncounter`, `commitRival`,
  `playTurn`) with a seeded RNG; the UI, the screenshot staging, and the
  `?selftest=1` check all drive this same code, so every state on screen is
  reachable by legal play.
- **Diorama renderer** — a hand-rolled flat-shaded polygon scene (desk, lamp
  with dithered light cone, contract board, campaign plaques, dossier stacks,
  seal-coin stacks that mirror the live totals) drawn to a 400×372 canvas and
  upscaled with `image-rendering: pixelated` for the retro low-poly 3D look.
  Ordered Bayer dithering shades the shadows; cards and text are a crisp DOM
  layer above the pixelated scene.
- **Staging** — `?stage=title|cover|win|loss` reaches each screenshot state by
  actually playing the campaign seed with a searched line of legal picks
  (cover = debt 3, turn 4; win = all six debts cleared; loss = a genuine
  house win). No score overrides. `?selftest=1` verifies every encounter is
  both winnable and losable and that the deck holds 24 unique cards.

`main.ts` packages `game/` and `screenshots/` into the output directory and
writes `dossier.json` via the vendored `vendor/makefun-game.ts`.

## Screenshots

1. `1-cover.jpg` — mid-game table: debt 3, turn 4, both hands, active contract,
   both seal totals, populated turn receipts, campaign ladder.
2. `2-title.jpg` — title over the ledger desk with the six creditor dossiers.
3. `3-win.jpg` — campaign complete, settlement receipt over the retained table.
4. `4-loss.jpg` — house win, same table retained, retry offered.

## License

MIT — see `LICENSE`. All names, suits, portraits, and artwork are original.
