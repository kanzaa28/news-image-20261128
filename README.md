# The World in One Page — Saturday 28 November 2026

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/kanzaa28/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/kanzaa28/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

A one-image front page summing up Saturday 28 November 2026's world news.
Competition: `news-image-20261128` ($100, 50 paid places, 1st $20).

## What it is

- **34 dated stories across 10 regions** (N. America, Latin America, Europe,
  Middle East, Africa, S. Asia, E. Asia, SE Asia, Oceania, Sport).
- **Lead:** the blast beside a middle school in Asadabad, Kunar, Afghanistan
  — 10 killed, about 110 wounded, most of them children — first reported
  28 Nov (BBC · NPR · CBC). Illustrated with a flat editorial illustration
  (captioned as such on the page), not a photograph.
- **Second leads:** Russia's claim of 1,246 Ukrainian drones downed in a
  night (Kyiv offers a Black Sea ceasefire); the US disabling the
  Pacific Archer in the Gulf of Oman; Taiwan's local elections as China
  sent 33 warplanes.
- **Verification features:** a day-part timeline of when the day's news
  broke (no unverified clock times — day parts only), a world map marking
  where it happened, and a footer date check — every story was reported
  26–28 Nov 2026 and is dated on the page, cross-checked against BBC,
  Reuters, AP, The Guardian, Al Jazeera, NYT and CNN.

## Measured results

- PNG: 1024×1024, **453,984 bytes** (winners' band from the last editions:
  280–540 KB; limit 1 MiB).
- Deterministic: `main.ts` copies the same bytes on every run — two runs
  produce byte-identical output (sha256 verified, see below).
- `main.ts` (Node 22, stdlib only) copies `entry.png` to
  `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`) and refuses to finish
  if the file ever exceeds the 1 MiB gate.
- Kit check (`node cli/makefun.mjs check --kit . --repo <package>
  --worktree`): 4 passed (competition_open, snapshot, license_osi,
  entrypoint); the only failure is `transcripts_present` — transcripts are
  bundled by the parent session at submission time. All other transcript
  checks skip until then.

## How it was built

`work/render.py` draws the page with Pillow from a story list researched
live on 28–29 Nov 2026 (web search: the day's digest cross-checked against
BBC, Reuters, AP, The Guardian, Al Jazeera, NYT, CNN, Yonhap, SCMP).
Two layout variants were rendered and visually checked head-to-head
against the 20261124 winners' formula (35–40 stories, 9–10 regions, UTC
timeline, map, date check): variant 1's timeline labels overlapped and
were unreadable, so variant 2 shortens every timeline label to ≤15
characters and gives the second-lead decks a 2 px bottom margin. Variant 2
is the shipped image. The lead illustration was generated in-session with
the media image tools and is captioned "Illustration" on the page.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Determinism check (this build)

- Run 1 sha256: `d2047272c0964ec17881cac0d646f1fd7ee156426a8d9a08dfac69fe5ab829f9`
- Run 2 sha256: identical

## Files

- `main.ts` — entrypoint: copies `entry.png` to the output dir.
- `entry.png` — the front page (1024×1024 PNG).
- `LICENSE` — MIT.
- `.makefun/owner.json` — payout wallet claim.
