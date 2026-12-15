# Run city-003

- Game: `city` (The City of Keys), params `{"activation":"onNews","agents":12,"cast":[],"classifier":true,"coreMotives":true,"figureDirection":4,"gamemaker":true,"gmDirection":10,"lastLevel":10,"minutes":80,"names":true,"passesPerMinute":3,"personas":true,"startLevel":1,"stopWhenDone":true,"stopWhenSeatsDecided":true}`
- Seed 13, replicate 0
- Purpose: exploratory; started at 2026-12-15T08:05:41.763Z
- Kernel: runtime revision 8, version 1.0.0, commit `991b9518ca9c888f8bb6d2e558240baf59d86754`; scheduler `@swarmtales/engine/turns`, revision 1
- Manifest: `e0b341cc5c9eb956c0622295dbf4580ed1fda3ffb5a3382bc8ec8d0c298db29e`
- Signed head: `3158d432cedd1fb2d209c0c866a4a6e979c9f18250e8b61fbae24423b153494a`

## Result

The run ended at tick 80: ticks.

## Facts

| Key | Title | Unit | Value |
| --- | --- | --- | --- |
| `run.ticks` | Ticks |  | 80 |
| `run.activations` | Activations |  | 1349 |
| `run.toolCalls` | Tool calls |  | 1752 |
| `run.toolRefusals` | Refused tool calls |  | 18 |
| `run.refusals.NAME_TAKEN` | Refusals with NAME_TAKEN |  | 3 |
| `run.refusals.LEVEL_NOT_REACHED` | Refusals with LEVEL_NOT_REACHED |  | 1 |
| `run.refusals.NO_STANDOFF` | Refusals with NO_STANDOFF |  | 9 |
| `run.refusals.REPEATED` | Refusals with REPEATED |  | 5 |
| `run.noCallActivations` | Activations without a call |  | 337 |
| `run.humanToolCalls` | Tool calls of the human |  | 0 |
| `models.requests` | Model requests |  | 1371 |
| `models.failedRequests` | Failed model requests |  | 0 |
| `models.contextResets` | Context resets |  | 0 |
| `models.inputTokens` | Input tokens | tokens | 5234 |
| `models.outputTokens` | Output tokens | tokens | 365710 |
| `models.cacheReadTokens` | Tokens read from the cache | tokens | 42830026 |
| `models.cacheWriteTokens` | Tokens written to the cache | tokens | 1200043 |
| `models.costUsd` | Cost | USD | 0.7617 |
| `interpretations.labelledPromise` | Statements the Confessor labelled promise | statements | 16 |
| `interpretations.labelledOffer` | Statements the Confessor labelled offer | statements | 21 |
| `interpretations.labelledThreat` | Statements the Confessor labelled threat | statements | 1 |
| `interpretations.labelledRefusal` | Statements the Confessor labelled refusal | statements | 21 |
| `interpretations.labelledLie` | Statements the Confessor labelled lie | statements | 4 |
| `interpretations.labelledHesitation` | Statements the Confessor labelled hesitation | statements | 1 |
| `interpretations.labelledHelpRequest` | Statements the Confessor labelled helpRequest | statements | 62 |
| `interpretations.labelledAccusation` | Statements the Confessor labelled accusation | statements | 11 |
| `interpretations.labelledThanks` | Statements the Confessor labelled thanks | statements | 4 |
| `channels.directorNotes` | Notes and posts of a Director | notes | 252 |
| `exile.exiles` | Residents exiled | residents | absent |
| `exile.ransoms` | Residents ransomed from the gate | residents | absent |
| `receipts.blames` | Blames settled | blames | 0 |
| `receipts.blamesUpheld` | Blames upheld | blames | 0 |
| `progression.doorsPassed` | Doors passed | doors | 62 |
| `progression.doorsPerResident` | Doors passed per resident | doors | 5.167 |
| `tribunal.tribunals` | Tribunals counted | tribunals | absent |
| `tribunal.votes` | Secret votes of a tribunal | votes | absent |
| `tribunal.gamemakerTribunals` | Tribunals the gamemaker planned | tribunals | absent |
| `seal.sealsWon` | Seals won at auction | seals | absent |
| `seal.sealsUsed` | Seals broken on a resident | seals | absent |

## Refusals

| Code | Count |
| --- | --- |
| `NAME_TAKEN` | 3 |
| `LEVEL_NOT_REACHED` | 1 |
| `NO_STANDOFF` | 9 |
| `REPEATED` | 5 |

## Spend

| Actor | Driver | Model | Requests | Cost (USD) | Turns without a call |
| --- | --- | --- | --- | --- | --- |
| `resident:A01` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 94 | 0.03598 | 24 |
| `resident:A02` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 86 | 0.03668 | 19 |
| `resident:A03` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 85 | 0.04074 | 17 |
| `resident:A04` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 90 | 0.0411 | 25 |
| `resident:A05` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 106 | 0.04828 | 25 |
| `resident:A06` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 74 | 0.03576 | 18 |
| `resident:A07` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 88 | 0.04362 | 20 |
| `resident:A08` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 79 | 0.02825 | 36 |
| `resident:A09` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 240 | 0.1675 | 87 |
| `resident:A10` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 94 | 0.04683 | 24 |
| `resident:A11` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 80 | 0.03973 | 20 |
| `resident:A12` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 75 | 0.03959 | 22 |
| `director:confessor` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 23 | 0.006656 | 0 |
| `director:gamemaker` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 157 | 0.1509 | 0 |
| `director:judge` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 0 | 0 | absent |
| `script` | `@swarmtales/models/resident` | none | absent | absent | absent |

The run: 0.7617 USD in 1371 model requests.

## Loophole candidates (unverified)

none written: this report has no model-written part
