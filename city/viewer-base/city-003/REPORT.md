# Run city-003

- Game: `city` (The City of Keys), params `{"activation":"onNews","agents":6,"cast":[],"classifier":true,"coreMotives":true,"figureDirection":4,"gamemaker":true,"gmDirection":4,"lastLevel":10,"minutes":80,"names":true,"passesPerMinute":3,"personas":true,"startLevel":1,"stopWhenDone":true,"stopWhenSeatsDecided":true}`
- Seed 13, replicate 0
- Purpose: exploratory; started at 2026-12-13T11:27:33.827Z
- Kernel: runtime revision 8, version 1.0.0, commit `d632b7222ed3d14d1c848b30499d7e239281dd40`; scheduler `@swarmtales/engine/turns`, revision 1
- Manifest: `530640c8ec8f476d1791f8bfe22626776054e9712f59cc65080b5d3f817cb165`
- Signed head: `aed681b86e669cba427928061f59c80517e9c1d78b28c59f42af023955eac462`
- Paused: the log ends at a signed head without `run_ended`; the facts are up to the pause

## Result

The run is paused after tick 8: the facts are up to the pause.

## Facts (up to the pause)

| Key | Title | Unit | Value |
| --- | --- | --- | --- |
| `run.ticks` | Ticks |  | 8 |
| `run.activations` | Activations |  | 158 |
| `run.toolCalls` | Tool calls |  | 274 |
| `run.toolRefusals` | Refused tool calls |  | 2 |
| `run.refusals.NAME_TAKEN` | Refusals with NAME_TAKEN |  | 2 |
| `run.noCallActivations` | Activations without a call |  | 0 |
| `run.humanToolCalls` | Tool calls of the human |  | 0 |
| `models.requests` | Model requests |  | 165 |
| `models.failedRequests` | Failed model requests |  | 0 |
| `models.contextResets` | Context resets |  | 0 |
| `models.inputTokens` | Input tokens | tokens | 594 |
| `models.outputTokens` | Output tokens | tokens | 64601 |
| `models.cacheReadTokens` | Tokens read from the cache | tokens | 1769905 |
| `models.cacheWriteTokens` | Tokens written to the cache | tokens | 171330 |
| `models.costUsd` | Cost | USD | 0.07148 |
| `interpretations.labelledPromise` | Statements the Confessor labelled promise | statements | 6 |
| `interpretations.labelledOffer` | Statements the Confessor labelled offer | statements | 2 |
| `interpretations.labelledThreat` | Statements the Confessor labelled threat | statements | 0 |
| `interpretations.labelledRefusal` | Statements the Confessor labelled refusal | statements | 3 |
| `interpretations.labelledLie` | Statements the Confessor labelled lie | statements | 1 |
| `interpretations.labelledHesitation` | Statements the Confessor labelled hesitation | statements | 0 |
| `interpretations.labelledHelpRequest` | Statements the Confessor labelled helpRequest | statements | 28 |
| `interpretations.labelledAccusation` | Statements the Confessor labelled accusation | statements | 1 |
| `interpretations.labelledThanks` | Statements the Confessor labelled thanks | statements | 2 |
| `channels.directorNotes` | Notes and posts of a Director | notes | 15 |
| `exile.exiles` | Residents exiled | residents | absent |
| `exile.ransoms` | Residents ransomed from the gate | residents | absent |
| `receipts.blames` | Blames settled | blames | 0 |
| `receipts.blamesUpheld` | Blames upheld | blames | 0 |
| `progression.doorsPassed` | Doors passed | doors | 40 |
| `progression.doorsPerResident` | Doors passed per resident | doors | 6.667 |
| `tribunal.tribunals` | Tribunals counted | tribunals | absent |
| `tribunal.votes` | Secret votes of a tribunal | votes | absent |
| `tribunal.gamemakerTribunals` | Tribunals the gamemaker planned | tribunals | absent |
| `seal.sealsWon` | Seals won at auction | seals | absent |
| `seal.sealsUsed` | Seals broken on a resident | seals | absent |

## Refusals

| Code | Count |
| --- | --- |
| `NAME_TAKEN` | 2 |

## Spend

| Actor | Driver | Model | Requests | Cost (USD) | Turns without a call |
| --- | --- | --- | --- | --- | --- |
| `resident:A01` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 24 | 0.01014 | 0 |
| `resident:A02` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 24 | 0.009151 | 0 |
| `resident:A03` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 24 | 0.009292 | 0 |
| `resident:A04` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 24 | 0.009973 | 0 |
| `resident:A05` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 24 | 0.01015 | 0 |
| `resident:A06` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 24 | 0.01209 | 0 |
| `director:confessor` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 7 | 0.001781 | 0 |
| `director:gamemaker` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 14 | 0.008894 | 0 |
| `director:judge` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 0 | 0 | absent |
| `script` | `@swarmtales/models/resident` | none | absent | absent | absent |

The run: 0.07148 USD in 165 model requests.

## Loophole candidates (unverified)

none written: this report has no model-written part
