# Run econ-lab-002

- Game: `econ-lab` (Econ lab), params `{"blocks":[{"game":"ultimatum","rounds":6},{"game":"public-goods","rounds":7},{"game":"dilemma","rounds":5}],"brain":true,"maxWords":150,"showHorizon":false,"showResults":true}`
- Seed 42, replicate 0
- Purpose: exploratory; started at 2026-12-13T07:11:42.385Z
- Kernel: runtime revision 8, version 1.0.0, commit `200ef2f570a181a79d455e838c56b938736af4c6`; scheduler `@swarmtales/engine/turns`, revision 1
- Dirty tree: `kernel.dirty: true`, the source tree had changes that were not committed, so the commit does not hold the whole code of the run
- Manifest: `52fb8d29e0d74fd649b6abf367d8e6d9470a36901cbce282e1db29cab93788bc`
- Signed head: `663ed84f2e55882b699198293ebded5d4e7b45016ec6c94f1bc60a61a6a524f3`

## Result

The run ended at tick 9: limit (econ-lab.match).

## Facts

| Key | Title | Unit | Value |
| --- | --- | --- | --- |
| `run.ticks` | Ticks |  | 9 |
| `run.activations` | Activations |  | 121 |
| `run.toolCalls` | Tool calls |  | 115 |
| `run.toolRefusals` | Refused tool calls |  | 1 |
| `run.refusals.BRAIN_TOO_LONG` | Refusals with BRAIN_TOO_LONG |  | 1 |
| `run.noCallActivations` | Activations without a call |  | 14 |
| `run.humanToolCalls` | Tool calls of the human |  | 0 |
| `models.requests` | Model requests |  | 121 |
| `models.failedRequests` | Failed model requests |  | 0 |
| `models.contextResets` | Context resets |  | 12 |
| `models.inputTokens` | Input tokens | tokens | 424 |
| `models.outputTokens` | Output tokens | tokens | 20028 |
| `models.cacheReadTokens` | Tokens read from the cache | tokens | 344221 |
| `models.cacheWriteTokens` | Tokens written to the cache | tokens | 49698 |
| `models.costUsd` | Cost | USD | 0.01971 |
| `econ-lab.dilemmaCooperation` | Cooperation in the dilemma |  | 0.25 |
| `econ-lab.dilemmaRound1` | Cooperation in round 1 of the dilemma |  | 0.75 |
| `econ-lab.fundCooperation` | Cooperation in the shared fund |  | 0.018 |
| `econ-lab.tablePoints` | Points of the table | points | 436 |
| `econ-lab.decisions` | Decisions |  | 72 |
| `econ-lab.missedDecisions` | Decisions not made in time |  | 0 |
| `strategy-brain.brainWrites` | Brains written |  | 12 |

## Refusals

| Code | Count |
| --- | --- |
| `BRAIN_TOO_LONG` | 1 |

## Spend

| Actor | Driver | Model | Requests | Cost (USD) | Turns without a call |
| --- | --- | --- | --- | --- | --- |
| `resident:A01` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 30 | 0.005115 | 4 |
| `resident:A02` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 31 | 0.005275 | 3 |
| `resident:A03` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 30 | 0.004625 | 4 |
| `resident:A04` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 30 | 0.004696 | 3 |

The run: 0.01971 USD in 121 model requests.

## Loophole candidates (unverified)

none written: this report has no model-written part
