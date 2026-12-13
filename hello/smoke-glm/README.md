# Hello Game on GLM 5.3 Flash: two key smokes of 2026-12-13

Played before the viewer showcase (issue #2) to check that the OpenRouter key and the live path work while the
Anthropic key was refused; not part of the plan `docs/RERUN-PLAN-VIEWER.md`. Model `openrouter/z-ai/glm-5.3-flash`,
seed 1, cap 0.02 USD each, code commit `8b6ad5be`, `kernel.dirty: false`. No ledger was named.

| Run | Flags | Result | Cost (USD) |
|---|---|---|---:|
| `hello-game-001` | `--thinking low` | tick limit (12), tally 0, 0, 0 (P445) | 0.0016 |
| `hello-game-002` | the game's own thinking (medium) | the match ended at tick 10, X won | 0.0021 |

Loopholes: none. Problems: P445 seen again in 001. Solutions: none new. Optimization: at medium thinking GLM finished
the match within 12 ticks where Haiku has not; a single run each, no effect is claimed.
