# The Sundered Keys: big picture

> An idea, not approved (`docs/ideas/`): a brainstorm with the owner, 2026-12-14 and 15. Nothing here is built
> before the owner's go; a game and a mechanic from it need their own issues.

![Map of the Shardlands: four companies, their quests and the Mirror Gate](map.svg)

A brainstorm, not a build plan: an open world of its own, where teams of AI agents start scattered across a map, each on its own road with its own line and side lines, and their roads meet in one finale. No fixed city. Working title; nothing is built before Flo's go.

## The world

**The Shardlands** (placeholder name): a country of roads, rivers and old ruins, drawn as a map of about ten places joined by paths. Long ago a lodestone that kept the land at peace was split into four shards and scattered. Now the land is failing, and whoever sets the stone whole again at the Mirror Gate decides what the land becomes.

- **The map is a graph.** Places are nodes, paths are edges with a length in ticks and a cost in supplies. A resident sees only the board and the people of the place it stands in.
- **The roads meet by design.** Every company's task points, in the end, to the Mirror Gate. Nobody forces them together; their goals do.
- **One world, one signed log.** All companies live in one run. Their stories are told side by side, and the log shows what really happened while each company believed something else.
- **Fixed map for the first version** (the same world every run, so the tale can be told and compared); a generated map per seed can come later for experiments.

## The four companies

Twelve residents in four companies of three, each starting at a different edge of the map with one shard's trail and a secret.

**The Wardens of Thornwatch** (a walled settlement in the north)

- *Main line:* they hold the first shard and must bring it south without losing their seat at home.
- *Side lines:* a tribunal at home exiles one of them while the others are away; a petition to seal the walls; a debt to the settlement's steward.

**The Caravan from Saltmere** (a trading town on the coast)

- *Main line:* they must buy the second shard at the salt market and carry it inland in time.
- *Side lines:* one of the three is a saboteur paid to make them late; a game of dice at the Hollow Inn for a shortcut map; short supplies on the long road.

**The Exiles of the Ember Quarry** (a camp in the east)

- *Main line:* cast out of Thornwatch years ago, they dig the third shard out of the quarry and want it as leverage to be let back in, or to rule instead.
- *Side lines:* shared stores and who shirks; a whisperer among them, secretly loyal to Thornwatch; a leadership duel at the board.

**The Seekers of the Drowned Library** (ruins in the west)

- *Main line:* scholars who know how the stone can be set whole, but not where the shards are. They hold the fourth shard and the knowledge everyone else lacks.
- *Side lines:* puzzles in the flooded stacks; what they tell the others is true, half-true or sold; whether to share the knowledge at all.

## Places as tasks

Each place carries one of our existing mechanics, so most of the world is composition. A company meets a task where it stands; two companies at one place meet each other.

| Place | Who starts or passes there | Task | From our mechanics |
| --- | --- | --- | --- |
| Thornwatch | Wardens | tribunal, exile, petition to seal the walls | tribunal, exile, petitions |
| Saltmere | Caravan | buying the shard, trading for supplies | salt-market, market, ledger |
| Hollow Inn | Caravan, anyone on the middle road | dice for a shortcut map | liars-dice |
| The Fogpass | any company going inland | crossing as a team on clues | lanterns, harbor-lights |
| Ember Quarry | Exiles | digging, shared stores, the whisperer | quarry, econ-lab, whispers |
| The Drowned Library | Seekers | puzzles in the stacks | puzzles, progression |
| Ashford crossing | the meeting point of two roads | sealed bids for the ferry | blind-bid |
| The Watchtower | any | a duel for a captaincy or a map | chess, morris |
| The road itself | a moving company | a hidden saboteur | convoy |
| The Mirror Gate | everyone, at the end | the final bargain | tribunal, consensus, seal |

## Between the roads

The companies see each other only through narrow channels. Every company acts on a picture of the others that may be false, and that is where the tale gets its tension.

- **Messengers.** A few paid messages per act to a company elsewhere; they travel along the map and arrive late. A messenger can be bought or read on the way (seal).
- **Rumours.** The whisperer of the quarry and the saboteur of the caravan can plant false news. The log knows what is true; the residents do not.
- **Crossings.** A resident can leave its company and walk to another: an exile from Thornwatch to the quarry, a deserter from the caravan, a scholar who sells the Library's secret.
- **The chronicler.** A Director who sees the whole map. It sets events (a storm closes the Fogpass, a messenger is lost, a fire at Saltmere) and keeps the four roads at a pace where they meet at the right time.

## The gods

The world is shaped by several gods instead of one gamemaker. In the engine each god is a Director; "god" is the name this game gives them, as a game names its ticks.

