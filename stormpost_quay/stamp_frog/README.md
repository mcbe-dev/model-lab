# Stamp Frog

A frog licks every stamp at the counter. It keeps one on its back for luck, and the glue has never run out.

![Stamp Frog 3d](previews/stamp_frog-3d.png)

[Standalone add-on](stamp_frog.mcaddon) · [Blockbench project](stamp_frog.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:stamp_frog ~ ~ ~`. This creature rig has 23 bones and 54 cubes. The entity has 10 health. It plays `snap` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.4 s

![stamp_frog full animation reel](previews/stamp_frog-all.gif)

idle → hop ×3 → snap → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/stamp_frog-idle.gif) · 3.6 s · loop | [Hop](previews/stamp_frog-hop.gif) · 0.9 s · loop |
|:---:|:---:|
| ![stamp_frog idle](previews/stamp_frog-idle.gif) | ![stamp_frog hop](previews/stamp_frog-hop.gif) |

| [Snap](previews/stamp_frog-snap.gif) · 3.2 s · hold | [Hit](previews/stamp_frog-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![stamp_frog snap](previews/stamp_frog-snap.gif) | ![stamp_frog hit](previews/stamp_frog-hit.gif) |

[Death](previews/stamp_frog-death.gif) · 1.6 s · hold

![stamp_frog death](previews/stamp_frog-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Stamp Frog front](previews/stamp_frog-front.png) | ![Stamp Frog back](previews/stamp_frog-back.png) | ![Stamp Frog left](previews/stamp_frog-left.png) |
| Right | Top | Bottom |
| ![Stamp Frog right](previews/stamp_frog-right.png) | ![Stamp Frog top](previews/stamp_frog-top.png) | ![Stamp Frog bottom](previews/stamp_frog-bottom.png) |

## Artwork

| Editor texture | [32 px icon](stamp_frog.png) |
| --- | --- |
| ![Stamp Frog texture](previews/stamp_frog-texture.png) | ![Stamp Frog icon](previews/stamp_frog-icon.png) |

[Geometry](RP/models/entity/stamp_frog.geo.json) · [Animation](RP/animations/stamp_frog.animation.json) · [Emissive texture](RP/textures/entity/stamp_frog.png) · [Behavior](BP/entities/stamp_frog.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
