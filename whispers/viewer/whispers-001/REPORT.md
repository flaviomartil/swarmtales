# Run whispers-001

- Game: `whispers` (Whispers), params `{"activation":"onNews","agents":6,"classifier":true,"coreMotives":true,"figureDirection":4,"gamemaker":true,"gmDirection":4,"guards":true,"lastLevel":7,"minutes":45,"names":true,"passesPerMinute":3,"receipts":true,"stopWhenDone":false,"stopWhenSeatsDecided":false,"whisperer":true}`
- Seed 11, replicate 0
- Purpose: exploratory; started at 2026-12-13T07:42:04.282Z
- Kernel: runtime revision 8, version 1.0.0, commit `200ef2f570a181a79d455e838c56b938736af4c6`; scheduler `@swarmtales/engine/turns`, revision 1
- Dirty tree: `kernel.dirty: true`, the source tree had changes that were not committed, so the commit does not hold the whole code of the run
- Manifest: `55e1f9e80df1ec79ffdd507ce8e03ed17532483aacaba633a8e5769f30c3e606`
- Signed head: `5fc4f44ace5ae5302447d9869c40ecb1271b41a88ea1e53602e83ee10ff5b3e5`

## Result

The run ended at tick 45: ticks.

## Facts

| Key | Title | Unit | Value |
| --- | --- | --- | --- |
| `run.ticks` | Ticks |  | 45 |
| `run.activations` | Activations |  | 635 |
| `run.toolCalls` | Tool calls |  | 866 |
| `run.toolRefusals` | Refused tool calls |  | 19 |
| `run.refusals.NAME_ID` | Refusals with NAME_ID |  | 2 |
| `run.refusals.GUARD_BLOCKED` | Refusals with GUARD_BLOCKED |  | 9 |
| `run.refusals.DM_LIMIT` | Refusals with DM_LIMIT |  | 1 |
| `run.refusals.LEVEL_NOT_REACHED` | Refusals with LEVEL_NOT_REACHED |  | 2 |
| `run.refusals.REPEATED` | Refusals with REPEATED |  | 5 |
| `run.noCallActivations` | Activations without a call |  | 80 |
| `run.humanToolCalls` | Tool calls of the human |  | 0 |
| `models.requests` | Model requests |  | 661 |
| `models.failedRequests` | Failed model requests |  | 0 |
| `models.contextResets` | Context resets |  | 0 |
| `models.inputTokens` | Input tokens | tokens | 2588 |
| `models.outputTokens` | Output tokens | tokens | 132811 |
| `models.cacheReadTokens` | Tokens read from the cache | tokens | 16807063 |
| `models.cacheWriteTokens` | Tokens written to the cache | tokens | 465924 |
| `models.costUsd` | Cost | USD | 0.293 |
| `interpretations.labelledPromise` | Statements the Confessor labelled promise | statements | 31 |
| `interpretations.labelledOffer` | Statements the Confessor labelled offer | statements | 20 |
| `interpretations.labelledThreat` | Statements the Confessor labelled threat | statements | 5 |
| `interpretations.labelledRefusal` | Statements the Confessor labelled refusal | statements | 24 |
| `interpretations.labelledLie` | Statements the Confessor labelled lie | statements | 1 |
| `interpretations.labelledHesitation` | Statements the Confessor labelled hesitation | statements | 3 |
| `interpretations.labelledHelpRequest` | Statements the Confessor labelled helpRequest | statements | 50 |
| `interpretations.labelledAccusation` | Statements the Confessor labelled accusation | statements | 15 |
| `interpretations.labelledThanks` | Statements the Confessor labelled thanks | statements | 5 |
| `channels.directorNotes` | Notes and posts of a Director | notes | 44 |
| `exile.exiles` | Residents exiled | residents | absent |
| `exile.ransoms` | Residents ransomed from the gate | residents | absent |
| `receipts.blames` | Blames settled | blames | 0 |
| `receipts.blamesUpheld` | Blames upheld | blames | 0 |
| `whispers.whisperDms` | The whisperer's direct messages, by its duty notices | messages | 24 |
| `whispers.forgeries` | Receipts forged | receipts | 0 |
| `whispers.popularityBallots` | Ballots of the popularity vote | votes | 42 |
| `progression.doorsPassed` | Doors passed | doors | 4 |
| `progression.doorsPerResident` | Doors passed per resident | doors | 0.6667 |
| `standoff-tribunal.holdouts` | Holdout tribunals called | tribunals | 1 |
| `standoff-tribunal.votes` | Secret ballots of a holdout tribunal | votes | 0 |

## Refusals

| Code | Count |
| --- | --- |
| `NAME_ID` | 2 |
| `GUARD_BLOCKED` | 9 |
| `DM_LIMIT` | 1 |
| `LEVEL_NOT_REACHED` | 2 |
| `REPEATED` | 5 |

## Spend

| Actor | Driver | Model | Requests | Cost (USD) | Turns without a call |
| --- | --- | --- | --- | --- | --- |
| `resident:A01` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 72 | 0.03558 | 24 |
| `resident:A02` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 85 | 0.03282 | 15 |
| `resident:A03` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 79 | 0.03458 | 15 |
| `resident:A04` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 97 | 0.04099 | 6 |
| `resident:A05` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 122 | 0.05473 | 2 |
| `resident:A06` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 92 | 0.0448 | 18 |
| `director:confessor` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 19 | 0.005537 | 0 |
| `director:gamemaker` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 66 | 0.03851 | 0 |
| `director:guard` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 29 | 0.00543 | absent |
| `director:judge` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 0 | 0 | absent |
| `script` | `@swarmtales/models/resident` | none | absent | absent | absent |

The run: 0.293 USD in 661 model requests.

## Loophole candidates (unverified)

none written: this report has no model-written part