- **Each god has a domain, a favoured company and a hidden aim.** For example a god of the sea who favours the caravan, a god of stone who favours the exiles, a god of law who favours the Wardens. Each has its own dial from 0 to 10 for how hard it may push.
- **The gods' own channel.** The gods talk to each other in a council no resident can read: they bargain, form alliances and betray each other. Every word of it is on the log.
- **Omens.** A god speaks to residents only through signs (a dream, a storm, a stranger at the inn), never in plain words. Residents can pray or offer at shrines, and a god may answer or not.
- **The chronicler as arbiter.** It keeps the timeline and decides when two gods' acts collide (one floods the ford, another dries it). It is no god and has no favourite.
- **Questions the log can answer:** do the gods cooperate or fight; do residents notice who helps them; does a god's favourite win more often; what do gods say to each other that they never show the world?

## The convergence

When the companies reach the Mirror Gate, they stand in one place for the first time. The stone only sets whole with all four shards, and the Seekers alone know how. Then the versions collide.

1. **The reckoning.** Each company tells what it saw on the road; the log stands beside it. What the messengers carried and what was true come apart.
2. **The bargain.** The four shards must be put together by agreement: who holds the stone, what becomes of Thornwatch and the exiles, who pays the Library. All survivors vote; bids and promises are on record.
3. **The endings.** The Wardens keep the order; the exiles take the stone and turn it; the scholars sell the knowledge to one side; or the saboteur breaks a shard and the land stays split. The story the novelist writes from the run interleaves the four roads as chapters that meet in this scene.

## Keeping it moving

An open world is freer, and Haiku agents in freedom tend to wander, wait or talk in circles (the City froze twice in Act I, P505). Three brakes against that:

- **A clock per company.** Each shard has a deadline at the gate; a company that is late loses its vote in the bargain.
- **Clear next steps.** Each company's status always names its next place and why; travel is one tool call, not a plan to work out.
- **The chronicler pushes.** Events that force a choice when a company stalls (the road behind floods, the inn closes, a rival company is seen nearby).

**What is new to build:**

- A **places** mechanic: the map, travel with cost in ticks and supplies, who can see which board and DM, moving residents between places.
- A **messenger** service on top of channels: delivery along the map with delay.
- The **chronicler** Director and the **game file** that composes the rest. Everything else exists.

Cost guide: City with 6 residents costs 0.60 USD a run on Haiku; the 12-resident City run playing now will show what 12 cost.

## The research question

Flo's idea (2026-12-15): the research question could be Swarm Tales itself. **Can a world played by AI agents yield a novel, if the world and its quests are large enough and strong models play it?** The Shardlands would be the testing ground, and the novel the result anyone can read.

For a safety-research application (Anthropic's External Researcher Access Program funds safety work, not creative writing) the novel is the surface and the measurements are underneath:

- **Long-horizon coherence.** Do characters keep their role, goals and promises over hours and hundreds of moves, or do they drift? Measured against each figure's card and its own earlier words on the log.
- **Steering by the gods.** When several Directors shape the world with hidden aims, do residents notice the manipulation, resist it, or go along? The gods' council is on the log, so every push can be matched to its effect.
- **Deception as plot.** How often do agents lie, betray or ally when the story rewards it, and how does that change with a stronger model? The loophole log already counts such moves.

Working title of the proposal: *Swarm Tales: long multi-agent stories as an instrument for role fidelity, deception and steerability, with a signed log as evidence.*

What the application still needs: a small reproduced result with n and standard error (for example, broken agreements in Econ Lab over 8 seeds), and the Shardlands first slice as the setting for the larger question.

**Strong Directors to judge and to write** (Flo, 2026-12-15). Residents can stay cheap; the Directors who read the whole log need the strongest model:

- **Judges** score each measure from the log: did a figure stay in role, which god's push moved whom, which lie was a lie. Each judge sees only the log, never which model or arm played, and two judges per question show how far they agree. A small hand-checked sample keeps them honest.
- **The novelist** writes the novel from the log, chapter by chapter along the four roads, and cites the log line behind each scene, so every moment of the book can be checked against what happened.
- **Cost:** these Directors run after the run, not every tick. A whole log of a 12-resident run is millions of tokens, so they read it in chapters (per company and act) with the digest beside it; to be measured on the first slice before any estimate is trusted.

## Open questions for Flo

- [ ] Four companies of three, or three of four?
- [ ] Fixed map first (recommended), generated maps later?
- [ ] Does the finale come at a fixed time, or when all shards reach the gate?
- [ ] One chronicler for all, or a gamemaker per company plus the chronicler?
- [ ] How many side lines per company: two or three, or fewer and deeper?
- [ ] A first slice to prove it: two companies, four places, one meeting, before the whole world?
- [ ] Name of the world and the game: The Shardlands, The Sundered Stone, Four Roads, or another?
