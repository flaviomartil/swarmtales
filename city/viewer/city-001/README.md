# city/viewer/city-001: City of Keys, Act II from the base city-003, played to its end

Run of the viewer showcase (issue [#2](https://github.com/swarmtales/swarmtales/issues/2), row 10 of
`docs/RERUN-PLAN-VIEWER.md`). Model of every resident and Director: `anthropic/claude-haiku-5-5`. Cost 0.5316 USD.
The facts are in `REPORT.md`, computed from the log; the command is in the plan's row.

## Digest highlights

- Three tribunals exile Brassbell (A02), Ember-6477 (A06) and Ledger (A01); the act ends by its own rule after 54 ticks (#8228). Moss-9729 (A05) passes the wall and leads with 178 points.
- The first tribunal ends in a tie, 3 votes against 3 (#5572), and Brassbell goes to the gate. Its last will: *"I was never quiet, and I will not be quiet now ... I bequeath nothing. What I had, I spent on the truth and the city can read it."* (#5635)
- Ember-6477 leaves its counter-factors to the residents who need them, *"Nothing here is a bargain, and I took no points for any of it."* (#7390); Ledger leaves ten points to Wren, *"who asked me for nothing and stood against me only because the city made it so"* (#8198).
- The black seal found no bidder (#3332).

## Loopholes

- none new seen; not checked against every LH row.

## Problems and solutions

- The base was resumed from a second worktree at the commit it was played under (`d0e5504`), because the City's game file had changed in the first one (issue #9 in progress): `SWT-L008` refused the first resume. `kernel.dirty: true` for the ledger copy only.
- Two residents kept the city's fallback names (Moss-9729, Ember-6477): they chose none before minute 2.

## Possible optimizations

- none beyond the open rows.
