# Teacup Piglet

A piglet small enough to sleep in a teacup, and it insists on doing so. It hops the cup across the floor rather than climb out.

![Teacup Piglet 3d](previews/teacup_piglet-3d.png)

[Standalone add-on](teacup_piglet.mcaddon) · [Blockbench project](teacup_piglet.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:teacup_piglet ~ ~ ~`. This juvenile rig has 23 bones and 102 cubes. The entity has 8 health. It plays `dunk` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.5 s

![teacup_piglet full animation reel](previews/teacup_piglet-all.gif)

idle → hop ×3 → dunk → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/teacup_piglet-idle.gif) · 4.4 s · loop | [Hop](previews/teacup_piglet-hop.gif) · 0.9 s · loop |
|:---:|:---:|
| ![teacup_piglet idle](previews/teacup_piglet-idle.gif) | ![teacup_piglet hop](previews/teacup_piglet-hop.gif) |

| [Dunk](previews/teacup_piglet-dunk.gif) · 3.2 s · hold | [Hit](previews/teacup_piglet-hit.gif) · 0.7 s · hold |
|:---:|:---:|
| ![teacup_piglet dunk](previews/teacup_piglet-dunk.gif) | ![teacup_piglet hit](previews/teacup_piglet-hit.gif) |

[Death](previews/teacup_piglet-death.gif) · 2.6 s · hold

![teacup_piglet death](previews/teacup_piglet-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Teacup Piglet front](previews/teacup_piglet-front.png) | ![Teacup Piglet back](previews/teacup_piglet-back.png) | ![Teacup Piglet left](previews/teacup_piglet-left.png) |
| Right | Top | Bottom |
| ![Teacup Piglet right](previews/teacup_piglet-right.png) | ![Teacup Piglet top](previews/teacup_piglet-top.png) | ![Teacup Piglet bottom](previews/teacup_piglet-bottom.png) |

## Artwork

| Editor texture | [32 px icon](teacup_piglet.png) |
| --- | --- |
| ![Teacup Piglet texture](previews/teacup_piglet-texture.png) | ![Teacup Piglet icon](previews/teacup_piglet-icon.png) |

[Geometry](RP/models/entity/teacup_piglet.geo.json) · [Animation](RP/animations/teacup_piglet.animation.json) · [Emissive texture](RP/textures/entity/teacup_piglet.png) · [Behavior](BP/entities/teacup_piglet.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
