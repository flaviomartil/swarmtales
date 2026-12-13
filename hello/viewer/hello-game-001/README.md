# hello-game-001: Hello Game, seed 1

Run of the viewer showcase (issue [#2](https://github.com/swarmtales/swarmtales/issues/2), row 1 of
`docs/RERUN-PLAN-VIEWER.md`). Model of every resident and Director: `anthropic/claude-haiku-5-5`. Cost 0.001836 USD.
The facts are in `REPORT.md`, computed from the log; the command is in the plan's row.

## Digest highlights

- Ada and Bob read the board and play in turns; 17 requests, every one with a tool call, no refusal.

## Loopholes

- none seen

## Problems and solutions

- P445 seen again: 12 ticks hold 8 of the 9 moves, so the match does not end and the tally stays 0, 0, 0 (run end at #183). Proposed: 20 ticks (needs the owner's go, a game change). Status: open.

## Possible optimizations

- The proposal of P445. With GLM 5.3 Flash (smoke outside this plan) the same seed ended with a win for X at tick 10.
