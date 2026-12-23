# Captain Bulldog

A stout old bulldog skippers the harbor tug in a white captain's cap, a corncob pipe clamped in the corner of its jowls. It lifts one paw to the peak to salute every passing ship.

![Captain Bulldog 3d](previews/captain_bulldog-3d.png)

[Brinebound](../README.md) · [Standalone add-on](captain_bulldog.mcaddon) · [Blockbench project](captain_bulldog.bbmodel) · [PNG icon](captain_bulldog.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:captain_bulldog ~ ~ ~
/event entity @e[type=modelling:captain_bulldog,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 1 blocks across and 1.3 blocks high. The `salute` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip lets the knees give way, drops the bulldog onto its belly with its legs splayed, slides the cap over its eyes and lets the pipe roll onto the planks. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.4 s

![captain_bulldog full animation reel](previews/captain_bulldog-all.gif)

idle → walk ×5 → salute → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/captain_bulldog-idle.gif) · 4 s · loop | [Walk](previews/captain_bulldog-walk.gif) · 0.5 s · loop |
|:---:|:---:|
| ![captain_bulldog idle](previews/captain_bulldog-idle.gif) | ![captain_bulldog walk](previews/captain_bulldog-walk.gif) |

| [Salute](previews/captain_bulldog-salute.gif) · 2.2 s · hold | [Hit](previews/captain_bulldog-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![captain_bulldog salute](previews/captain_bulldog-salute.gif) | ![captain_bulldog hit](previews/captain_bulldog-hit.gif) |

[Death](previews/captain_bulldog-death.gif) · 2.4 s · hold

![captain_bulldog death](previews/captain_bulldog-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Captain Bulldog front](previews/captain_bulldog-front.png) | ![Captain Bulldog back](previews/captain_bulldog-back.png) | ![Captain Bulldog left](previews/captain_bulldog-left.png) |
| Right | Top | Bottom |
| ![Captain Bulldog right](previews/captain_bulldog-right.png) | ![Captain Bulldog top](previews/captain_bulldog-top.png) | ![Captain Bulldog bottom](previews/captain_bulldog-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 112 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Captain Bulldog texture](previews/captain_bulldog-texture.png) | ![Captain Bulldog icon](previews/captain_bulldog-icon.png) |

The editable project contains 70 cubes. Inspect the [geometry](RP/models/entity/captain_bulldog.geo.json), [texture](RP/textures/entity/captain_bulldog.png), [clips](RP/animations/captain_bulldog.animation.json), [controller](RP/animation_controllers/captain_bulldog.json) and [behavior](BP/entities/captain_bulldog.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
