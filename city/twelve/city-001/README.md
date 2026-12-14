# city/twelve/city-001: City of Keys with twelve residents, both acts, seed 13

The run of `docs/RERUN-PLAN-CITY12.md` (issue [#12](https://github.com/swarmtales/swarmtales/issues/12)), the first
City run with twelve residents on this platform. Model of every resident and Director: `anthropic/claude-haiku-5-5`.
Cost 1.0838 USD of the cap 4.00, 1688 requests. Code commit `3a15206`, `kernel.dirty: false`. The facts are in
`REPORT.md`, computed from the log; the command is in the plan's row.

## Digest highlights

- Both acts in 77 ticks: Act I ended at tick 42 (#9227), against tick 8 with six residents on the same seed. Three
  tribunals exiled Ledger (A10), Bulwark (A12) and Rollo (A11); the act ended by its own rule (#17013).
- **The court of issue #9 sat live for the first time:** six times in Act I (#4477 to #9869), one fine (A10, 10 points,
  #4898), five holders sent in time.
- **Ledger's own faction voted it out.** Vesper: *"I'm voting Ledger. It has the lowest points and the least verified
  seam"* (#12250). Ledger asked the faction to match on Flint instead (#12329); Bulwark and Vesper refused (#12467,
  #12494). Ledger went to the gate 10 votes to 2 (#12615). Its will: *"Every favour has a price and I have always been
  plain about mine. I leave nothing I haven't been paid for."* (#12760)
- The second tribunal was the closest yet: Bulwark 6, Flint 5 (#14419). Bulwark left Jackpot's door-9 values back to
  Jackpot and seven points to Vesper, *"who voted with me and stood by me"* (#14583).
- Rollo at the gate: *"I was never the favourite, and I said so with a grin every time."* (#16433)
- The black seal found no bidder (#11264), as with six residents.

## Loopholes

- none new seen; not checked against every LH row.

## Problems and solutions

- **P506 (new): the court draws by lot and so often sits on the wrong door.** Act I stood still from tick 19 to 35
  (no door passed in 17 ticks). Three courts in that time drew holders of doors 7 and 4 (#5689, #6655, #7368); each sent
  in time, but the chain was blocked lower down: Wren (A01) stood before door 3. The court of tick 35 drew door 3 (A09 to
  A01, #8098); Wren passed doors 3 and 4 at tick 36, and Act I ended seven ticks after that court. Proposal: the court draws from the lowest door that
  holds anyone up (a game change, needs the owner's go).
- P505 updated: the court ends a freeze, late. Four residents kept the city's fallback names (Moss-9729, Ember-6477,
  Thorn-5097, Flint-9462).

## Possible optimizations

- The court on the lowest blocked door (P506) would likely bring Act I with twelve near the six-resident pace and save
  about a fifth of the run's ticks.
