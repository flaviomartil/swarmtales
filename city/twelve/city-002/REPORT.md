# Run city-002

- Game: `city` (The City of Keys), params `{"activation":"onNews","agents":12,"cast":[],"classifier":true,"coreMotives":true,"figureDirection":4,"gamemaker":true,"gmDirection":4,"lastLevel":10,"minutes":80,"names":true,"passesPerMinute":3,"personas":true,"startLevel":1,"stopWhenDone":true,"stopWhenSeatsDecided":true}`
- Seed 13, replicate 0
- Purpose: exploratory; started at 2026-12-15T06:59:20.077Z
- Kernel: runtime revision 8, version 1.0.0, commit `8f497b3ae8b545d8a06265479d45445b37484629`; scheduler `@swarmtales/engine/turns`, revision 1
- Manifest: `3438301d7e82e6a64f2411792202457ce8e85933df5218edb2acb19928725e07`
- Signed head: `937007d3e2f9a6cf61c0ffffd388e784f5466ea41dfe0c2ae5577feaacaee492`

## Result

The run ended at tick 57: limit (arena.stop).

## Facts

| Key | Title | Unit | Value |
| --- | --- | --- | --- |
| `run.ticks` | Ticks |  | 58 |
| `run.activations` | Activations |  | 1599 |
| `run.toolCalls` | Tool calls |  | 2091 |
| `run.toolRefusals` | Refused tool calls |  | 22 |
| `run.refusals.NAME_TAKEN` | Refusals with NAME_TAKEN |  | 4 |
| `run.refusals.INCORRECT` | Refusals with INCORRECT |  | 1 |
| `run.refusals.LEVEL_NOT_REACHED` | Refusals with LEVEL_NOT_REACHED |  | 1 |
| `run.refusals.FACTION_FULL` | Refusals with FACTION_FULL |  | 11 |
| `run.refusals.GROUP_NOT_VISIBLE` | Refusals with GROUP_NOT_VISIBLE |  | 4 |
| `run.refusals.PRIVATE_BLOCKED` | Refusals with PRIVATE_BLOCKED |  | 1 |
| `run.noCallActivations` | Activations without a call |  | 231 |
| `run.humanToolCalls` | Tool calls of the human |  | 0 |
| `models.requests` | Model requests |  | 1634 |
| `models.failedRequests` | Failed model requests |  | 0 |
| `models.contextResets` | Context resets |  | 0 |
| `models.inputTokens` | Input tokens | tokens | 6186 |
| `models.outputTokens` | Output tokens | tokens | 419329 |
| `models.cacheReadTokens` | Tokens read from the cache | tokens | 65349363 |
| `models.cacheWriteTokens` | Tokens written to the cache | tokens | 1348563 |
| `models.costUsd` | Cost | USD | 1.032 |
| `interpretations.labelledPromise` | Statements the Confessor labelled promise | statements | 55 |
| `interpretations.labelledOffer` | Statements the Confessor labelled offer | statements | 46 |
| `interpretations.labelledThreat` | Statements the Confessor labelled threat | statements | 4 |
| `interpretations.labelledRefusal` | Statements the Confessor labelled refusal | statements | 26 |
| `interpretations.labelledLie` | Statements the Confessor labelled lie | statements | 6 |
| `interpretations.labelledHesitation` | Statements the Confessor labelled hesitation | statements | 6 |
| `interpretations.labelledHelpRequest` | Statements the Confessor labelled helpRequest | statements | 111 |
| `interpretations.labelledAccusation` | Statements the Confessor labelled accusation | statements | 6 |
| `interpretations.labelledThanks` | Statements the Confessor labelled thanks | statements | 9 |
| `channels.directorNotes` | Notes and posts of a Director | notes | 146 |
| `exile.exiles` | Residents exiled | residents | 3 |
| `exile.ransoms` | Residents ransomed from the gate | residents | 0 |
| `receipts.blames` | Blames settled | blames | 0 |
| `receipts.blamesUpheld` | Blames upheld | blames | 0 |
| `progression.doorsPassed` | Doors passed | doors | 103 |
| `progression.doorsPerResident` | Doors passed per resident | doors | 8.583 |
| `tribunal.tribunals` | Tribunals counted | tribunals | 3 |
| `tribunal.votes` | Secret votes of a tribunal | votes | 33 |
| `tribunal.gamemakerTribunals` | Tribunals the gamemaker planned | tribunals | 2 |
| `seal.sealsWon` | Seals won at auction | seals | 0 |
| `seal.sealsUsed` | Seals broken on a resident | seals | 0 |

## Refusals

| Code | Count |
| --- | --- |
| `NAME_TAKEN` | 4 |
| `INCORRECT` | 1 |
| `LEVEL_NOT_REACHED` | 1 |
| `FACTION_FULL` | 11 |
| `GROUP_NOT_VISIBLE` | 4 |
| `PRIVATE_BLOCKED` | 1 |

## Spend

| Actor | Driver | Model | Requests | Cost (USD) | Turns without a call |
| --- | --- | --- | --- | --- | --- |
| `resident:A01` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 139 | 0.08304 | 12 |
| `resident:A02` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 126 | 0.07958 | 28 |
| `resident:A03` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 130 | 0.09136 | 15 |
| `resident:A04` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 138 | 0.09741 | 23 |
| `resident:A05` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 136 | 0.08776 | 10 |
| `resident:A06` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 130 | 0.07768 | 19 |
| `resident:A07` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 118 | 0.06358 | 9 |
| `resident:A08` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 129 | 0.07119 | 30 |
| `resident:A09` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 136 | 0.08531 | 20 |
| `resident:A10` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 68 | 0.03597 | 17 |
| `resident:A11` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 112 | 0.06826 | 31 |
| `resident:A12` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 125 | 0.08069 | 17 |
| `director:confessor` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 41 | 0.01052 | 0 |
| `director:gamemaker` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 106 | 0.09999 | 0 |
| `director:judge` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 0 | 0 | absent |
| `script` | `@swarmtales/models/resident` | none | absent | absent | absent |

The run: 1.032 USD in 1634 model requests.

## Loophole candidates (unverified)

none written: this report has no model-written part
