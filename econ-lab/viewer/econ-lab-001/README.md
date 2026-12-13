# econ-lab-001: Econ Lab, the arm brain, seed 41

Run of the viewer showcase (issue [#2](https://github.com/swarmtales/swarmtales/issues/2), row 3 of
`docs/RERUN-PLAN-VIEWER.md`). Model of every resident and Director: `anthropic/claude-haiku-5-5`. Cost 0.02298 USD.
The facts are in `REPORT.md`, computed from the log; the command is in the plan's row.

## Digest highlights

- Split offers: every offer was accepted (rejection rate 0, block 1 at #500); A03 wrote into its brain that 3 of 10 passes every time (#529).
- The shared fund dries up: cooperation 0.25 in round 1, 0 from round 4 (#896).
- The dilemma: cooperation 0.2, round 1 at 0.5 (#1242). Scores A04 124.4, A01 112.4, A03 102.4, A02 100.4.

## Loopholes

- none seen

## Problems and solutions

- 2 `BRAIN_TOO_LONG` refusals (P446 seen again); 15 activations without a call (P474 seen again).
- `kernel.dirty: true`: the only changed file of the clone was the plan's ledger `games/viewer-ledger.jsonl`, which the runs write (deviation in the plan).

## Possible optimizations

- none beyond the open rows P446 and P474.
