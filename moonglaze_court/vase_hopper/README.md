# Vase Hopper

A plum vase that woke when the moon fell into the pool. It hops after visitors, and its lid rattles every time it lands.

![Vase Hopper 3d](previews/vase_hopper-3d.png)

[Standalone add-on](vase_hopper.mcaddon) · [Blockbench project](vase_hopper.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:vase_hopper ~ ~ ~`. This creature rig has 10 bones and 88 cubes. The entity has 22 health. It plays `spin` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.9 s

![vase_hopper full animation reel](previews/vase_hopper-all.gif)

idle → hop ×3 → spin → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/vase_hopper-idle.gif) · 3.2 s · loop | [Hop](previews/vase_hopper-hop.gif) · 1 s · loop |
|:---:|:---:|
| ![vase_hopper idle](previews/vase_hopper-idle.gif) | ![vase_hopper hop](previews/vase_hopper-hop.gif) |

| [Spin](previews/vase_hopper-spin.gif) · 2 s · hold | [Hit](previews/vase_hopper-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![vase_hopper spin](previews/vase_hopper-spin.gif) | ![vase_hopper hit](previews/vase_hopper-hit.gif) |

[Death](previews/vase_hopper-death.gif) · 2.4 s · hold

![vase_hopper death](previews/vase_hopper-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Vase Hopper front](previews/vase_hopper-front.png) | ![Vase Hopper back](previews/vase_hopper-back.png) | ![Vase Hopper left](previews/vase_hopper-left.png) |
| Right | Top | Bottom |
| ![Vase Hopper right](previews/vase_hopper-right.png) | ![Vase Hopper top](previews/vase_hopper-top.png) | ![Vase Hopper bottom](previews/vase_hopper-bottom.png) |

## Artwork

| Editor texture | [32 px icon](vase_hopper.png) |
| --- | --- |
| ![Vase Hopper texture](previews/vase_hopper-texture.png) | ![Vase Hopper icon](previews/vase_hopper-icon.png) |

[Geometry](RP/models/entity/vase_hopper.geo.json) · [Animation](RP/animations/vase_hopper.animation.json) · [Emissive texture](RP/textures/entity/vase_hopper.png) · [Behavior](BP/entities/vase_hopper.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
