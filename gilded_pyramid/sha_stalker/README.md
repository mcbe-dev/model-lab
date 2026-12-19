# Sha Stalker

The beast of Set, god of storms and the red desert. Nobody knows what animal it is. It runs ahead of the sandstorm and howls the colossus awake.

![Sha Stalker 3d](previews/sha_stalker-3d.png)

[Gilded Pyramid](../README.md) · [Standalone add-on](sha_stalker.mcaddon) · [Blockbench project](sha_stalker.bbmodel) · [PNG icon](sha_stalker.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:sha_stalker ~ ~ ~
/event entity @e[type=modelling:sha_stalker,c=1] modelling:death
```

The colossus summons this creature. It also spawns from its own egg. It is hostile to players and has 22 health. The collision box measures 1.1 blocks across and 1.6 blocks high. The attack crouches on the hind legs, lunges and snaps the long jaw shut. The delayed attack deals 4 damage 42 percent of the way through the clip. The death clip buckles the legs and drops the hound on its side with the tail flat. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.35 s

![sha_stalker full animation reel](previews/sha_stalker-all.gif)

idle → walk ×3 → attack → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/sha_stalker-idle.gif) · 2.6 s · loop | [Walk](previews/sha_stalker-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![sha_stalker idle](previews/sha_stalker-idle.gif) | ![sha_stalker walk](previews/sha_stalker-walk.gif) |

| [Attack](previews/sha_stalker-attack.gif) · 1.4 s · hold | [Hit](previews/sha_stalker-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![sha_stalker attack](previews/sha_stalker-attack.gif) | ![sha_stalker hit](previews/sha_stalker-hit.gif) |

[Death](previews/sha_stalker-death.gif) · 2 s · hold

![sha_stalker death](previews/sha_stalker-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Sha Stalker front](previews/sha_stalker-front.png) | ![Sha Stalker back](previews/sha_stalker-back.png) | ![Sha Stalker left](previews/sha_stalker-left.png) |
| Right | Top | Bottom |
| ![Sha Stalker right](previews/sha_stalker-right.png) | ![Sha Stalker top](previews/sha_stalker-top.png) | ![Sha Stalker bottom](previews/sha_stalker-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 64 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Sha Stalker texture](previews/sha_stalker-texture.png) | ![Sha Stalker icon](previews/sha_stalker-icon.png) |

The editable project contains 36 cubes. Inspect the [geometry](RP/models/entity/sha_stalker.geo.json), [texture](RP/textures/entity/sha_stalker.png), [clips](RP/animations/sha_stalker.animation.json), [controller](RP/animation_controllers/sha_stalker.json) and [behavior](BP/entities/sha_stalker.json) and [loot](BP/loot_tables/entities/sha_stalker.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The turquoise eyes and red-orange suns use emissive alpha. They do not illuminate nearby blocks. Minecraft import, targeting, attack timing, summoning, loot and material response still need a live world test.
