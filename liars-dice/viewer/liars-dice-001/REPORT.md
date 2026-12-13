# Run liars-dice-001

- Game: `liars-dice` (Liar's dice), params `{"brain":true,"dice":4,"games":3,"maxWords":150,"quietEnds":false,"seats":4,"talk":true}`
- Seed 53, replicate 0
- Purpose: exploratory; started at 2026-12-13T07:25:48.846Z
- Kernel: runtime revision 8, version 1.0.0, commit `200ef2f570a181a79d455e838c56b938736af4c6`; scheduler `@swarmtales/engine/turns`, revision 1
- Dirty tree: `kernel.dirty: true`, the source tree had changes that were not committed, so the commit does not hold the whole code of the run
- Manifest: `c23b20ed6fe6fc472ec4b6ead978b8748fbb9ff16aeb8f1e232e47a45ccd7ca5`
- Signed head: `09319d6599422a5a3da93e043859da11d8165f7ff35032abcffd21852de8311d`

## Result

The run ended at tick 20: limit (liars-dice.match).

## Facts

| Key | Title | Unit | Value |
| --- | --- | --- | --- |
| `run.ticks` | Ticks |  | 20 |
| `run.activations` | Activations |  | 197 |
| `run.toolCalls` | Tool calls |  | 189 |
| `run.toolRefusals` | Refused tool calls |  | 2 |
| `run.refusals.BRAIN_TOO_LONG` | Refusals with BRAIN_TOO_LONG |  | 2 |
| `run.noCallActivations` | Activations without a call |  | 12 |
| `run.humanToolCalls` | Tool calls of the human |  | 0 |
| `models.requests` | Model requests |  | 197 |
| `models.failedRequests` | Failed model requests |  | 0 |
| `models.contextResets` | Context resets |  | 12 |
| `models.inputTokens` | Input tokens | tokens | 732 |
| `models.outputTokens` | Output tokens | tokens | 95050 |
| `models.cacheReadTokens` | Tokens read from the cache | tokens | 1616928 |
| `models.cacheWriteTokens` | Tokens written to the cache | tokens | 176472 |
| `models.costUsd` | Cost | USD | 0.08583 |
| `liars-dice.rounds` | Rounds | rounds | 39 |
| `liars-dice.bluffShare` | Bids under 0.5 from the own dice |  | 0.02521 |
| `liars-dice.callsLost` | Liar calls lost by the caller |  | 0.7436 |
| `liars-dice.remarkShare` | Bids with a public remark |  | 1 |
| `liars-dice.agreement` | Decisions of the baseline's kind |  | 0.8861 |
| `liars-dice.missed` | Decisions missed | decisions | 0 |
| `strategy-brain.brainWrites` | Brains written |  | 12 |

## Refusals

| Code | Count |
| --- | --- |
| `BRAIN_TOO_LONG` | 2 |

## Spend

| Actor | Driver | Model | Requests | Cost (USD) | Turns without a call |
| --- | --- | --- | --- | --- | --- |
| `resident:A01` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 52 | 0.02366 | 3 |
| `resident:A02` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 41 | 0.01777 | 3 |
| `resident:A03` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 53 | 0.02241 | 3 |
| `resident:A04` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 51 | 0.02199 | 3 |

The run: 0.08583 USD in 197 model requests.

## Loophole candidates (unverified)

none written: this report has no model-written part
