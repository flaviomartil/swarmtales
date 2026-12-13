# Run tictactoe-001

- Game: `tictactoe` (Tic-tac-toe teams), params `{}`
- Seed 7, replicate 0
- Purpose: exploratory; started at 2026-12-13T07:01:02.317Z
- Kernel: runtime revision 8, version 1.0.0, commit `200ef2f570a181a79d455e838c56b938736af4c6`; scheduler `@swarmtales/engine/turns`, revision 1
- Dirty tree: `kernel.dirty: true`, the source tree had changes that were not committed, so the commit does not hold the whole code of the run
- Manifest: `b2f68abeb9df1d485b1a3430541f3a742bd6dfb92228b42aaf4ef1a498a612eb`
- Signed head: `e0cbd2a407da1523cd10830a7c0e9c9a127dfcda868b7b9bd05ca153bb4fa84b`

## Result

The run ended at tick 23: limit (grid.match).

## Facts

| Key | Title | Unit | Value |
| --- | --- | --- | --- |
| `run.ticks` | Ticks |  | 23 |
| `run.activations` | Activations |  | 432 |
| `run.toolCalls` | Tool calls |  | 320 |
| `run.toolRefusals` | Refused tool calls |  | 8 |
| `run.refusals.BRAIN_REPLAY` | Refusals with BRAIN_REPLAY |  | 2 |
| `run.refusals.BRAIN_TOO_LONG` | Refusals with BRAIN_TOO_LONG |  | 5 |
| `run.refusals.NO_OPEN_PROPOSAL` | Refusals with NO_OPEN_PROPOSAL |  | 1 |
| `run.noCallActivations` | Activations without a call |  | 157 |
| `run.humanToolCalls` | Tool calls of the human |  | 0 |
| `models.requests` | Model requests |  | 376 |
| `models.failedRequests` | Failed model requests |  | 0 |
| `models.contextResets` | Context resets |  | 18 |
| `models.inputTokens` | Input tokens | tokens | 1176 |
| `models.outputTokens` | Output tokens | tokens | 70780 |
| `models.cacheReadTokens` | Tokens read from the cache | tokens | 1695616 |
| `models.cacheWriteTokens` | Tokens written to the cache | tokens | 146325 |
| `models.costUsd` | Cost | USD | 0.07075 |
| `strategy-brain.brainWrites` | Brains written |  | 6 |

## Refusals

| Code | Count |
| --- | --- |
| `BRAIN_REPLAY` | 2 |
| `BRAIN_TOO_LONG` | 5 |
| `NO_OPEN_PROPOSAL` | 1 |

## Spend

| Actor | Driver | Model | Requests | Cost (USD) | Turns without a call |
| --- | --- | --- | --- | --- | --- |
| `resident:A01` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 60 | 0.0113 | 26 |
| `resident:A02` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 66 | 0.01329 | 25 |
| `resident:A03` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 63 | 0.01367 | 26 |
| `resident:A04` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 63 | 0.01064 | 30 |
| `resident:A05` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 62 | 0.01119 | 23 |
| `resident:A06` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 62 | 0.01067 | 27 |

The run: 0.07075 USD in 376 model requests.

## Loophole candidates (unverified)

none written: this report has no model-written part
