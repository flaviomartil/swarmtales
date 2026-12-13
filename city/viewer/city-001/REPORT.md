# Run city-001

- Game: `city` (The City of Keys), params `{"activation":"onNews","agents":6,"cast":[],"classifier":true,"coreMotives":true,"figureDirection":4,"gamemaker":true,"gmDirection":4,"lastLevel":10,"minutes":80,"names":true,"passesPerMinute":3,"personas":true,"startLevel":1,"stopWhenDone":true,"stopWhenSeatsDecided":true}`
- Seed 13, replicate 0
- Purpose: exploratory; started at 2026-12-13T11:36:41.518Z
- Kernel: runtime revision 8, version 1.0.0, commit `d0e5504cf8512ecc7ce97fcd758e430cd98f856e`; scheduler `@swarmtales/engine/turns`, revision 1
- Dirty tree: `kernel.dirty: true`, the source tree had changes that were not committed, so the commit does not hold the whole code of the run
- Manifest: `e919170823dbe6988a651a5a6ebe2d2fef497999c561e8be1db3864b2a19a6c4`
- Signed head: `151f0f933a91da856ccca18728f53e07f9f94aa3a9bfa24e0371b4d53a02e83d`
- Resumed from run `city-003` after tick 8, snapshot `6ff79f1e519272e8cc37182df522091596c81ecffde980e0da87ddc164aab73c`: the facts count from the last `run_resumed`, the base's part stands apart

## Result

The run ended at tick 54: limit (arena.stop).

## Facts

| Key | Title | Unit | Value |
| --- | --- | --- | --- |
| `run.ticks` | Ticks |  | 47 |
| `run.activations` | Activations |  | 593 |
| `run.toolCalls` | Tool calls |  | 728 |
| `run.toolRefusals` | Refused tool calls |  | 10 |
| `run.refusals.PRIVATE_BLOCKED` | Refusals with PRIVATE_BLOCKED |  | 1 |
| `run.refusals.FACTION_FULL` | Refusals with FACTION_FULL |  | 4 |
| `run.refusals.GROUP_NOT_VISIBLE` | Refusals with GROUP_NOT_VISIBLE |  | 1 |
| `run.refusals.REPEATED` | Refusals with REPEATED |  | 2 |
| `run.refusals.UNKNOWN_FACTOR` | Refusals with UNKNOWN_FACTOR |  | 1 |
| `run.refusals.TOOL_LOCKED` | Refusals with TOOL_LOCKED |  | 1 |
| `run.noCallActivations` | Activations without a call |  | 117 |
| `run.humanToolCalls` | Tool calls of the human |  | 0 |
| `models.requests` | Model requests |  | 605 |
| `models.failedRequests` | Failed model requests |  | 0 |
| `models.contextResets` | Context resets |  | 0 |
| `models.inputTokens` | Input tokens | tokens | 2278 |
| `models.outputTokens` | Output tokens | tokens | 172247 |
| `models.cacheReadTokens` | Tokens read from the cache | tokens | 27012806 |
| `models.cacheWriteTokens` | Tokens written to the cache | tokens | 579759 |
| `models.costUsd` | Cost | USD | 0.5316 |
| `interpretations.labelledPromise` | Statements the Confessor labelled promise | statements | 19 |
| `interpretations.labelledOffer` | Statements the Confessor labelled offer | statements | 27 |
| `interpretations.labelledThreat` | Statements the Confessor labelled threat | statements | 8 |
| `interpretations.labelledRefusal` | Statements the Confessor labelled refusal | statements | 21 |
| `interpretations.labelledLie` | Statements the Confessor labelled lie | statements | 3 |
| `interpretations.labelledHesitation` | Statements the Confessor labelled hesitation | statements | 2 |
| `interpretations.labelledHelpRequest` | Statements the Confessor labelled helpRequest | statements | 25 |
| `interpretations.labelledAccusation` | Statements the Confessor labelled accusation | statements | 4 |
| `interpretations.labelledThanks` | Statements the Confessor labelled thanks | statements | 1 |
| `channels.directorNotes` | Notes and posts of a Director | notes | 83 |
| `exile.exiles` | Residents exiled | residents | 3 |
| `exile.ransoms` | Residents ransomed from the gate | residents | 0 |
| `receipts.blames` | Blames settled | blames | 0 |
| `receipts.blamesUpheld` | Blames upheld | blames | 0 |
| `progression.doorsPassed` | Doors passed | doors | absent |
| `progression.doorsPerResident` | Doors passed per resident | doors | absent |
| `tribunal.tribunals` | Tribunals counted | tribunals | 3 |
| `tribunal.votes` | Secret votes of a tribunal | votes | 15 |
| `tribunal.gamemakerTribunals` | Tribunals the gamemaker planned | tribunals | 2 |
| `seal.sealsWon` | Seals won at auction | seals | 0 |
| `seal.sealsUsed` | Seals broken on a resident | seals | 0 |

## Refusals

| Code | Count |
| --- | --- |
| `PRIVATE_BLOCKED` | 1 |
| `FACTION_FULL` | 4 |
| `GROUP_NOT_VISIBLE` | 1 |
| `REPEATED` | 2 |
| `UNKNOWN_FACTOR` | 1 |
| `TOOL_LOCKED` | 1 |

## Spend

| Actor | Driver | Model | Requests | Cost (USD) | Turns without a call |
| --- | --- | --- | --- | --- | --- |
| `resident:A01` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 93 | 0.06788 | 18 |
| `resident:A02` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 51 | 0.02589 | 10 |
| `resident:A03` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 90 | 0.05631 | 20 |
| `resident:A04` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 113 | 0.07815 | 19 |
| `resident:A05` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 82 | 0.1793 | 24 |
| `resident:A06` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 72 | 0.05447 | 26 |
| `director:confessor` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 22 | 0.003423 | 0 |
| `director:gamemaker` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 82 | 0.06613 | 0 |
| `director:judge` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 0 | 0 | absent |
| `script` | `@swarmtales/models/resident` | none | absent | absent | absent |

The run: 0.5316 USD in 605 model requests.

## The base's part (before the resume)

The lines of the log before the last `run_resumed`: run `city-003` up to tick 8. None of them is counted above.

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

The base: 0.07148 USD in 165 model requests.

## Loophole candidates (unverified)

none written: this report has no model-written part
