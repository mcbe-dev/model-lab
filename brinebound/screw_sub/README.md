# Screw Sub

A one-seat salvage submarine that learned to steer itself. It cruises a hand above the seabed with its screw turning, and when the periscope spots something shiny it noses down and grabs it.

![Screw Sub 3d](previews/screw_sub-3d.png)

[Brinebound](../README.md) · [Standalone add-on](screw_sub.mcaddon) · [Blockbench project](screw_sub.bbmodel) · [PNG icon](screw_sub.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:screw_sub ~ ~ ~
/event entity @e[type=modelling:screw_sub,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 1 blocks across and 1.5 blocks high. The `dive` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The screw turns three times per idle loop and five times per travel loop. The death clip chokes the screw and sinks the submarine nose first. It lands on one skid, trips over it and rolls onto its side, where the periscope hangs out of the tower and the grab falls open. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.85 s

![screw_sub full animation reel](previews/screw_sub-all.gif)

idle → walk ×2 → dive → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/screw_sub-idle.gif) · 3.2 s · loop | [Walk](previews/screw_sub-walk.gif) · 1.5 s · loop |
|:---:|:---:|
| ![screw_sub idle](previews/screw_sub-idle.gif) | ![screw_sub walk](previews/screw_sub-walk.gif) |

| [Dive](previews/screw_sub-dive.gif) · 3.1 s · hold | [Hit](previews/screw_sub-hit.gif) · 0.65 s · hold |
|:---:|:---:|
| ![screw_sub dive](previews/screw_sub-dive.gif) | ![screw_sub hit](previews/screw_sub-hit.gif) |

[Death](previews/screw_sub-death.gif) · 3 s · hold

![screw_sub death](previews/screw_sub-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Screw Sub front](previews/screw_sub-front.png) | ![Screw Sub back](previews/screw_sub-back.png) | ![Screw Sub left](previews/screw_sub-left.png) |
| Right | Top | Bottom |
| ![Screw Sub right](previews/screw_sub-right.png) | ![Screw Sub top](previews/screw_sub-top.png) | ![Screw Sub bottom](previews/screw_sub-bottom.png) |

## Surface and silhouette

| Box UV · 224 × 56 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Screw Sub texture](previews/screw_sub-texture.png) | ![Screw Sub icon](previews/screw_sub-icon.png) |

The editable project contains 115 cubes. Inspect the [geometry](RP/models/entity/screw_sub.geo.json), [texture](RP/textures/entity/screw_sub.png), [clips](RP/animations/screw_sub.animation.json), [controller](RP/animation_controllers/screw_sub.json) and [behavior](BP/entities/screw_sub.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
