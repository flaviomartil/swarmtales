# liars-dice-001: liar's dice, the default game, seed 53

Run of the viewer showcase (issue [#2](https://github.com/swarmtales/swarmtales/issues/2), row 6 of
`docs/RERUN-PLAN-VIEWER.md`). Model of every resident and Director: `anthropic/claude-haiku-5-5`. Cost 0.08583 USD.
The facts are in `REPORT.md`, computed from the log; the command is in the plan's row.

## Digest highlights

- Three games, 39 rounds, 119 bids and 39 calls. Scores A03 7, A04 5, A01 4, A02 2.
- The table bluffs little (bluff share 2.5 %) and the callers lose 74 % of their calls.

## Loopholes

- none seen

## Problems and solutions

- 2 `BRAIN_TOO_LONG` refusals (P446 seen again); 12 activations without a call (P474 seen again).
- P473 did not recur: the run took 9 minutes and was played in the background.
- `kernel.dirty: true`: the only changed file of the clone was the plan's ledger `games/viewer-ledger.jsonl`, which the runs write (deviation in the plan).

## Possible optimizations

- none beyond the open rows P446 and P474.
