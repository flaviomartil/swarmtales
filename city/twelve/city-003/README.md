# city/twelve/city-003: the gamemaker at 10, twelve residents, seed 13

Row 3 of `docs/RERUN-PLAN-CITY12.md`: as `city-002`, with `gmDirection=10` (the gamemaker as author, ultimatums, and the
residents' `defy`). Model of every resident and Director: `anthropic/claude-haiku-5-5`. Cost 0.7617 USD of the cap
3.00, 1371 requests. Code commit `991b951`. Played beside rows 4 and 5. The facts are in `REPORT.md`.

## Digest highlights

- **Act I never ended.** The run hit its tick limit at 80 (#14211) with residents on levels 4 to 7; Act II was not
  played, so no ultimatum, tribunal or seal came up.
- **A revolt against the court.** The court called Tallyman (A05) four times for its door-4 fragment, owed to Wren
  (A08). Tallyman used `defy`: *"Tallyman will not send a fragment under a threat"* (#5102), and said so on the board
  (#5356). It paid four fines of 10 points (#5450 to #7974) and sent the piece only at tick 32, *"so the court stops
  drawing from me"* (DM #8092).
- **Wren did not know it was stuck.** Its fragment had gone into a partner's accepted level-4 password, and it took
  that for its own pass: *"i don't need it for any door, so keep it"* (DM #8139); at tick 70 still *"My only fragment,
  FUU, is already inside the accepted level 4 password"* (#12958). Wren stayed on level 4 to the end.
- Seven courts, five fines; the last two at door 5 (#9434, #10175), where the next chain stood.

## Loopholes

- **LH22 (new): `defy` against the court.** At gamemaker direction 10 residents get `defy` to refuse the gamemaker's
  orders; Tallyman used it against the Act I court and took the fines instead. Open.

## Problems and solutions

- **P507 (new): a contributor takes a partner's solve for its own pass.** Wren believed the door was done because its
  fragment was inside the accepted password. Proposal: the status names the door the resident itself has not passed
  and says that a partner's solve does not pass it. Open (a text change of the game, needs the owner's go).

## Possible optimizations

- The court fines a holder who does not send, but cannot help a needer who does not try: P507 is the real stall here.
