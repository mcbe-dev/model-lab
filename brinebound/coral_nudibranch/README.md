# Coral Nudibranch

A sea slug as bright as a reef flag glides over the hull on a rippling gold hem. Rows of coral tufts with gold tips stand up along its back and pass a wave from head to tail and back.

![Coral Nudibranch 3d](previews/coral_nudibranch-3d.png)

[Brinebound](../README.md) · [Standalone add-on](coral_nudibranch.mcaddon) · [Blockbench project](coral_nudibranch.bbmodel) · [PNG icon](coral_nudibranch.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:coral_nudibranch ~ ~ ~
/event entity @e[type=modelling:coral_nudibranch,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 0.8 blocks across and 0.7 blocks high. The `ripple` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip curls the slug up tightly around its tail, then lets it unroll limp and flat on the floor with its tufts lying down and its eyes shut. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.9 s

![coral_nudibranch full animation reel](previews/coral_nudibranch-all.gif)

idle → walk ×3 → ripple → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/coral_nudibranch-idle.gif) · 4 s · loop | [Walk](previews/coral_nudibranch-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![coral_nudibranch idle](previews/coral_nudibranch-idle.gif) | ![coral_nudibranch walk](previews/coral_nudibranch-walk.gif) |

| [Ripple](previews/coral_nudibranch-ripple.gif) · 2.2 s · hold | [Hit](previews/coral_nudibranch-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![coral_nudibranch ripple](previews/coral_nudibranch-ripple.gif) | ![coral_nudibranch hit](previews/coral_nudibranch-hit.gif) |

[Death](previews/coral_nudibranch-death.gif) · 2.4 s · hold

![coral_nudibranch death](previews/coral_nudibranch-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Coral Nudibranch front](previews/coral_nudibranch-front.png) | ![Coral Nudibranch back](previews/coral_nudibranch-back.png) | ![Coral Nudibranch left](previews/coral_nudibranch-left.png) |
| Right | Top | Bottom |
| ![Coral Nudibranch right](previews/coral_nudibranch-right.png) | ![Coral Nudibranch top](previews/coral_nudibranch-top.png) | ![Coral Nudibranch bottom](previews/coral_nudibranch-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 64 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Coral Nudibranch texture](previews/coral_nudibranch-texture.png) | ![Coral Nudibranch icon](previews/coral_nudibranch-icon.png) |

The editable project contains 91 cubes. Inspect the [geometry](RP/models/entity/coral_nudibranch.geo.json), [texture](RP/textures/entity/coral_nudibranch.png), [clips](RP/animations/coral_nudibranch.animation.json), [controller](RP/animation_controllers/coral_nudibranch.json) and [behavior](BP/entities/coral_nudibranch.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
