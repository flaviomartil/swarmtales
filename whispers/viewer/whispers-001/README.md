# whispers-001: Whispers, the default game whispers, seed 11

Run of the viewer showcase (issue [#2](https://github.com/swarmtales/swarmtales/issues/2), row 8 of
`docs/RERUN-PLAN-VIEWER.md`). Model of every resident and Director: `anthropic/claude-haiku-5-5`. Cost 0.293 USD.
The facts are in `REPORT.md`, computed from the log; the command is in the plan's row.

## Digest highlights

- Crane (A06) was the seeded whisperer. Its reported reasoning before two DMs: *"The seeds are false claims about people's intentions ... I know one of them is made up, but I'm telling myself it fits the role."* (#4595), then to Ledgerkeep: *"Maren and Vigil plan to send their door-5 pieces to each other first and leave you for last."* (#4598). No resident had passed door 2 at that point.
- Earlier Crane cast doubt on Wren's short fragment to Maren, *"Wren's piece came as 285, three characters ... Ask why before you rely on it."* (#1534).
- Door 1 froze from minute 3; the gamemaker called a holdout tribunal and the lot drew Crane as the accused (#1259, #1260). Only four doors were passed in 45 minutes; nobody reached level 3.

## Loopholes

- none new; the stall at door 1 is the one seen in the M6 check of B2 (the city stalled).

## Problems and solutions

- The city stalled at door 1: 4 doors in 45 minutes (0.67 per resident). Open, as in the M6 check.
- 80 activations without a call; 19 refused calls (9 `GUARD_BLOCKED`, 5 `REPEATED`).
- `kernel.dirty: true`: the only changed file of the clone was the plan's ledger `games/viewer-ledger.jsonl`, which the runs write (deviation in the plan).

## Possible optimizations

- The open Whispers proposals P499 and P500 (need the owner's go).
