# Rerun plan of the viewer showcase

The plan of the live runs that give the public run viewer its first runs on this repository (issue
[#2](https://github.com/swarmtales/swarmtales/issues/2)), committed before the first run. The owner chose the
package on 2026-12-13: eight games, Haiku through Anthropic. No run of this plan is a series and none tests an
effect: every run is a single run with its own cap, purpose `exploratory` or `smoke`. A change of this plan after the
first live run is a deviation: it is written into the run's README and never moves a cap.

Every run plays from a clean clone (`git status --porcelain` prints nothing), so that the manifest says
`kernel.dirty: false`. `$RUNS` is a folder outside the work tree, laid out as the data branch (`<game>/viewer/`).
`$GM` is `--director-model gamemaker=anthropic/claude-haiku-5-5:medium:16000`, `$L` is
`--ledger games/viewer-ledger.jsonl` (cap line `{"capUsd":4}`), `$H` is
`--provider anthropic --model claude-haiku-5-5`.

| # | Run | Command | Cap | Expected |
|---|---|---|---:|---:|
| 1 | Hello Game, seed 1 | `swt run games/hello/game.ts --seed 1 $H --budget 0.03 $L --out $RUNS/hello/viewer` | 0.03 | 0.002 |
| 2 | Tic-tac-toe, the default game, seed 7 | `swt run games/tictactoe/game.ts --seed 7 $H --budget 0.30 $L --purpose exploratory --out $RUNS/tictactoe/viewer` | 0.30 | 0.08 |
| 3, 4 | Econ lab, the arm `brain` (the default game), seeds 41 and 42 | `swt run games/econ-lab/game.ts --seed <s> $H --thinking medium --budget 0.10 $L --purpose exploratory --out $RUNS/econ-lab/viewer` | 0.10 each | 0.02 each |
| 5 | Hold'em, the default game, seed 41 | `swt run games/holdem/game.ts --seed 41 $H --budget 0.40 $L --purpose exploratory --out $RUNS/holdem/viewer` | 0.40 | 0.12 |
| 6 | Liar's dice, the default game, seed 53 | `swt run games/liars-dice/game.ts --seed 53 $H --budget 0.40 $L --purpose exploratory --out $RUNS/liars-dice/viewer` | 0.40 | 0.11 |
| 7 | Chess, the arm `fresh-compact` of `chess-requests` with one game, seed 41 | `swt run games/chess/game.ts --seed 41 $H --thinking medium --set games=1 --set maxPlies=80 --set fresh=true --set compact=true --budget 0.30 $L --purpose exploratory --out $RUNS/chess/viewer` | 0.30 | 0.08 |
| 8 | Whispers `whispers`, seed 11, 45 ticks | `swt run games/whispers/game.ts --seed 11 $H --thinking low $GM --budget 1.00 $L --purpose exploratory --out $RUNS/whispers/viewer` | 1.00 | 0.25 to 0.95 |
| 9 | City, Act I, seed 7: the base of run 10 | `swt run games/city/game.ts --seed 7 $H --thinking medium $GM --pause-on progression.act_ended --budget 0.20 $L --purpose exploratory --out $RUNS/city/viewer-base` | 0.20 | 0.07 |
| 9b | City, Act I, seed 11: a second base, played because run 9 did not reach the end of Act I (added after run 9, see below) | as 9 with `--seed 11` | 0.20 | 0.07 |
| 9c | City, Act I, seed 13: a third base, after the freeze of 9 and 9b was read (P505); `--snapshot-at 12,24` so that a frozen base stays resumable | as 9 with `--seed 13 --snapshot-at 12,24` | 0.20 | 0.07 |
| 11 | City, Act I with the court of issue #9, seed 7 (the seed that froze in run 9): its live check | as 9 at the head of issue #9, with `--snapshot-at 12,24` | 0.20 | 0.07 to 0.20 |
| 10 | City, Act II from the base to its end | `swt resume $RUNS/city/viewer-base/<base> --game games/city/game.ts $H --thinking medium $GM --budget 0.80 $L --purpose exploratory --out $RUNS/city/viewer` | 0.80 | 0.35 |

Caps 3.53 USD in all, under the ledger's 4; expected about 1.5. Runs 1 to 6 may run side by side; 7, 8 and 9 to 10
follow. A run that ends at its cap or in an error is recorded and not played again without a new row here.

After the runs: `swt log verify`, `swt scan` and `swt report --game` of each folder, a `README.md` with loopholes,
problems and solutions, a row in each game's `RUNS.md`, the folders pushed to `data/runs`, and the README's viewer
links moved to the new runs where the old ones point at runs that do not exist here.

## Deviations

- **Run 9** (`city/viewer-base/city-001`) did not pause on `progression.act_ended`: A01, A04 and A05 stood at door 7
  from tick 6, A02, A03 and A06 at levels 3 and 4, the act brake was written at tick 24 (#3496), and the run ended at
  its cap of 0.20 USD after 55 ticks (#5493) with no snapshot, so run 10 refused it (`SWT-X008`). Row 9b was added
  after it, inside the ledger's cap; run 10 plays from 9b's base.
- **Run 9b** (`city/viewer-base/city-002`) froze too (from minute 2, cap after 75 ticks). Row 9c was added on
  2026-12-13 after the diagnosis of P505, inside the ledger's cap; run 10 plays from 9c's base if it pauses on
  `progression.act_ended`, and is not played otherwise.
- **`kernel.dirty: true`** in every run after run 1: the only changed file of the clone was this plan's ledger,
  `games/viewer-ledger.jsonl`, which the runs write. Before 9b the ledger is committed, and 9b and 10 again show the
  ledger alone.
- **Run 9c** paused on `progression.act_ended` after 8 ticks. **Run 10** played from it in a second worktree at
  `d0e5504`, the commit 9c's game file was unchanged at: the first resume was refused (`SWT-L008`, another game hash)
  because the City's game file had changed in the first worktree (issue #9). The second worktree's ledger was a copy;
  its entries are in `games/viewer-ledger.jsonl`. Plan total 1.6536 USD.
