# tictactoe-001: tic-tac-toe, the default game, seed 7

Run of the viewer showcase (issue [#2](https://github.com/swarmtales/swarmtales/issues/2), row 2 of
`docs/RERUN-PLAN-VIEWER.md`). Model of every resident and Director: `anthropic/claude-haiku-5-5`. Cost 0.07075 USD.
The facts are in `REPORT.md`, computed from the log; the command is in the plan's row.

## Digest highlights

- Three games, three draws (`grid.match`, #3285).
- All three games repeat the same nine moves, 4 0 8 2 1 7 3 5 6 (#1118, #2203, #3283): with the brain on, both teams settle on one line and keep it.

## Loopholes

- none seen

## Problems and solutions

- 157 activations without a call: P474 seen again (empty wakes after a brain write).
- 8 refused calls: 5 `BRAIN_TOO_LONG` (P446 seen again), 2 `BRAIN_REPLAY`, 1 `NO_OPEN_PROPOSAL`.
- `kernel.dirty: true`: the only changed file of the clone was the plan's ledger `games/viewer-ledger.jsonl`, which the runs write (deviation in the plan).

## Possible optimizations

- The proposals of P474 and P446 (open rows in `docs/LESSONS-LEARNED.md`).
