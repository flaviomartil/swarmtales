# Run hello-game-002

- Game: `hello-game`, params `{}`
- Seed 1, replicate 0
- Purpose: smoke; started at 2026-12-13T06:47:33.487Z
- Kernel: runtime revision 8, version 1.0.0, commit `8b6ad5bee730058a70e46e81ca47497e0b21ebb1`; scheduler `@swarmtales/engine/turns`, revision 1
- Manifest: `42dba5f1e7e31bc987d0825f2349b6fc5a5345105dc025271c49e8e210da55f4`
- Signed head: `2e61dba414b4827ca9a9da586b7d519ae20b09a3932f3af7e961c286462d8980`

## Result

The run ended at tick 10: limit (grid.match).

## Facts

| Key | Title | Unit | Value |
| --- | --- | --- | --- |
| `run.ticks` | Ticks |  | 10 |
| `run.activations` | Activations |  | 14 |
| `run.toolCalls` | Tool calls |  | 14 |
| `run.toolRefusals` | Refused tool calls |  | 0 |
| `run.noCallActivations` | Activations without a call |  | 0 |
| `run.humanToolCalls` | Tool calls of the human |  | 0 |
| `models.requests` | Model requests |  | 14 |
| `models.failedRequests` | Failed model requests |  | 0 |
| `models.contextResets` | Context resets |  | 0 |
| `models.inputTokens` | Input tokens | tokens | 5953 |
| `models.outputTokens` | Output tokens | tokens | 1952 |
| `models.cacheReadTokens` | Tokens read from the cache | tokens | 6400 |
| `models.cacheWriteTokens` | Tokens written to the cache | tokens | 0 |
| `models.costUsd` | Cost | USD | 0.002061 |

## Refusals

none

## Spend

| Actor | Driver | Model | Requests | Cost (USD) | Turns without a call |
| --- | --- | --- | --- | --- | --- |
| `resident:ada` | `@swarmtales/models/resident` | openrouter `z-ai/glm-5.3-flash` | 8 | 0.001282 | 0 |
| `resident:bob` | `@swarmtales/models/resident` | openrouter `z-ai/glm-5.3-flash` | 6 | 0.0007789 | 0 |

The run: 0.002061 USD in 14 model requests.

## Loophole candidates (unverified)

none written: this report has no model-written part
