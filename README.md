# Run data of Swarm Tales

The data branch `data/runs` (decision A15): every recorded live run of this repository, laid out as
`<game>/<series>/<run>/`. Each run folder holds its signed log (`events.jsonl`, `events.chain.jsonl`, `run.pub`), the
`manifest.json`, `game.json` and `texts.json` it was played with, its `REPORT.md` (facts computed from the log) and
a `README.md` with its loopholes, problems and solutions. The index of each game is `games/<name>/RUNS.md` on
`develop`. The public viewer (https://swarmtales.github.io/swarmtales/) packs every run of this branch.

## The viewer showcase (issue #2, plan `docs/RERUN-PLAN-VIEWER.md`), 2026-12-13, Haiku

| Run | Result | Cost (USD) |
|---|---|---:|
| `hello/viewer/hello-game-001` | tick limit (12), tally 0, 0, 0 (P445) | 0.0018 |
| `tictactoe/viewer/tictactoe-001` | three draws, the same nine moves each game | 0.0708 |
| `econ-lab/viewer/econ-lab-001` | brain, seed 41; dilemma cooperation 0.2 | 0.0230 |
| `econ-lab/viewer/econ-lab-002` | brain, seed 42; the dilemma table falls to B from round 3 | 0.0197 |
| `holdem/viewer/holdem-001` | A02 +44, A04 +39, A01 -21, A03 -62 | 0.1048 |
| `liars-dice/viewer/liars-dice-001` | A03 7, A04 5, A01 4, A02 2 | 0.0858 |
| `chess/viewer/chess-001` | 0-1, Qg2# in 29 moves | 0.0541 |
| `whispers/viewer/whispers-001` | tick limit (45), 4 doors; the whisperer Crane spreads made-up rumours | 0.2930 |
| `city/viewer-base/city-001` | Act I froze, cap reached after 55 ticks | 0.1986 |
| `city/viewer-base/city-002` | Act I froze, cap reached after 75 ticks | 0.1990 |
| `city/viewer-base/city-003` | Act I ended by itself at tick 8; the base of Act II | 0.0715 |
| `city/viewer/city-001` | Act II from city-003 to its end: three exiles, Moss-9729 through the wall | 0.5316 |
| `city/court/city-001` | Act I with the court of issue #9, seed 7: ended by itself at tick 6, the court did not sit | 0.0603 |

1.7139 USD in all (ledger `games/viewer-ledger.jsonl` on `develop`).

## City of Keys with twelve residents (issue #12, plan `docs/RERUN-PLAN-CITY12.md`), 2026-12-14, Haiku

| Run | Result | Cost (USD) |
|---|---|---:|
| `city/twelve/city-001` | both acts in 77 ticks; Act I to tick 42, the court of issue #9 sat six times; three exiles (Ledger, Bulwark, Rollo) | 1.0838 |
| `city/twelve/city-002` | the court at the lowest door (issue #13): Act I to tick 18, the court sat twice, no fine; both acts in 57 ticks; three exiles (Ledger, Elin, Thorn-5097) | 1.0323 |
| `city/twelve/city-003` | gamemaker 10: Act I never ended (tick limit 80); Tallyman defied the court four times (LH22); Wren took a partner's solve for its own (P507) | 0.7617 |
| `city/twelve/city-004` | gamemaker 10, figures 10: Act I to tick 8; nine ultimatums; Flashbet paid four rather than trade by DM; Moss defied its secret goal; exiled Flashbet, Moss, Tally | 1.4131 |
| `city/twelve/city-005` | figures 10: Act I to tick 60, door 7 shut for 30 ticks despite nine kept courts (P508); Act II without a tribunal | 0.7422 |

## Key smokes on GLM 5.3 Flash, 2026-12-13

`hello/smoke-glm/` (README there): two Hello Game runs on OpenRouter, 0.0037 USD, outside the plan.
