# Pearl Clam

A giant clam hops along the seabed by clapping its shell. Two shy eyes peek through the gap, and when the lid lifts it shows off one great lustrous pearl on a ruffled magenta mantle.

![Pearl Clam 3d](previews/pearl_clam-3d.png)

[Brinebound](../README.md) · [Standalone add-on](pearl_clam.mcaddon) · [Blockbench project](pearl_clam.bbmodel) · [PNG icon](pearl_clam.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:pearl_clam ~ ~ ~
/event entity @e[type=modelling:pearl_clam,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 1.3 blocks across and 0.9 blocks high. The `reveal` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip rocks the shell, throws the lid open, heaves the pearl over the lip onto the seabed and lets the lid sink shut over the closed eyes. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.3 s

![pearl_clam full animation reel](previews/pearl_clam-all.gif)

idle → walk ×3 → reveal → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/pearl_clam-idle.gif) · 4 s · loop | [Walk](previews/pearl_clam-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![pearl_clam idle](previews/pearl_clam-idle.gif) | ![pearl_clam walk](previews/pearl_clam-walk.gif) |

| [Reveal](previews/pearl_clam-reveal.gif) · 2.4 s · hold | [Hit](previews/pearl_clam-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![pearl_clam reveal](previews/pearl_clam-reveal.gif) | ![pearl_clam hit](previews/pearl_clam-hit.gif) |

[Death](previews/pearl_clam-death.gif) · 2.6 s · hold

![pearl_clam death](previews/pearl_clam-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Pearl Clam front](previews/pearl_clam-front.png) | ![Pearl Clam back](previews/pearl_clam-back.png) | ![Pearl Clam left](previews/pearl_clam-left.png) |
| Right | Top | Bottom |
| ![Pearl Clam right](previews/pearl_clam-right.png) | ![Pearl Clam top](previews/pearl_clam-top.png) | ![Pearl Clam bottom](previews/pearl_clam-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 128 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Pearl Clam texture](previews/pearl_clam-texture.png) | ![Pearl Clam icon](previews/pearl_clam-icon.png) |

The editable project contains 79 cubes. Inspect the [geometry](RP/models/entity/pearl_clam.geo.json), [texture](RP/textures/entity/pearl_clam.png), [clips](RP/animations/pearl_clam.animation.json), [controller](RP/animation_controllers/pearl_clam.json) and [behavior](BP/entities/pearl_clam.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
