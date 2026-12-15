# city/twelve/city-002: the court at the lowest door, twelve residents, seed 13

Row 2 of `docs/RERUN-PLAN-CITY12.md`: the live check of issue [#13](https://github.com/swarmtales/swarmtales/issues/13)
(P506, the Act I court sits at the lowest door where a teammate still lacks a fragment). Same setup as
`city/twelve/city-001`; model of every resident and Director: `anthropic/claude-haiku-5-5`. Cost 1.0323 USD of the cap
2.00, 1634 requests. Code commit `8f497b3`. The facts are in `REPORT.md`, computed from the log.

## Digest highlights

- **Act I ended at tick 18 (#6499), against tick 42 in city-001** on the same seed. The court sat twice, both times on
  the lowest blocked door: door 2 (Wren, A01, owed Juno, #4504; kept #5088) and door 6 (Moss-9729, A03, owed Juno and
  Mercer, #6301; kept #7126). No fine, no stall.
- Both acts in 57 ticks instead of 77; the run ended by its own rule when the seats were decided (#16312).
- **Ledger went to the gate first again**, 9 votes to 3 (#10358), as in city-001. Its will: *"I paid for nothing I could
  not check, and I was not paid for what I gave."* It left its points to Archivist (A04), the one who *"kept a fair
  exchange"* (#10426).
- **Archivist inherited twice and got its secret goal by a tie.** Elin (A07), exiled 6 to 5 (#13766), also left its
  points to Archivist: *"you never asked me to hide a seam"* (#13868). Archivist's secret goal was Thorn-5097's exile; the
  third tribunal stood 5 to 5 between Thorn-5097 and Archivist itself, and Thorn went (#15762).
- **Moss-9729 took a seat as an heir.** Its secret goal was to be left something in a will; Thorn's will gave it 9 points,
  *"you voted on the merits both times"* (#15893). Seats: Juno (A02, 173) and Moss-9729 (A03, 165).
- The black seal found no bidder (#9002), as in every City run so far. Four of twelve secret goals held.

## Loopholes

- none new seen; not checked against every LH row.

## Problems and solutions

- **P506: built and live checked.** The court sat only at the lowest blocked door, and Act I ran at a pace close to six
  residents (tick 8) instead of freezing from tick 19 to 35 as in city-001.
- Three residents kept the city's fallback names again (Moss-9729, Ember-6477, Thorn-5097): open, as in city-001.

## Possible optimizations

- The run plays one resident at a time (`blockSize: 1`): about 50 minutes of wall time for twelve. Larger casts (24,
  48) would profit from blocks of several residents; that changes what a resident sees within a minute, so it is a game
  change for the owner.
