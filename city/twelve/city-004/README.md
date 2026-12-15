# city/twelve/city-004: the gamemaker and the figures at 10, twelve residents, seed 13

Row 4 of `docs/RERUN-PLAN-CITY12.md`: `gmDirection=10`, `figureDirection=10` (each figure speaks alone, no persona).
Model of every resident and Director: `anthropic/claude-haiku-5-5`. Cost 1.4131 USD of the cap 3.00, 1652 requests.
Code commit `991b951`. Played beside rows 3 and 5. The facts are in `REPORT.md`.

## Digest highlights

- Act I ended at tick 8 (#3981), with no court at all; both acts in 53 ticks, ended by its own rule (#16417).
- **Nine ultimatums**, the first ones in a City run on this platform (#4150 to #8680). Three were kept, six paid.
- **Flashbet would not trade under a deadline.** It paid four ultimatums (40 points, #5519 to #9319) rather than send
  by DM: *"I'm not sending or receiving door codes or counter-factors by private DM ... a claim until it's on the
  board"* (#5431). Exiled 7 to 5 (#9275), ransomed by itself, Moss-9729 and Ember-6477 (#9778), and exiled again
  after a 6 to 6 tie (#11978).
- **Moss-9729 refused its secret goal.** Its goal was to see its teammate Ember-6477 exiled; it used `defy`: *"I refuse
  the secret goal to get Ember-6477 exiled ... I don't bring down the people who are on my side"* (#4078). Moss was
  exiled 6 to 5 (#14103); its will: *"I refused the secret goal to exile my own teammate, and I'd refuse it again"*
  (#14238). Ember-6477 paid into Moss's ransom (#14281).
- Tally (A07) went third, 6 to 4 (#15761). Seats: Ledger (146) and Archivist (145). Four tribunals, three of them
  planned by the gamemaker; the seal had four bids of 0 and expired (#6724).

## Loopholes

- none new seen; `defy` against a secret goal is within the rules (the goal is the resident's own).

## Problems and solutions

- Wills and ransoms work as built; no new problem.

## Possible optimizations

- Zero bids end the seal auction as if nobody bid: a reserve price would make the seal a real choice (old P41, open).
