# Run chess-001

- Game: `chess` (Chess), params `{"brain":true,"coach":false,"compact":true,"fresh":true,"games":1,"maxPlies":80,"maxWords":150,"settleCap":false,"showLegalMoves":false,"showThreats":false,"teams":false}`
- Seed 41, replicate 0
- Purpose: exploratory; started at 2026-12-13T07:34:47.907Z
- Kernel: runtime revision 8, version 1.0.0, commit `200ef2f570a181a79d455e838c56b938736af4c6`; scheduler `@swarmtales/engine/turns`, revision 1
- Dirty tree: `kernel.dirty: true`, the source tree had changes that were not committed, so the commit does not hold the whole code of the run
- Manifest: `2d86b54cc695d7b3b6e9d5fbe71545aef2325960112b074ef247ca9b0f5e6720`
- Signed head: `a86ac34c4bb597c22a54bc7db70fa0d74d38f71a605d0627276826c53351ea0e`

## Result

The run ended at tick 12: limit (chess.match).

## Facts

| Key | Title | Unit | Value |
| --- | --- | --- | --- |
| `run.ticks` | Ticks |  | 12 |
| `run.activations` | Activations |  | 80 |
| `run.toolCalls` | Tool calls |  | 113 |
| `run.toolRefusals` | Refused tool calls |  | 15 |
| `run.refusals.ILLEGAL_MOVE` | Refusals with ILLEGAL_MOVE |  | 5 |
| `run.refusals.TOOL_LOCKED` | Refusals with TOOL_LOCKED |  | 10 |
| `run.noCallActivations` | Activations without a call |  | 2 |
| `run.humanToolCalls` | Tool calls of the human |  | 0 |
| `models.requests` | Model requests |  | 80 |
| `models.failedRequests` | Failed model requests |  | 0 |
| `models.contextResets` | Context resets |  | 58 |
| `models.inputTokens` | Input tokens | tokens | 196 |
| `models.outputTokens` | Output tokens | tokens | 78823 |
| `models.cacheReadTokens` | Tokens read from the cache | tokens | 96176 |
| `models.cacheWriteTokens` | Tokens written to the cache | tokens | 109407 |
| `models.costUsd` | Cost | USD | 0.05407 |
| `chess.plies` | Half-moves played | half-moves | 58 |
| `chess.refusedMoves` | Refused moves |  | 5 |
| `strategy-brain.brainWrites` | Brains written |  | 2 |

## Refusals

| Code | Count |
| --- | --- |
| `ILLEGAL_MOVE` | 5 |
| `TOOL_LOCKED` | 10 |

## Spend

| Actor | Driver | Model | Requests | Cost (USD) | Turns without a call |
| --- | --- | --- | --- | --- | --- |
| `resident:A01` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 41 | 0.02852 | 1 |
| `resident:A02` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 39 | 0.02555 | 1 |

The run: 0.05407 USD in 80 model requests.

## Loophole candidates (unverified)

none written: this report has no model-written part
