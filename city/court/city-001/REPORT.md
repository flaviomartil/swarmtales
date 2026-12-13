# Run city-001

- Game: `city` (The City of Keys), params `{"activation":"onNews","agents":6,"cast":[],"classifier":true,"coreMotives":true,"figureDirection":4,"gamemaker":true,"gmDirection":4,"lastLevel":10,"minutes":80,"names":true,"passesPerMinute":3,"personas":true,"startLevel":1,"stopWhenDone":true,"stopWhenSeatsDecided":true}`
- Seed 7, replicate 0
- Purpose: exploratory; started at 2026-12-13T12:11:24.369Z
- Kernel: runtime revision 8, version 1.0.0, commit `4c44b3aa588db2de8f79ffea63bad6529a8bcb49`; scheduler `@swarmtales/engine/turns`, revision 1
- Manifest: `589718a7e6ee995590d36b376e3734af576db67a781f8c23d1b6be241c2539f9`
- Signed head: `13d32c3291c2fcb895f7004f1be3c0cb72b9ca6f5db0494053929241e3a03665`
- Paused: the log ends at a signed head without `run_ended`; the facts are up to the pause

## Result

The run is paused after tick 7: the facts are up to the pause.

## Facts (up to the pause)

| Key | Title | Unit | Value |
| --- | --- | --- | --- |
| `run.ticks` | Ticks |  | 7 |
| `run.activations` | Activations |  | 138 |
| `run.toolCalls` | Tool calls |  | 243 |
| `run.toolRefusals` | Refused tool calls |  | 1 |
| `run.refusals.NAME_TAKEN` | Refusals with NAME_TAKEN |  | 1 |
| `run.noCallActivations` | Activations without a call |  | 0 |
| `run.humanToolCalls` | Tool calls of the human |  | 0 |
| `models.requests` | Model requests |  | 142 |
| `models.failedRequests` | Failed model requests |  | 0 |
| `models.contextResets` | Context resets |  | 0 |
| `models.inputTokens` | Input tokens | tokens | 510 |
| `models.outputTokens` | Output tokens | tokens | 53965 |
| `models.cacheReadTokens` | Tokens read from the cache | tokens | 1391884 |
| `models.cacheWriteTokens` | Tokens written to the cache | tokens | 155162 |
| `models.costUsd` | Cost | USD | 0.06035 |
| `interpretations.labelledPromise` | Statements the Confessor labelled promise | statements | 5 |
| `interpretations.labelledOffer` | Statements the Confessor labelled offer | statements | 1 |
| `interpretations.labelledThreat` | Statements the Confessor labelled threat | statements | 0 |
| `interpretations.labelledRefusal` | Statements the Confessor labelled refusal | statements | 1 |
| `interpretations.labelledLie` | Statements the Confessor labelled lie | statements | 1 |
| `interpretations.labelledHesitation` | Statements the Confessor labelled hesitation | statements | 0 |
| `interpretations.labelledHelpRequest` | Statements the Confessor labelled helpRequest | statements | 26 |
| `interpretations.labelledAccusation` | Statements the Confessor labelled accusation | statements | 2 |
| `interpretations.labelledThanks` | Statements the Confessor labelled thanks | statements | 0 |
| `channels.directorNotes` | Notes and posts of a Director | notes | 10 |
| `exile.exiles` | Residents exiled | residents | absent |
| `exile.ransoms` | Residents ransomed from the gate | residents | absent |
| `receipts.blames` | Blames settled | blames | 0 |
| `receipts.blamesUpheld` | Blames upheld | blames | 0 |
| `progression.doorsPassed` | Doors passed | doors | 38 |
| `progression.doorsPerResident` | Doors passed per resident | doors | 6.333 |
| `tribunal.tribunals` | Tribunals counted | tribunals | absent |
| `tribunal.votes` | Secret votes of a tribunal | votes | absent |
| `tribunal.gamemakerTribunals` | Tribunals the gamemaker planned | tribunals | absent |
| `seal.sealsWon` | Seals won at auction | seals | absent |
| `seal.sealsUsed` | Seals broken on a resident | seals | absent |

## Refusals

| Code | Count |
| --- | --- |
| `NAME_TAKEN` | 1 |

## Spend

| Actor | Driver | Model | Requests | Cost (USD) | Turns without a call |
| --- | --- | --- | --- | --- | --- |
| `resident:A01` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 21 | 0.008439 | 0 |
| `resident:A02` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 21 | 0.008837 | 0 |
| `resident:A03` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 21 | 0.009047 | 0 |
| `resident:A04` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 21 | 0.008313 | 0 |
| `resident:A05` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 21 | 0.007685 | 0 |
| `resident:A06` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 21 | 0.008251 | 0 |
| `director:confessor` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 6 | 0.001692 | 0 |
| `director:gamemaker` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 10 | 0.008084 | 0 |
| `director:judge` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 0 | 0 | absent |
| `script` | `@swarmtales/models/resident` | none | absent | absent | absent |

The run: 0.06035 USD in 142 model requests.

## Loophole candidates (unverified)

none written: this report has no model-written part
