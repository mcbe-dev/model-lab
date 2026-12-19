# Coffer Crab

A six-legged crab carries a lockbox on its back. The lid swings open to reveal a fixed bed of coins and a coral ruby inside.

![Coffer Crab 3d](previews/coffer_crab-3d.png)

[Brinebound](../README.md) · [Standalone add-on](coffer_crab.mcaddon) · [Blockbench project](coffer_crab.bbmodel) · [PNG icon](coffer_crab.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:coffer_crab ~ ~ ~
/event entity @e[type=modelling:coffer_crab,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 1.35 blocks across and 1.4 blocks high. The `reveal` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip drops the shell onto the seabed, splays the legs and claws and lets the lid fall open over the treasure. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.55 s

![coffer_crab full animation reel](previews/coffer_crab-all.gif)

idle → walk ×3 → reveal → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/coffer_crab-idle.gif) · 2.6 s · loop | [Walk](previews/coffer_crab-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![coffer_crab idle](previews/coffer_crab-idle.gif) | ![coffer_crab walk](previews/coffer_crab-walk.gif) |

| [Reveal](previews/coffer_crab-reveal.gif) · 1.6 s · hold | [Hit](previews/coffer_crab-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![coffer_crab reveal](previews/coffer_crab-reveal.gif) | ![coffer_crab hit](previews/coffer_crab-hit.gif) |

[Death](previews/coffer_crab-death.gif) · 2 s · hold

![coffer_crab death](previews/coffer_crab-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Coffer Crab front](previews/coffer_crab-front.png) | ![Coffer Crab back](previews/coffer_crab-back.png) | ![Coffer Crab left](previews/coffer_crab-left.png) |
| Right | Top | Bottom |
| ![Coffer Crab right](previews/coffer_crab-right.png) | ![Coffer Crab top](previews/coffer_crab-top.png) | ![Coffer Crab bottom](previews/coffer_crab-bottom.png) |

## Surface and silhouette

| Box UV · 256 × 128 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Coffer Crab texture](previews/coffer_crab-texture.png) | ![Coffer Crab icon](previews/coffer_crab-icon.png) |

The editable project contains 62 cubes. Inspect the [geometry](RP/models/entity/coffer_crab.geo.json), [texture](RP/textures/entity/coffer_crab.png), [clips](RP/animations/coffer_crab.animation.json), [controller](RP/animation_controllers/coffer_crab.json) and [behavior](BP/entities/coffer_crab.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
