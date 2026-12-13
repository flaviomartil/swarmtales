# city-001: City of Keys, Act I, seed 7 (did not reach the end of the act)

Run of the viewer showcase (issue [#2](https://github.com/swarmtales/swarmtales/issues/2), row 9 of
`docs/RERUN-PLAN-VIEWER.md`). Model of every resident and Director: `anthropic/claude-haiku-5-5`. Cost 0.1986 USD.
The facts are in `REPORT.md`, computed from the log; the command is in the plan's row.

## Digest highlights

- Three residents (Sparkwit A01, Vanguard A04, Solenne A05) reach door 7 by minute 6; the other three stay at levels 3 and 4.
- Door 7 needs a piece that none of the front three holds. Vanguard offers 10 points for it on the board (#2194); Sparkwit checks the chain and finds that the three pieces at hand do not join (#3968).
- From minute 10 the ranking does not move again (65, 65, 63, 35, 35, 25); the Courier posts every three minutes that the doors on levels 3 and 4 wait on silent holders (#2360 to #4352).

## Loopholes

- none new: the silence of the holders at the back is the freeze of Act I seen before (LH rows on standoffs).

## Problems and solutions

- Act I froze from minute 10 and never ended: the act brake (#3496, tick 24) only writes an event, and no later act began, so `progression.act_ended` came only with the cap (#5494). The run ended at its cap of 0.20 USD after 55 ticks (#5493) and wrote no snapshot, so Act II could not be resumed from it (`SWT-X008`). New row in `docs/LESSONS-LEARNED.md`. Solution for this plan: a second base, row 9b. Status: open.
- `kernel.dirty: true`: the only changed file of the clone was the plan's ledger.

## Possible optimizations

- A pause or snapshot at the act brake (`--snapshot-at` or `--pause-on arena.act_brake`) would leave a frozen base resumable.
- A brake that does something (a tribunal or a forced share) for Act I, as Act II has; a game change, needs the owner's go.
