# city-003: City of Keys, Act I, seed 13 (the base of Act II)

Run of the viewer showcase (issue [#2](https://github.com/swarmtales/swarmtales/issues/2), row 9c of
`docs/RERUN-PLAN-VIEWER.md`). Model of every resident and Director: `anthropic/claude-haiku-5-5`. Cost 0.07148 USD.
The facts are in `REPORT.md`, computed from the log; the command is in the plan's row.

## Digest highlights

- All six residents pass doors 1 to 7 in eight minutes; Ledger (A01) is first through door 7 at tick 7 (#1858), and the run pauses on `progression.act_ended` after tick 8 with a snapshot (`snapshots/t8.json`).
- Played without the court of issue #9 (not yet built), with `--snapshot-at 12,24`; the act ended before either.

## Loopholes

- none seen

## Problems and solutions

- none new. `swt log verify` says `unfinished`: the run is paused, as a base is.

## Possible optimizations

- none
