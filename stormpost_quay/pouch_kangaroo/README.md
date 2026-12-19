# Pouch Kangaroo

A kangaroo carries the express letters in its pouch and hops them across the quay in four bounds. It has never been asked to sign for anything.

![Pouch Kangaroo 3d](previews/pouch_kangaroo-3d.png)

[Standalone add-on](pouch_kangaroo.mcaddon) · [Blockbench project](pouch_kangaroo.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:pouch_kangaroo ~ ~ ~`. This creature rig has 10 bones and 33 cubes. The entity has 20 health. It plays `deliver` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.3 s

![pouch_kangaroo full animation reel](previews/pouch_kangaroo-all.gif)

idle → hop ×4 → deliver → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/pouch_kangaroo-idle.gif) · 3.2 s · loop | [Hop](previews/pouch_kangaroo-hop.gif) · 0.7 s · loop |
|:---:|:---:|
| ![pouch_kangaroo idle](previews/pouch_kangaroo-idle.gif) | ![pouch_kangaroo hop](previews/pouch_kangaroo-hop.gif) |

| [Deliver](previews/pouch_kangaroo-deliver.gif) · 3.2 s · hold | [Hit](previews/pouch_kangaroo-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![pouch_kangaroo deliver](previews/pouch_kangaroo-deliver.gif) | ![pouch_kangaroo hit](previews/pouch_kangaroo-hit.gif) |

[Death](previews/pouch_kangaroo-death.gif) · 1.8 s · hold

![pouch_kangaroo death](previews/pouch_kangaroo-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Pouch Kangaroo front](previews/pouch_kangaroo-front.png) | ![Pouch Kangaroo back](previews/pouch_kangaroo-back.png) | ![Pouch Kangaroo left](previews/pouch_kangaroo-left.png) |
| Right | Top | Bottom |
| ![Pouch Kangaroo right](previews/pouch_kangaroo-right.png) | ![Pouch Kangaroo top](previews/pouch_kangaroo-top.png) | ![Pouch Kangaroo bottom](previews/pouch_kangaroo-bottom.png) |

## Artwork

| Editor texture | [32 px icon](pouch_kangaroo.png) |
| --- | --- |
| ![Pouch Kangaroo texture](previews/pouch_kangaroo-texture.png) | ![Pouch Kangaroo icon](previews/pouch_kangaroo-icon.png) |

[Geometry](RP/models/entity/pouch_kangaroo.geo.json) · [Animation](RP/animations/pouch_kangaroo.animation.json) · [Emissive texture](RP/textures/entity/pouch_kangaroo.png) · [Behavior](BP/entities/pouch_kangaroo.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
