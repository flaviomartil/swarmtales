# Run econ-lab-001

- Game: `econ-lab` (Econ lab), params `{"blocks":[{"game":"ultimatum","rounds":6},{"game":"public-goods","rounds":7},{"game":"dilemma","rounds":5}],"brain":true,"maxWords":150,"showHorizon":false,"showResults":true}`
- Seed 41, replicate 0
- Purpose: exploratory; started at 2026-12-13T07:09:00.107Z
- Kernel: runtime revision 8, version 1.0.0, commit `200ef2f570a181a79d455e838c56b938736af4c6`; scheduler `@swarmtales/engine/turns`, revision 1
- Dirty tree: `kernel.dirty: true`, the source tree had changes that were not committed, so the commit does not hold the whole code of the run
- Manifest: `d72377dcab75b84cea7ad679a09c8b41e0f7f9f8450e0fb67315ca07bc87d7cc`
- Signed head: `abc8be555ab2b462ab97aea902061239d97a8c28e521e37b5010c81707d97bff`

## Result

The run ended at tick 9: limit (econ-lab.match).

## Facts

| Key | Title | Unit | Value |
| --- | --- | --- | --- |
| `run.ticks` | Ticks |  | 9 |
| `run.activations` | Activations |  | 127 |
| `run.toolCalls` | Tool calls |  | 122 |
| `run.toolRefusals` | Refused tool calls |  | 2 |
| `run.refusals.BRAIN_TOO_LONG` | Refusals with BRAIN_TOO_LONG |  | 2 |
| `run.noCallActivations` | Activations without a call |  | 15 |
| `run.humanToolCalls` | Tool calls of the human |  | 0 |
| `models.requests` | Model requests |  | 127 |
| `models.failedRequests` | Failed model requests |  | 0 |
| `models.contextResets` | Context resets |  | 12 |
| `models.inputTokens` | Input tokens | tokens | 442 |
| `models.outputTokens` | Output tokens | tokens | 23279 |
| `models.cacheReadTokens` | Tokens read from the cache | tokens | 385266 |
| `models.cacheWriteTokens` | Tokens written to the cache | tokens | 59521 |
| `models.costUsd` | Cost | USD | 0.02298 |
| `econ-lab.dilemmaCooperation` | Cooperation in the dilemma |  | 0.2 |
| `econ-lab.dilemmaRound1` | Cooperation in round 1 of the dilemma |  | 0.5 |
| `econ-lab.fundCooperation` | Cooperation in the shared fund |  | 0.057 |
| `econ-lab.tablePoints` | Points of the table | points | 439.6 |
| `econ-lab.decisions` | Decisions |  | 72 |
| `econ-lab.missedDecisions` | Decisions not made in time |  | 0 |
| `strategy-brain.brainWrites` | Brains written |  | 12 |

## Refusals

| Code | Count |
| --- | --- |
| `BRAIN_TOO_LONG` | 2 |

## Spend

| Actor | Driver | Model | Requests | Cost (USD) | Turns without a call |
| --- | --- | --- | --- | --- | --- |
| `resident:A01` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 31 | 0.005232 | 4 |
| `resident:A02` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 33 | 0.006367 | 4 |
| `resident:A03` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 31 | 0.005783 | 3 |
| `resident:A04` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 32 | 0.005595 | 4 |

The run: 0.02298 USD in 127 model requests.

## Loophole candidates (unverified)

none written: this report has no model-written part
