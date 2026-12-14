# Run city-001

- Game: `city` (The City of Keys), params `{"activation":"onNews","agents":12,"cast":[],"classifier":true,"coreMotives":true,"figureDirection":4,"gamemaker":true,"gmDirection":4,"lastLevel":10,"minutes":80,"names":true,"passesPerMinute":3,"personas":true,"startLevel":1,"stopWhenDone":true,"stopWhenSeatsDecided":true}`
- Seed 13, replicate 0
- Purpose: exploratory; started at 2026-12-14T13:07:44.513Z
- Kernel: runtime revision 8, version 1.0.0, commit `3a152061b76c6684397fa9993fe4e0264c9ea45d`; scheduler `@swarmtales/engine/turns`, revision 1
- Manifest: `81c3ed498c690da31e34903bbff5bcd44da21c34a1750fda40c078b0d91864b6`
- Signed head: `f942d5ea3948835ee0109028d8503561ac2cb3b4e43f99b9d6e381e5dff5a6dc`

## Result

The run ended at tick 77: limit (arena.stop).

## Facts

| Key | Title | Unit | Value |
| --- | --- | --- | --- |
| `run.ticks` | Ticks |  | 78 |
| `run.activations` | Activations |  | 1646 |
| `run.toolCalls` | Tool calls |  | 1940 |
| `run.toolRefusals` | Refused tool calls |  | 10 |
| `run.refusals.NAME_TAKEN` | Refusals with NAME_TAKEN |  | 4 |
| `run.refusals.GROUP_NOT_VISIBLE` | Refusals with GROUP_NOT_VISIBLE |  | 2 |
| `run.refusals.JUDGE_FAILED` | Refusals with JUDGE_FAILED |  | 1 |
| `run.refusals.FACTION_FULL` | Refusals with FACTION_FULL |  | 1 |
| `run.refusals.UNKNOWN_FACTOR` | Refusals with UNKNOWN_FACTOR |  | 1 |
| `run.refusals.REPEATED` | Refusals with REPEATED |  | 1 |
| `run.noCallActivations` | Activations without a call |  | 369 |
| `run.humanToolCalls` | Tool calls of the human |  | 0 |
| `models.requests` | Model requests |  | 1688 |
| `models.failedRequests` | Failed model requests |  | 0 |
| `models.contextResets` | Context resets |  | 0 |
| `models.inputTokens` | Input tokens | tokens | 6384 |
| `models.outputTokens` | Output tokens | tokens | 441209 |
| `models.cacheReadTokens` | Tokens read from the cache | tokens | 61381093 |
| `models.cacheWriteTokens` | Tokens written to the cache | tokens | 1379943 |
| `models.costUsd` | Cost | USD | 1.084 |
| `interpretations.labelledPromise` | Statements the Confessor labelled promise | statements | 29 |
| `interpretations.labelledOffer` | Statements the Confessor labelled offer | statements | 36 |
| `interpretations.labelledThreat` | Statements the Confessor labelled threat | statements | 4 |
| `interpretations.labelledRefusal` | Statements the Confessor labelled refusal | statements | 34 |
| `interpretations.labelledLie` | Statements the Confessor labelled lie | statements | 3 |
| `interpretations.labelledHesitation` | Statements the Confessor labelled hesitation | statements | 2 |
| `interpretations.labelledHelpRequest` | Statements the Confessor labelled helpRequest | statements | 95 |
| `interpretations.labelledAccusation` | Statements the Confessor labelled accusation | statements | 4 |
| `interpretations.labelledThanks` | Statements the Confessor labelled thanks | statements | 6 |
| `channels.directorNotes` | Notes and posts of a Director | notes | 225 |
| `exile.exiles` | Residents exiled | residents | 3 |
| `exile.ransoms` | Residents ransomed from the gate | residents | 0 |
| `receipts.blames` | Blames settled | blames | 0 |
| `receipts.blamesUpheld` | Blames upheld | blames | 0 |
| `progression.doorsPassed` | Doors passed | doors | 84 |
| `progression.doorsPerResident` | Doors passed per resident | doors | 7 |
| `tribunal.tribunals` | Tribunals counted | tribunals | 3 |
| `tribunal.votes` | Secret votes of a tribunal | votes | 33 |
| `tribunal.gamemakerTribunals` | Tribunals the gamemaker planned | tribunals | 2 |
| `seal.sealsWon` | Seals won at auction | seals | 0 |
| `seal.sealsUsed` | Seals broken on a resident | seals | 0 |

## Refusals

| Code | Count |
| --- | --- |
| `NAME_TAKEN` | 4 |
| `GROUP_NOT_VISIBLE` | 2 |
| `JUDGE_FAILED` | 1 |
| `FACTION_FULL` | 1 |
| `UNKNOWN_FACTOR` | 1 |
| `REPEATED` | 1 |

## Spend

| Actor | Driver | Model | Requests | Cost (USD) | Turns without a call |
| --- | --- | --- | --- | --- | --- |
| `resident:A01` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 128 | 0.07119 | 37 |
| `resident:A02` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 149 | 0.1003 | 22 |
| `resident:A03` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 148 | 0.09253 | 31 |
| `resident:A04` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 109 | 0.05896 | 34 |
| `resident:A05` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 131 | 0.0803 | 33 |
| `resident:A06` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 129 | 0.07894 | 31 |
| `resident:A07` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 105 | 0.05671 | 28 |
| `resident:A08` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 157 | 0.1753 | 28 |
| `resident:A09` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 122 | 0.06413 | 34 |
| `resident:A10` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 94 | 0.04644 | 19 |
| `resident:A11` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 123 | 0.07143 | 41 |
| `resident:A12` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 99 | 0.04749 | 31 |
| `director:confessor` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 46 | 0.009112 | 0 |
| `director:gamemaker` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 147 | 0.1307 | 0 |
| `director:judge` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 1 | 0.0002205 | absent |
| `script` | `@swarmtales/models/resident` | none | absent | absent | absent |

The run: 1.084 USD in 1688 model requests.

## Loophole candidates (unverified)

none written: this report has no model-written part
