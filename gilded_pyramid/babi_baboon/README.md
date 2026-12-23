# Babi Baboon

Babi, the bull of the baboons, guards the dark of the underworld and feeds on the unworthy. He prowls the tomb on all fours and pounds the floor when something living comes near.

![Babi Baboon 3d](previews/babi_baboon-3d.png)

[Gilded Pyramid](../README.md) · [Standalone add-on](babi_baboon.mcaddon) · [Blockbench project](babi_baboon.bbmodel) · [PNG icon](babi_baboon.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:babi_baboon ~ ~ ~
/event entity @e[type=modelling:babi_baboon,c=1] modelling:death
```

The colossus summons this creature. It also spawns from its own egg. It is hostile to players and has 34 health. The collision box measures 1.2 blocks across and 1.7 blocks high. Babi rears up on his hind legs, screams with both arms high and slams his fists into the floor. The delayed attack deals 6 damage 47 percent of the way through the clip. He clutches his chest, staggers, drops onto his elbows and rolls onto his side. The tail falls last. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.8 s

![babi_baboon full animation reel](previews/babi_baboon-all.gif)

idle → walk ×3 → attack → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/babi_baboon-idle.gif) · 3.4 s · loop | [Walk](previews/babi_baboon-walk.gif) · 0.95 s · loop |
|:---:|:---:|
| ![babi_baboon idle](previews/babi_baboon-idle.gif) | ![babi_baboon walk](previews/babi_baboon-walk.gif) |

| [Attack](previews/babi_baboon-attack.gif) · 1.6 s · hold | [Hit](previews/babi_baboon-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![babi_baboon attack](previews/babi_baboon-attack.gif) | ![babi_baboon hit](previews/babi_baboon-hit.gif) |

[Death](previews/babi_baboon-death.gif) · 2.6 s · hold

![babi_baboon death](previews/babi_baboon-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Babi Baboon front](previews/babi_baboon-front.png) | ![Babi Baboon back](previews/babi_baboon-back.png) | ![Babi Baboon left](previews/babi_baboon-left.png) |
| Right | Top | Bottom |
| ![Babi Baboon right](previews/babi_baboon-right.png) | ![Babi Baboon top](previews/babi_baboon-top.png) | ![Babi Baboon bottom](previews/babi_baboon-bottom.png) |

## Surface and silhouette

| Box UV · 256 × 84 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Babi Baboon texture](previews/babi_baboon-texture.png) | ![Babi Baboon icon](previews/babi_baboon-icon.png) |

The editable project contains 110 cubes. Inspect the [geometry](RP/models/entity/babi_baboon.geo.json), [texture](RP/textures/entity/babi_baboon.png), [clips](RP/animations/babi_baboon.animation.json), [controller](RP/animation_controllers/babi_baboon.json) and [behavior](BP/entities/babi_baboon.json) and [loot](BP/loot_tables/entities/babi_baboon.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The turquoise eyes and red-orange suns use emissive alpha. They do not illuminate nearby blocks. Minecraft import, targeting, attack timing, summoning, loot and material response still need a live world test.
