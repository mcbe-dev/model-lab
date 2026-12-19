# Mold Toad

A broad toad that sat in an ingot mold until it fit. The mold still rides on its back, and its throat glows when it calls across the casting floor.

![Mold Toad 3d](previews/mold_toad-3d.png)

[Standalone add-on](mold_toad.mcaddon) · [Blockbench project](mold_toad.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:mold_toad ~ ~ ~`. This creature rig has 10 bones and 20 cubes. The entity has 18 health. It plays `croak` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.6 s

![mold_toad full animation reel](previews/mold_toad-all.gif)

idle → hop ×3 → croak → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/mold_toad-idle.gif) · 3.2 s · loop | [Hop](previews/mold_toad-hop.gif) · 0.9 s · loop |
|:---:|:---:|
| ![mold_toad idle](previews/mold_toad-idle.gif) | ![mold_toad hop](previews/mold_toad-hop.gif) |

| [Croak](previews/mold_toad-croak.gif) · 2.6 s · hold | [Hit](previews/mold_toad-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![mold_toad croak](previews/mold_toad-croak.gif) | ![mold_toad hit](previews/mold_toad-hit.gif) |

[Death](previews/mold_toad-death.gif) · 1.8 s · hold

![mold_toad death](previews/mold_toad-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Mold Toad front](previews/mold_toad-front.png) | ![Mold Toad back](previews/mold_toad-back.png) | ![Mold Toad left](previews/mold_toad-left.png) |
| Right | Top | Bottom |
| ![Mold Toad right](previews/mold_toad-right.png) | ![Mold Toad top](previews/mold_toad-top.png) | ![Mold Toad bottom](previews/mold_toad-bottom.png) |

## Artwork

| Editor texture | [32 px icon](mold_toad.png) |
| --- | --- |
| ![Mold Toad texture](previews/mold_toad-texture.png) | ![Mold Toad icon](previews/mold_toad-icon.png) |

[Geometry](RP/models/entity/mold_toad.geo.json) · [Animation](RP/animations/mold_toad.animation.json) · [Emissive texture](RP/textures/entity/mold_toad.png) · [Behavior](BP/entities/mold_toad.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
