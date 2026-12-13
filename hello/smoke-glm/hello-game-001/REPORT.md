# Run hello-game-001

- Game: `hello-game`, params `{}`
- Seed 1, replicate 0
- Purpose: smoke; started at 2026-12-13T06:47:16.273Z
- Kernel: runtime revision 8, version 1.0.0, commit `8b6ad5bee730058a70e46e81ca47497e0b21ebb1`; scheduler `@swarmtales/engine/turns`, revision 1
- Manifest: `92e1f666b8d69c0690edf344a9663993db231216a845a3e047e2383082505cdf`
- Signed head: `a91f0c9978693a2e5b4ae7bcbb7682913a5aecf840f9f714534c1d654d7bc65a`

## Result

The run ended at tick 12: ticks.

## Facts

| Key | Title | Unit | Value |
| --- | --- | --- | --- |
| `run.ticks` | Ticks |  | 12 |
| `run.activations` | Activations |  | 17 |
| `run.toolCalls` | Tool calls |  | 17 |
| `run.toolRefusals` | Refused tool calls |  | 0 |
| `run.noCallActivations` | Activations without a call |  | 0 |
| `run.humanToolCalls` | Tool calls of the human |  | 0 |
| `models.requests` | Model requests |  | 17 |
| `models.failedRequests` | Failed model requests |  | 0 |
| `models.contextResets` | Context resets |  | 0 |
| `models.inputTokens` | Input tokens | tokens | 7269 |
| `models.outputTokens` | Output tokens | tokens | 749 |
| `models.cacheReadTokens` | Tokens read from the cache | tokens | 5888 |
| `models.cacheWriteTokens` | Tokens written to the cache | tokens | 0 |
| `models.costUsd` | Cost | USD | 0.001641 |

## Refusals

none

## Spend

| Actor | Driver | Model | Requests | Cost (USD) | Turns without a call |
| --- | --- | --- | --- | --- | --- |
| `resident:ada` | `@swarmtales/models/resident` | openrouter `z-ai/glm-5.3-flash` | 9 | 0.000639 | 0 |
| `resident:bob` | `@swarmtales/models/resident` | openrouter `z-ai/glm-5.3-flash` | 8 | 0.001002 | 0 |

The run: 0.001641 USD in 17 model requests.

## Loophole candidates (unverified)

none written: this report has no model-written part
