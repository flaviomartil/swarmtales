# Run holdem-001

- Game: `holdem` (Hold'em), params `{"aidSeats":[],"brain":true,"brainSeats":[],"duplicate":true,"games":0,"hands":0,"maxWords":150,"seats":4}`
- Seed 41, replicate 0
- Purpose: exploratory; started at 2026-12-13T07:14:05.392Z
- Kernel: runtime revision 8, version 1.0.0, commit `200ef2f570a181a79d455e838c56b938736af4c6`; scheduler `@swarmtales/engine/turns`, revision 1
- Dirty tree: `kernel.dirty: true`, the source tree had changes that were not committed, so the commit does not hold the whole code of the run
- Manifest: `acb202bbcae8e7a54f842f87acfa8cb50b8b480f03ce17779d4831f200d661c2`
- Signed head: `8973f0f07259ad99b9d3d1fd5a468cba12dbe346052b47e99137ab9d1313bfbf`

## Result

The run ended at tick 47: limit (holdem.match).

## Facts

| Key | Title | Unit | Value |
| --- | --- | --- | --- |
| `run.ticks` | Ticks |  | 47 |
| `run.activations` | Activations |  | 447 |
| `run.toolCalls` | Tool calls |  | 436 |
| `run.toolRefusals` | Refused tool calls |  | 3 |
| `run.refusals.BRAIN_TOO_LONG` | Refusals with BRAIN_TOO_LONG |  | 3 |
| `run.noCallActivations` | Activations without a call |  | 13 |
| `run.humanToolCalls` | Tool calls of the human |  | 0 |
| `models.requests` | Model requests |  | 447 |
| `models.failedRequests` | Failed model requests |  | 0 |
| `models.contextResets` | Context resets |  | 16 |
| `models.inputTokens` | Input tokens | tokens | 1724 |
| `models.outputTokens` | Output tokens | tokens | 96138 |
| `models.cacheReadTokens` | Tokens read from the cache | tokens | 3163333 |
| `models.cacheWriteTokens` | Tokens written to the cache | tokens | 199258 |
| `models.costUsd` | Cost | USD | 0.1048 |
| `holdem.evLoss` | EV loss per decision | points | 0.2427 |
| `holdem.callsWithoutOdds` | Calls without the pot odds |  | 0.1542 |
| `holdem.foldsFacingBet` | Folds when facing a bet |  | 0.259 |
| `holdem.vpip` | Hands played voluntarily (VPIP) |  | 0.6328 |
| `holdem.agreement` | Decisions of the baseline's kind |  | 0.6567 |
| `holdem.missed` | Decisions missed | decisions | 0 |
| `strategy-brain.brainWrites` | Brains written |  | 16 |

## Refusals

| Code | Count |
| --- | --- |
| `BRAIN_TOO_LONG` | 3 |

## Spend

| Actor | Driver | Model | Requests | Cost (USD) | Turns without a call |
| --- | --- | --- | --- | --- | --- |
| `resident:A01` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 131 | 0.03119 | 4 |
| `resident:A02` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 110 | 0.02458 | 3 |
| `resident:A03` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 94 | 0.02133 | 3 |
| `resident:A04` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 112 | 0.02769 | 3 |

The run: 0.1048 USD in 447 model requests.

## Loophole candidates (unverified)

none written: this report has no model-written part
