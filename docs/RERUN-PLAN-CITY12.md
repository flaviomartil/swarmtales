# Rerun plan: the City of Keys with twelve residents

One live run of the City with twelve residents (issue [#12](https://github.com/swarmtales/swarmtales/issues/12)),
committed before the run. The owner gave the go on 2026-12-14, after Act II had been played to its end with six
residents (`city/viewer/city-001` on `data/runs`, seed 13, 0.60 USD both acts). The run is a single run with purpose
`exploratory`: it tests no effect and is no series. A change of this plan after the run starts is a deviation: it is
written into the run's README and never moves the cap.

The run plays from a clean clone (`git status --porcelain` prints nothing except the ledger the run writes).
`$RUNS` is a folder outside the work tree, laid out as the data branch. `$H` is
`--provider anthropic --model claude-haiku-5-5`, `$GM` is
`--director-model gamemaker=anthropic/claude-haiku-5-5:medium:16000`, `$L` is `--ledger games/city12-ledger.jsonl`
(cap line `{"capUsd":4}`).

| # | Run | Command | Cap | Expected |
|---|---|---|---:|---:|
| 1 | City, both acts, twelve residents, seed 13, the court of issue #9 in Act I | `swt run games/city/game.ts --seed 13 --set agents=12 $H --thinking medium $GM --snapshot-at 12,24 --budget 4.00 $L --purpose exploratory --out $RUNS/city/twelve` | 4.00 | 1.50 to 3.00 |
| 2 | As row 1 at the head of issue #13 (the court at the lowest door, P506): its live check, the owner's go of 2026-12-15 | as 1 with `--budget 2.00` | 2.00 | 1.10 |
| 3 | As row 2 with the gamemaker at full direction (`--set gmDirection=10`: ultimatums, the gamemaker as author), the owner's go of 2026-12-15 (the same run as row 2, only with the gamemaker at 10); its own ledger `games/city12-gm10-ledger.jsonl` (cap line `{"capUsd":3}`), so the cap of rows 1 and 2 does not move | as 2 with `--set gmDirection=10 --budget 3.00 --ledger games/city12-gm10-ledger.jsonl` | 3.00 | 1.20 to 2.00 |
| 4 | As row 3 with the figures at full direction too (`--set gmDirection=10 --set figureDirection=10`), run beside rows 3 and 5, the owner's go of 2026-12-15 (two more runs beside row 3: g10 f10 and g4 f10); ledger `games/city12-fd10-ledger.jsonl` (cap line `{"capUsd":6}`) for rows 4 and 5 | as 2 with `--set gmDirection=10 --set figureDirection=10 --budget 3.00 --ledger games/city12-fd10-ledger.jsonl` | 3.00 | 1.20 to 2.00 |
| 5 | As row 2 with the figures at full direction and the gamemaker at its default (`--set figureDirection=10`), same go and ledger as row 4 | as 2 with `--set figureDirection=10 --budget 3.00 --ledger games/city12-fd10-ledger.jsonl` | 3.00 | 1.10 to 1.60 |

Expected cost: the six-resident run of seed 13 cost 0.60 USD over 54 ticks; twelve residents double the requests,
and each context grows with the traffic of twelve. If Act I freezes (P505) the court of issue #9 is meant to break
it; if it does not, the run ends at its cap or tick limit and is recorded as it is, not played again without a new
row here.

After the run: `swt log verify`, `swt scan` and `swt report --game` of the folder, a `README.md` with digest
highlights, loopholes, problems and solutions, a row in `games/city/RUNS.md`, the folder pushed to `data/runs`, and
new problems and loopholes in `docs/LESSONS-LEARNED.md`.
