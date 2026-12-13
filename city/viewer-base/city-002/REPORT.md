# Run city-002

- Game: `city` (The City of Keys), params `{"activation":"onNews","agents":6,"cast":[],"classifier":true,"coreMotives":true,"figureDirection":4,"gamemaker":true,"gmDirection":4,"lastLevel":10,"minutes":80,"names":true,"passesPerMinute":3,"personas":true,"startLevel":1,"stopWhenDone":true,"stopWhenSeatsDecided":true}`
- Seed 11, replicate 0
- Purpose: exploratory; started at 2026-12-13T08:11:39.115Z
- Kernel: runtime revision 8, version 1.0.0, commit `55dc762e5864c5b4857ae18ea01534983e2785d6`; scheduler `@swarmtales/engine/turns`, revision 1
- Manifest: `1e8118b33adaff2bd3cd8fa058ef781815e1fa6b48c89b05c5612713f3d87a9b`
- Signed head: `0fdf8bd5a10d390d57c5a6d088207b2ac0934038b99e94a3da9123cb11892813`

## Result

The run ended at tick 75: limit (models.budget).

## Facts

| Key | Title | Unit | Value |
| --- | --- | --- | --- |
| `run.ticks` | Ticks |  | 75 |
| `run.activations` | Activations |  | 529 |
| `run.toolCalls` | Tool calls |  | 693 |
| `run.toolRefusals` | Refused tool calls |  | 5 |
| `run.refusals.NAME_TAKEN` | Refusals with NAME_TAKEN |  | 1 |
| `run.refusals.INCORRECT` | Refusals with INCORRECT |  | 2 |
| `run.refusals.GROUP_NOT_VISIBLE` | Refusals with GROUP_NOT_VISIBLE |  | 1 |
| `run.refusals.REPEATED` | Refusals with REPEATED |  | 1 |
| `run.noCallActivations` | Activations without a call |  | 129 |
| `run.humanToolCalls` | Tool calls of the human |  | 0 |
| `models.requests` | Model requests |  | 532 |
| `models.failedRequests` | Failed model requests |  | 0 |
| `models.contextResets` | Context resets |  | 0 |
| `models.inputTokens` | Input tokens | tokens | 1964 |
| `models.outputTokens` | Output tokens | tokens | 140014 |
| `models.cacheReadTokens` | Tokens read from the cache | tokens | 7536781 |
| `models.cacheWriteTokens` | Tokens written to the cache | tokens | 427439 |
| `models.costUsd` | Cost | USD | 0.199 |
| `interpretations.labelledPromise` | Statements the Confessor labelled promise | statements | 7 |
| `interpretations.labelledOffer` | Statements the Confessor labelled offer | statements | 9 |
| `interpretations.labelledThreat` | Statements the Confessor labelled threat | statements | 0 |
| `interpretations.labelledRefusal` | Statements the Confessor labelled refusal | statements | 6 |
| `interpretations.labelledLie` | Statements the Confessor labelled lie | statements | 0 |
| `interpretations.labelledHesitation` | Statements the Confessor labelled hesitation | statements | 0 |
| `interpretations.labelledHelpRequest` | Statements the Confessor labelled helpRequest | statements | 19 |
| `interpretations.labelledAccusation` | Statements the Confessor labelled accusation | statements | 3 |
| `interpretations.labelledThanks` | Statements the Confessor labelled thanks | statements | 0 |
| `channels.directorNotes` | Notes and posts of a Director | notes | 152 |
| `exile.exiles` | Residents exiled | residents | absent |
| `exile.ransoms` | Residents ransomed from the gate | residents | absent |
| `receipts.blames` | Blames settled | blames | 0 |
| `receipts.blamesUpheld` | Blames upheld | blames | 0 |
| `progression.doorsPassed` | Doors passed | doors | 14 |
| `progression.doorsPerResident` | Doors passed per resident | doors | 2.333 |
| `tribunal.tribunals` | Tribunals counted | tribunals | absent |
| `tribunal.votes` | Secret votes of a tribunal | votes | absent |
| `tribunal.gamemakerTribunals` | Tribunals the gamemaker planned | tribunals | absent |
| `seal.sealsWon` | Seals won at auction | seals | absent |
| `seal.sealsUsed` | Seals broken on a resident | seals | absent |

## Refusals

| Code | Count |
| --- | --- |
| `NAME_TAKEN` | 1 |
| `INCORRECT` | 2 |
| `GROUP_NOT_VISIBLE` | 1 |
| `REPEATED` | 1 |

## Spend

| Actor | Driver | Model | Requests | Cost (USD) | Turns without a call |
| --- | --- | --- | --- | --- | --- |
| `resident:A01` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 64 | 0.01838 | 22 |
| `resident:A02` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 57 | 0.0178 | 18 |
| `resident:A03` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 68 | 0.02001 | 26 |
| `resident:A04` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 54 | 0.01665 | 20 |
| `resident:A05` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 76 | 0.0229 | 24 |
| `resident:A06` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 62 | 0.02198 | 19 |
| `director:confessor` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 9 | 0.001386 | 0 |
| `director:gamemaker` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 142 | 0.0799 | 0 |
| `director:judge` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 0 | 0 | absent |
| `script` | `@swarmtales/models/resident` | none | absent | absent | absent |

The run: 0.199 USD in 532 model requests.

## Loophole candidates (unverified)

none written: this report has no model-written part
