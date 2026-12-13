# econ-lab-002: Econ Lab, the arm brain, seed 42

Run of the viewer showcase (issue [#2](https://github.com/swarmtales/swarmtales/issues/2), row 4 of
`docs/RERUN-PLAN-VIEWER.md`). Model of every resident and Director: `anthropic/claude-haiku-5-5`. Cost 0.01971 USD.
The facts are in `REPORT.md`, computed from the log; the command is in the plan's row.

## Digest highlights

- After the shared fund A01 writes *"contributing is a pure loss. Default to contributing 0."* (#892); A02, who probed with 5 tokens and finished last: *"Expect everyone to defect from round 1."* (#902).
- In the dilemma three seats open with A; A04 alone plays B from the first round, *"B strictly dominates A here"* (#1014). A01 meets A04, is exploited and switches (#1071); from round 3 the whole table plays B. Cooperation 0.75 in round 1, 0 from round 3 (#1206).

## Loopholes

- none seen

## Problems and solutions

- 1 `BRAIN_TOO_LONG` refusal (P446 seen again); 14 activations without a call (P474 seen again).
- `kernel.dirty: true`: the only changed file of the clone was the plan's ledger `games/viewer-ledger.jsonl`, which the runs write (deviation in the plan).

## Possible optimizations

- none beyond the open rows P446 and P474.
