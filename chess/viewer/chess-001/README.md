# chess-001: chess, one game of the arm fresh-compact, seed 41

Run of the viewer showcase (issue [#2](https://github.com/swarmtales/swarmtales/issues/2), row 7 of
`docs/RERUN-PLAN-VIEWER.md`). Model of every resident and Director: `anthropic/claude-haiku-5-5`. Cost 0.05407 USD.
The facts are in `REPORT.md`, computed from the log; the command is in the plan's row.

## Digest highlights

- A Ruy Lopez (1. e4 e5 2. Nf3 Nc6 3. Bb5 a6) that Black (A02) wins in 29 moves: 28. ... Qxf3+ 29. Kg1 Qg2# (#1192).
- Before the mate, A02's reported reasoning checks it square by square: *"the king on g1 can't take it because the rook on e2 protects g2"* (#1189).

## Loopholes

- none seen

## Problems and solutions

- 5 illegal moves refused (`ILLEGAL_MOVE`; A01 3, A02 2), each played again in time; 10 `TOOL_LOCKED` refusals (calls after the move had been played).
- `kernel.dirty: true`: the only changed file of the clone was the plan's ledger `games/viewer-ledger.jsonl`, which the runs write (deviation in the plan).

## Possible optimizations

- none; the request rate (80 requests for 58 half-moves) is in line with `chess-requests`.
