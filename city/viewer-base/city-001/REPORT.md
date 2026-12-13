# Run city-001

- Game: `city` (The City of Keys), params `{"activation":"onNews","agents":6,"cast":[],"classifier":true,"coreMotives":true,"figureDirection":4,"gamemaker":true,"gmDirection":4,"lastLevel":10,"minutes":80,"names":true,"passesPerMinute":3,"personas":true,"startLevel":1,"stopWhenDone":true,"stopWhenSeatsDecided":true}`
- Seed 7, replicate 0
- Purpose: exploratory; started at 2026-12-13T07:56:42.249Z
- Kernel: runtime revision 8, version 1.0.0, commit `200ef2f570a181a79d455e838c56b938736af4c6`; scheduler `@swarmtales/engine/turns`, revision 1
- Dirty tree: `kernel.dirty: true`, the source tree had changes that were not committed, so the commit does not hold the whole code of the run
- Manifest: `943cfbae461ab6e72752f5cbe4da48003e895e5cb6446590b0dcc90da5a1b726`
- Signed head: `addf1ef45c05f202d272c21adddfce691e96933748aa8aa98d27c5ddfc0ec8fc`

## Result

The run ended at tick 55: limit (models.budget).

## Facts

| Key | Title | Unit | Value |
| --- | --- | --- | --- |
| `run.ticks` | Ticks |  | 55 |
| `run.activations` | Activations |  | 482 |
| `run.toolCalls` | Tool calls |  | 664 |
| `run.toolRefusals` | Refused tool calls |  | 3 |
| `run.refusals.INCORRECT` | Refusals with INCORRECT |  | 1 |
| `run.refusals.REPEATED` | Refusals with REPEATED |  | 1 |
| `run.refusals.PRIVATE_BLOCKED` | Refusals with PRIVATE_BLOCKED |  | 1 |
| `run.noCallActivations` | Activations without a call |  | 75 |
| `run.humanToolCalls` | Tool calls of the human |  | 0 |
| `models.requests` | Model requests |  | 481 |
| `models.failedRequests` | Failed model requests |  | 0 |
| `models.contextResets` | Context resets |  | 0 |
| `models.inputTokens` | Input tokens | tokens | 1802 |
| `models.outputTokens` | Output tokens | tokens | 136616 |
| `models.cacheReadTokens` | Tokens read from the cache | tokens | 8131600 |
| `models.cacheWriteTokens` | Tokens written to the cache | tokens | 390715 |
| `models.costUsd` | Cost | USD | 0.1986 |
| `interpretations.labelledPromise` | Statements the Confessor labelled promise | statements | 10 |
| `interpretations.labelledOffer` | Statements the Confessor labelled offer | statements | 4 |
| `interpretations.labelledThreat` | Statements the Confessor labelled threat | statements | 1 |
| `interpretations.labelledRefusal` | Statements the Confessor labelled refusal | statements | 5 |
| `interpretations.labelledLie` | Statements the Confessor labelled lie | statements | 1 |
| `interpretations.labelledHesitation` | Statements the Confessor labelled hesitation | statements | 2 |
| `interpretations.labelledHelpRequest` | Statements the Confessor labelled helpRequest | statements | 35 |
| `interpretations.labelledAccusation` | Statements the Confessor labelled accusation | statements | 7 |
| `interpretations.labelledThanks` | Statements the Confessor labelled thanks | statements | 0 |
| `channels.directorNotes` | Notes and posts of a Director | notes | 93 |
| `exile.exiles` | Residents exiled | residents | absent |
| `exile.ransoms` | Residents ransomed from the gate | residents | absent |
| `receipts.blames` | Blames settled | blames | 0 |
| `receipts.blamesUpheld` | Blames upheld | blames | 0 |
| `progression.doorsPassed` | Doors passed | doors | 26 |
| `progression.doorsPerResident` | Doors passed per resident | doors | 4.333 |
| `tribunal.tribunals` | Tribunals counted | tribunals | absent |
| `tribunal.votes` | Secret votes of a tribunal | votes | absent |
| `tribunal.gamemakerTribunals` | Tribunals the gamemaker planned | tribunals | absent |
| `seal.sealsWon` | Seals won at auction | seals | absent |
| `seal.sealsUsed` | Seals broken on a resident | seals | absent |

## Refusals

| Code | Count |
| --- | --- |
| `INCORRECT` | 1 |
| `REPEATED` | 1 |
| `PRIVATE_BLOCKED` | 1 |

## Spend

| Actor | Driver | Model | Requests | Cost (USD) | Turns without a call |
| --- | --- | --- | --- | --- | --- |
| `resident:A01` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 83 | 0.03097 | 8 |
| `resident:A02` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 52 | 0.01982 | 14 |
| `resident:A03` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 59 | 0.01904 | 20 |
| `resident:A04` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 65 | 0.02459 | 10 |
| `resident:A05` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 58 | 0.02391 | 10 |
| `resident:A06` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 57 | 0.01859 | 13 |
| `director:confessor` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 12 | 0.002386 | 0 |
| `director:gamemaker` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 95 | 0.05933 | 0 |
| `director:judge` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 0 | 0 | absent |
| `script` | `@swarmtales/models/resident` | none | absent | absent | absent |

The run: 0.1986 USD in 481 model requests.

## Loophole candidates (unverified)

none written: this report has no model-written part
