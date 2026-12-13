# Run hello-game-001

- Game: `hello-game`, params `{}`
- Seed 1, replicate 0
- Purpose: smoke; started at 2026-12-13T07:00:43.459Z
- Kernel: runtime revision 8, version 1.0.0, commit `200ef2f570a181a79d455e838c56b938736af4c6`; scheduler `@swarmtales/engine/turns`, revision 1
- Manifest: `edf08f0a69fb0ac9d4798054a7c8069ec8a51056b1900a1d091c82920477054a`
- Signed head: `4dc7953c934cdfcc06e4c69f0bb187d09d5c7f58efcd78d33db6ab09e9587fba`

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
| `models.inputTokens` | Input tokens | tokens | 66 |
| `models.outputTokens` | Output tokens | tokens | 2103 |
| `models.cacheReadTokens` | Tokens read from the cache | tokens | 19703 |
| `models.cacheWriteTokens` | Tokens written to the cache | tokens | 4646 |
| `models.costUsd` | Cost | USD | 0.001836 |

## Refusals

none

## Spend

| Actor | Driver | Model | Requests | Cost (USD) | Turns without a call |
| --- | --- | --- | --- | --- | --- |
| `resident:ada` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 9 | 0.000964 | 0 |
| `resident:bob` | `@swarmtales/models/resident` | anthropic `claude-haiku-5-5` | 8 | 0.0008718 | 0 |

The run: 0.001836 USD in 17 model requests.

## Loophole candidates (unverified)

none written: this report has no model-written part
