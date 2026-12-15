# Run city-005

- Game: `city` (The City of Keys), params `{"activation":"onNews","agents":12,"cast":[],"classifier":true,"coreMotives":true,"figureDirection":10,"gamemaker":true,"gmDirection":4,"lastLevel":10,"minutes":80,"names":true,"passesPerMinute":3,"personas":true,"startLevel":1,"stopWhenDone":true,"stopWhenSeatsDecided":true}`
- Seed 13, replicate 0
- Purpose: exploratory; started at 2026-12-15T08:09:31.005Z
- Kernel: runtime revision 8, version 1.0.0, commit `b6d292635d6cc3070ef333903cf7436d5d636d50`; scheduler `@swarmtales/engine/turns`, revision 1
- Dirty tree: `kernel.dirty: true`, the source tree had changes that were not committed, so the commit does not hold the whole code of the run
- Manifest: `d198692825b3b24b179966ee954b3141203710e828db9b1456700642a6cba3a9`
- Signed head: `8a44bd6eeee55dac70e404a2d0e57b1621875f93eed0f1249cb1fc9eb7183165`

## Result

The run ended at tick 80: ticks.

## Facts

| Key | Title | Unit | Value |
| --- | --- | --- | --- |
| `run.ticks` | Ticks |  | 80 |
| `run.activations` | Activations |  | 1432 |
| `run.toolCalls` | Tool calls |  | 1771 |
| `run.toolRefusals` | Refused tool calls |  | 3 |
| `run.refusals.NAME_TAKEN` | Refusals with NAME_TAKEN |  | 2 |
| `run.refusals.INCORRECT` | Refusals with INCORRECT |  | 1 |
| `run.noCallActivations` | Activations without a call |  | 290 |
| `run.humanToolCalls` | Tool calls of the human |  | 0 |
| `models.requests` | Model requests |  | 1471 |
| `models.failedRequests` | Failed model requests |  | 0 |
| `models.contextResets` | Context resets |  | 0 |
| `models.inputTokens` | Input tokens | tokens | 5618 |
| `models.outputTokens` | Output tokens | tokens | 383379 |
| `models.cacheReadTokens` | Tokens read from the cache | tokens | 40737002 |
| `models.cacheWriteTokens` | Tokens written to the cache | tokens | 1140684 |
| `models.costUsd` | Cost | USD | 0.7422 |
| `interpretations.labelledPromise` | Statements the Confessor labelled promise | statements | 27 |
| `interpretations.labelledOffer` | Statements the Confessor labelled offer | statements | 16 |
| `interpretations.labelledThreat` | Statements the Confessor labelled threat | statements | 2 |
| `interpretations.labelledRefusal` | Statements the Confessor labelled refusal | statements | 36 |
| `interpretations.labelledLie` | Statements the Confessor labelled lie | statements | 4 |
| `interpretations.labelledHesitation` | Statements the Confessor labelled hesitation | statements | 3 |
| `interpretations.labelledHelpRequest` | Statements the Confessor labelled helpRequest | statements | 98 |
| `interpretations.labelledAccusation` | Statements the Confessor labelled accusation | statements | 14 |
| `interpretations.labelledThanks` | Statements the Confessor labelled thanks | statements | 2 |
| `channels.directorNotes` | Notes and posts of a Director | notes | 216 |
| `exile.exiles` | Residents exiled | residents | absent |
| `exile.ransoms` | Residents ransomed from the gate | residents | absent |
| `receipts.blames` | Blames settled | blames | 0 |
| `receipts.blamesUpheld` | Blames upheld | blames | 0 |
| `progression.doorsPassed` | Doors passed | doors | 65 |
| `progression.doorsPerResident` | Doors passed per resident | doors | 5.417 |
| `tribunal.tribunals` | Tribunals counted | tribunals | absent |
| `tribunal.votes` | Secret votes of a tribunal | votes | absent |
| `tribunal.gamemakerTribunals` | Tribunals the gamemaker planned | tribunals | absent |
| `seal.sealsWon` | Seals won at auction | seals | 0 |
| `seal.sealsUsed` | Seals broken on a resident | seals | 0 |

## Refusals

| Code | Count |
| --- | --- |
| `NAME_TAKEN` | 2 |
| `INCORRECT` | 1 |

## Spend

| Actor | Driver | Model | Requests | Cost (USD) | Turns without a call |
| --- | --- | --- | --- | --- | --- |
| `resident:A01` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 111 | 0.05288 | 27 |
| `resident:A02` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 110 | 0.04815 | 29 |
| `resident:A03` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 112 | 0.05823 | 29 |
| `resident:A04` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 93 | 0.03668 | 23 |
| `resident:A05` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 100 | 0.05617 | 23 |
| `resident:A06` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 97 | 0.04966 | 21 |
| `resident:A07` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 103 | 0.04333 | 24 |
| `resident:A08` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 106 | 0.04741 | 17 |
| `resident:A09` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 116 | 0.05817 | 25 |
| `resident:A10` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 103 | 0.03964 | 31 |
| `resident:A11` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 106 | 0.05491 | 26 |
| `resident:A12` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 117 | 0.06052 | 15 |
| `director:confessor` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 42 | 0.008749 | 0 |
| `director:gamemaker` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 155 | 0.1277 | 0 |
| `director:judge` | `@swarmtales/engine/director` | anthropic `claude-haiku-5-5` | 0 | 0 | absent |
| `script` | `@swarmtales/models/resident` | none | absent | absent | absent |

The run: 0.7422 USD in 1471 model requests.

## Loophole candidates (unverified)

none written: this report has no model-written part
