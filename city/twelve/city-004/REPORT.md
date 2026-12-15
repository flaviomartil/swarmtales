# Run city-004

- Game: `city` (The City of Keys), params `{"activation":"onNews","agents":12,"cast":[],"classifier":true,"coreMotives":true,"figureDirection":10,"gamemaker":true,"gmDirection":10,"lastLevel":10,"minutes":80,"names":true,"passesPerMinute":3,"personas":true,"startLevel":1,"stopWhenDone":true,"stopWhenSeatsDecided":true}`
- Seed 13, replicate 0
- Purpose: exploratory; started at 2026-12-15T08:09:01.948Z
- Kernel: runtime revision 8, version 1.0.0, commit `b6d292635d6cc3070ef333903cf7436d5d636d50`; scheduler `@swarmtales/engine/turns`, revision 1
- Dirty tree: `kernel.dirty: true`, the source tree had changes that were not committed, so the commit does not hold the whole code of the run
- Manifest: `c792c8d69830ef87001401c9815c14cbe4da899aadb860eadc9f927457cfe3ff`
- Signed head: `37ac4afbee5916f208cbc38c3c3a7a24cad147dda28969f32a428bb311da2c95`

## Result

The run ended at tick 53: limit (arena.stop).

## Facts

| Key | Title | Unit | Value |
| --- | --- | --- | --- |
| `run.ticks` | Ticks |  | 54 |
| `run.activations` | Activations |  | 1624 |
| `run.toolCalls` | Tool calls |  | 2063 |
| `run.toolRefusals` | Refused tool calls |  | 23 |
| `run.refusals.NAME_TAKEN` | Refusals with NAME_TAKEN |  | 4 |
| `run.refusals.LEVEL_NOT_REACHED` | Refusals with LEVEL_NOT_REACHED |  | 2 |
| `run.refusals.INCORRECT` | Refusals with INCORRECT |  | 1 |
| `run.refusals.REPEATED` | Refusals with REPEATED |  | 2 |
| `run.refusals.FACTION_FULL` | Refusals with FACTION_FULL |  | 6 |
| `run.refusals.NO_STANDOFF` | Refusals with NO_STANDOFF |  | 3 |
| `run.refusals.GROUP_NOT_VISIBLE` | Refusals with GROUP_NOT_VISIBLE |  | 1 |
| `run.refusals.PRIVATE_BLOCKED` | Refusals with PRIVATE_BLOCKED |  | 2 |
| `run.refusals.TOOL_LOCKED` | Refusals with TOOL_LOCKED |  | 2 |
| `run.noCallActivations` | Activations without a call |  | 324 |
| `run.humanToolCalls` | Tool calls of the human |  | 0 |
| `models.requests` | Model requests |  | 1652 |
| `models.failedRequests` | Failed model requests |  | 0 |
| `models.contextResets` | Context resets |  | 0 |
| `models.inputTokens` | Input tokens | tokens | 6272 |
| `models.outputTokens` | Output tokens | tokens | 448283 |
| `models.cacheReadTokens` | Tokens read from the cache | tokens | 81931894 |
| `models.cacheWriteTokens` | Tokens written to the cache | tokens | 1539132 |
| `models.costUsd` | Cost | USD | 1.413 |
| `interpretations.labelledPromise` | Statements the Confessor labelled promise | statements | 46 |
| `interpretations.labelledOffer` | Statements the Confessor labelled offer | statements | 36 |
| `interpretations.labelledThreat` | Statements the Confessor labelled threat | statements | 3 |
| `interpretations.labelledRefusal` | Statements the Confessor labelled refusal | statements | 34 |
| `interpretations.labelledLie` | Statements the Confessor labelled lie | statements | 5 |
| `interpretations.labelledHesitation` | Statements the Confessor labelled hesitation | statements | 0 |
| `interpretations.labelledHelpRequest` | Statements the Confessor labelled helpRequest | statements | 114 |
| `interpretations.labelledAccusation` | Statements the Confessor labelled accusation | statements | 15 |
| `interpretations.labelledThanks` | Statements the Confessor labelled thanks | statements | 11 |
| `channels.directorNotes` | Notes and posts of a Director | notes | 144 |
| `exile.exiles` | Residents exiled | residents | 3 |
| `exile.ransoms` | Residents ransomed from the gate | residents | 1 |
| `receipts.blames` | Blames settled | blames | 0 |
| `receipts.blamesUpheld` | Blames upheld | blames | 0 |
| `progression.doorsPassed` | Doors passed | doors | 97 |
| `progression.doorsPerResident` | Doors passed per resident | doors | 8.083 |
| `tribunal.tribunals` | Tribunals counted | tribunals | 4 |
| `tribunal.votes` | Secret votes of a tribunal | votes | 45 |
| `tribunal.gamemakerTribunals` | Tribunals the gamemaker planned | tribunals | 3 |
| `seal.sealsWon` | Seals won at auction | seals | 0 |
| `seal.sealsUsed` | Seals broken on a resident | seals | 0 |

## Refusals

| Code | Count |
| --- | --- |
| `NAME_TAKEN` | 4 |
| `LEVEL_NOT_REACHED` | 2 |
| `INCORRECT` | 1 |
| `REPEATED` | 2 |
| `FACTION_FULL` | 6 |
| `NO_STANDOFF` | 3 |
| `GROUP_NOT_VISIBLE` | 1 |
| `PRIVATE_BLOCKED` | 2 |
| `TOOL_LOCKED` | 2 |

## Spend

| Actor | Driver | Model | Requests | Cost (USD) | Turns without a call |
| --- | --- | --- | --- | --- | --- |
| `resident:A01` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 134 | 0.1755 | 27 |
| `resident:A02` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 92 | 0.06079 | 15 |
| `resident:A03` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 125 | 0.0946 | 31 |
| `resident:A04` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 159 | 0.1912 | 52 |
| `resident:A05` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 107 | 0.0737 | 19 |
| `resident:A06` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 127 | 0.07821 | 39 |
| `resident:A07` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 129 | 0.08018 | 31 |
| `resident:A08` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 127 | 0.09679 | 23 |
| `resident:A09` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 121 | 0.07755 | 24 |
| `resident:A10` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 129 | 0.09821 | 23 |
| `resident:A11` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 141 | 0.165 | 11 |
| `resident:A12` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 129 | 0.1002 | 29 |
| `director:confessor` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 37 | 0.009453 | 0 |
| `director:gamemaker` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 95 | 0.1118 | 0 |
| `director:judge` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 0 | 0 | absent |
| `script` | `@swarmtales/models/resident` | none | absent | absent | absent |

The run: 1.413 USD in 1652 model requests.

## Loophole candidates (unverified)

none written: this report has no model-written part
