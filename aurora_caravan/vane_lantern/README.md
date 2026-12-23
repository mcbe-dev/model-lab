# Vane Lantern

A lamp stove that drinks the aurora. Four wind cups spin on its roof and its window glows brighter the harder the sky shimmers. When the sky is rich it swings its shutters open and lets the light out.

![Vane Lantern 3d](previews/vane_lantern-3d.png)

Download the [standalone add-on](vane_lantern.mcaddon), open the [Blockbench project](vane_lantern.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:vane_lantern ~ ~ ~`. This creature rig has 16 bones and 90 cubes. The entity has 16 health. It plays `gather` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 16.7 s

![vane_lantern full animation reel](previews/vane_lantern-all.gif)

idle → drift → gather → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/vane_lantern-idle.gif) · 4 s · loop | [Drift](previews/vane_lantern-drift.gif) · 2 s · loop |
|:---:|:---:|
| ![vane_lantern idle](previews/vane_lantern-idle.gif) | ![vane_lantern drift](previews/vane_lantern-drift.gif) |

| [Gather](previews/vane_lantern-gather.gif) · 6 s · hold | [Hit](previews/vane_lantern-hit.gif) · 0.6 s · hold |
|:---:|:---:|
| ![vane_lantern gather](previews/vane_lantern-gather.gif) | ![vane_lantern hit](previews/vane_lantern-hit.gif) |

[Death](previews/vane_lantern-death.gif) · 3.2 s · hold

![vane_lantern death](previews/vane_lantern-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Vane Lantern front](previews/vane_lantern-front.png) | ![Vane Lantern back](previews/vane_lantern-back.png) | ![Vane Lantern left](previews/vane_lantern-left.png) |
| Right | Top | Bottom |
| ![Vane Lantern right](previews/vane_lantern-right.png) | ![Vane Lantern top](previews/vane_lantern-top.png) | ![Vane Lantern bottom](previews/vane_lantern-bottom.png) |

## Artwork

| Editor texture | [32 px icon](vane_lantern.png) |
| --- | --- |
| ![Vane Lantern texture](previews/vane_lantern-texture.png) | ![Vane Lantern icon](previews/vane_lantern-icon.png) |

Source files: [Geometry](RP/models/entity/vane_lantern.geo.json), [Animation](RP/animations/vane_lantern.animation.json), [Emissive texture](RP/textures/entity/vane_lantern.png), [Behavior](BP/entities/vane_lantern.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
