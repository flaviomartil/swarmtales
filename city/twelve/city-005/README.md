# city/twelve/city-005: the figures at 10, the gamemaker at 4, twelve residents, seed 13

Row 5 of `docs/RERUN-PLAN-CITY12.md`: `figureDirection=10` (each figure speaks alone), the gamemaker at its default 4.
Model of every resident and Director: `anthropic/claude-haiku-5-5`. Cost 0.7422 USD of the cap 3.00, 1471 requests.
Code commit `991b951`. Played beside rows 3 and 4. The facts are in `REPORT.md`.

## Digest highlights

- **Act I to tick 60** (#12231): door 7 held the city for 30 ticks. The court sat ten times (#4317 to #12064), nine
  holders sent in time, one was fined (A12, #8477), and still nobody passed door 7 until tick 60.
- Act II had 20 ticks left and ended at the tick limit (#14838): no tribunal, no exile; the seal found no bidder
  (#13592). Four secret goals held, all of them "protect" goals that needed nothing to happen.

## Loopholes

- none new seen.

## Problems and solutions

- **P508 (new): the court ends a holder's silence, not a needer's.** At door 7 every drawn holder sent its piece, yet
  the door stayed shut; the needers did not assemble and submit. Proposal: after a kept court, the needer gets the
  pieces listed in its status with a deadline of its own. Open (a game change, needs the owner's go).

## Possible optimizations

- Act II needs more than 20 ticks to reach its tribunals; a slow Act I eats it (`minutes` 80 is shared by both acts).
