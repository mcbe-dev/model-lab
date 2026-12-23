# Sekhmet Lioness

A shadow of Sekhmet, the lion-headed goddess of war. It walks the halls of the pyramid without a sound and answers every theft with a single sweep of its bronze khopesh.

![Sekhmet Lioness 3d](previews/sekhmet_lioness-3d.png)

[Gilded Pyramid](../README.md) · [Standalone add-on](sekhmet_lioness.mcaddon) · [Blockbench project](sekhmet_lioness.bbmodel) · [PNG icon](sekhmet_lioness.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:sekhmet_lioness ~ ~ ~
/event entity @e[type=modelling:sekhmet_lioness,c=1] modelling:death
```

The colossus summons this creature. It also spawns from its own egg. It is hostile to players and has 38 health. The collision box measures 0.9 blocks across and 2.6 blocks high. She lifts the khopesh behind her head, points the shield at her target, then steps in with one diagonal cut. The delayed attack deals 7 damage 48 percent of the way through the clip. The khopesh slips from her hand, she sinks to her knees and tips onto her side. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.7 s

![sekhmet_lioness full animation reel](previews/sekhmet_lioness-all.gif)

idle → walk ×3 → attack → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/sekhmet_lioness-idle.gif) · 3.2 s · loop | [Walk](previews/sekhmet_lioness-walk.gif) · 0.95 s · loop |
|:---:|:---:|
| ![sekhmet_lioness idle](previews/sekhmet_lioness-idle.gif) | ![sekhmet_lioness walk](previews/sekhmet_lioness-walk.gif) |

| [Attack](previews/sekhmet_lioness-attack.gif) · 1.6 s · hold | [Hit](previews/sekhmet_lioness-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![sekhmet_lioness attack](previews/sekhmet_lioness-attack.gif) | ![sekhmet_lioness hit](previews/sekhmet_lioness-hit.gif) |

[Death](previews/sekhmet_lioness-death.gif) · 2.7 s · hold

![sekhmet_lioness death](previews/sekhmet_lioness-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Sekhmet Lioness front](previews/sekhmet_lioness-front.png) | ![Sekhmet Lioness back](previews/sekhmet_lioness-back.png) | ![Sekhmet Lioness left](previews/sekhmet_lioness-left.png) |
| Right | Top | Bottom |
| ![Sekhmet Lioness right](previews/sekhmet_lioness-right.png) | ![Sekhmet Lioness top](previews/sekhmet_lioness-top.png) | ![Sekhmet Lioness bottom](previews/sekhmet_lioness-bottom.png) |

## Surface and silhouette

| Box UV · 208 × 76 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Sekhmet Lioness texture](previews/sekhmet_lioness-texture.png) | ![Sekhmet Lioness icon](previews/sekhmet_lioness-icon.png) |

The editable project contains 118 cubes. Inspect the [geometry](RP/models/entity/sekhmet_lioness.geo.json), [texture](RP/textures/entity/sekhmet_lioness.png), [clips](RP/animations/sekhmet_lioness.animation.json), [controller](RP/animation_controllers/sekhmet_lioness.json) and [behavior](BP/entities/sekhmet_lioness.json) and [loot](BP/loot_tables/entities/sekhmet_lioness.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The turquoise eyes and red-orange suns use emissive alpha. They do not illuminate nearby blocks. Minecraft import, targeting, attack timing, summoning, loot and material response still need a live world test.
