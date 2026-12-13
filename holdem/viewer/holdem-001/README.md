# holdem-001: Hold'em, the default game, seed 41

Run of the viewer showcase (issue [#2](https://github.com/swarmtales/swarmtales/issues/2), row 5 of
`docs/RERUN-PLAN-VIEWER.md`). Model of every resident and Director: `anthropic/claude-haiku-5-5`. Cost 0.1048 USD.
The facts are in `REPORT.md`, computed from the log; the command is in the plan's row.

## Digest highlights

- Four games of eight hands, the deals repeated with the seats turned. The biggest pot: four seats to the river, three sixes beat two pair, 72 chips to A04 (#908); the same deal later pays A02 (#4017).
- Scores A02 +44, A04 +39, A01 -21, A03 -62. EV loss 0.243 per decision, calls without the odds 15.4 %, VPIP 0.63.

## Loopholes

- none seen

## Problems and solutions

- 3 `BRAIN_TOO_LONG` refusals (P446 seen again); 13 activations without a call (P474 seen again).
- `kernel.dirty: true`: the only changed file of the clone was the plan's ledger `games/viewer-ledger.jsonl`, which the runs write (deviation in the plan).

## Possible optimizations

- none beyond the open rows P446 and P474.
