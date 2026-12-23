# Sextant Otter

A sea otter in a teal neckerchief navigates for the salvage crew. It stands on its hind legs and its thick tail, and lifts a brass sextant to one eye to take the height of the sun.

![Sextant Otter 3d](previews/sextant_otter-3d.png)

[Brinebound](../README.md) · [Standalone add-on](sextant_otter.mcaddon) · [Blockbench project](sextant_otter.bbmodel) · [PNG icon](sextant_otter.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:sextant_otter ~ ~ ~
/event entity @e[type=modelling:sextant_otter,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 0.9 blocks across and 1.6 blocks high. The `sight` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip sits the otter down, tips it over backwards with its feet in the air and leaves it on its back like a floating otter, tail flat, with the sextant on its chest. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.6 s

![sextant_otter full animation reel](previews/sextant_otter-all.gif)

idle → walk ×5 → sight → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/sextant_otter-idle.gif) · 4 s · loop | [Walk](previews/sextant_otter-walk.gif) · 0.5 s · loop |
|:---:|:---:|
| ![sextant_otter idle](previews/sextant_otter-idle.gif) | ![sextant_otter walk](previews/sextant_otter-walk.gif) |

| [Sight](previews/sextant_otter-sight.gif) · 2.4 s · hold | [Hit](previews/sextant_otter-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![sextant_otter sight](previews/sextant_otter-sight.gif) | ![sextant_otter hit](previews/sextant_otter-hit.gif) |

[Death](previews/sextant_otter-death.gif) · 2.4 s · hold

![sextant_otter death](previews/sextant_otter-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Sextant Otter front](previews/sextant_otter-front.png) | ![Sextant Otter back](previews/sextant_otter-back.png) | ![Sextant Otter left](previews/sextant_otter-left.png) |
| Right | Top | Bottom |
| ![Sextant Otter right](previews/sextant_otter-right.png) | ![Sextant Otter top](previews/sextant_otter-top.png) | ![Sextant Otter bottom](previews/sextant_otter-bottom.png) |

## Surface and silhouette

| Box UV · 96 × 116 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Sextant Otter texture](previews/sextant_otter-texture.png) | ![Sextant Otter icon](previews/sextant_otter-icon.png) |

The editable project contains 66 cubes. Inspect the [geometry](RP/models/entity/sextant_otter.geo.json), [texture](RP/textures/entity/sextant_otter.png), [clips](RP/animations/sextant_otter.animation.json), [controller](RP/animation_controllers/sextant_otter.json) and [behavior](BP/entities/sextant_otter.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
