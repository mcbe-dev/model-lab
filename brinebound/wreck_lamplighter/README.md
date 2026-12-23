# Wreck Lamplighter

A small, tired diver under an enormous brass helmet swings a caged lamp high beside it to signal the crew. The rope across the chest and the torn red sash mark the old salvage guild.

![Wreck Lamplighter 3d](previews/wreck_lamplighter-3d.png)

[Brinebound](../README.md) · [Standalone add-on](wreck_lamplighter.mcaddon) · [Blockbench project](wreck_lamplighter.bbmodel) · [PNG icon](wreck_lamplighter.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:wreck_lamplighter ~ ~ ~
/event entity @e[type=modelling:wreck_lamplighter,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 1.1 blocks across and 2.7 blocks high. The `signal` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip lets the lamp slip from the hand, buckles the knees and topples the diver forward onto hands and helmet while the lamp rolls out of reach. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.05 s

![wreck_lamplighter full animation reel](previews/wreck_lamplighter-all.gif)

idle → walk ×2 → signal → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/wreck_lamplighter-idle.gif) · 4 s · loop | [Walk](previews/wreck_lamplighter-walk.gif) · 1.5 s · loop |
|:---:|:---:|
| ![wreck_lamplighter idle](previews/wreck_lamplighter-idle.gif) | ![wreck_lamplighter walk](previews/wreck_lamplighter-walk.gif) |

| [Signal](previews/wreck_lamplighter-signal.gif) · 3 s · hold | [Hit](previews/wreck_lamplighter-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![wreck_lamplighter signal](previews/wreck_lamplighter-signal.gif) | ![wreck_lamplighter hit](previews/wreck_lamplighter-hit.gif) |

[Death](previews/wreck_lamplighter-death.gif) · 2.7 s · hold

![wreck_lamplighter death](previews/wreck_lamplighter-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Wreck Lamplighter front](previews/wreck_lamplighter-front.png) | ![Wreck Lamplighter back](previews/wreck_lamplighter-back.png) | ![Wreck Lamplighter left](previews/wreck_lamplighter-left.png) |
| Right | Top | Bottom |
| ![Wreck Lamplighter right](previews/wreck_lamplighter-right.png) | ![Wreck Lamplighter top](previews/wreck_lamplighter-top.png) | ![Wreck Lamplighter bottom](previews/wreck_lamplighter-bottom.png) |

## Surface and silhouette

| Box UV · 208 × 132 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Wreck Lamplighter texture](previews/wreck_lamplighter-texture.png) | ![Wreck Lamplighter icon](previews/wreck_lamplighter-icon.png) |

The editable project contains 106 cubes. Inspect the [geometry](RP/models/entity/wreck_lamplighter.geo.json), [texture](RP/textures/entity/wreck_lamplighter.png), [clips](RP/animations/wreck_lamplighter.animation.json), [controller](RP/animation_controllers/wreck_lamplighter.json) and [behavior](BP/entities/wreck_lamplighter.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
