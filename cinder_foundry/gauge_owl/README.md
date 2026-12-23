# Gauge Owl

Its eyes are a pair of pressure gauges and it reads the boilers all night from the top of the stack. When a needle climbs it turns its head right round to find the leak.

![Gauge Owl 3d](previews/gauge_owl-3d.png)

[Standalone add-on](gauge_owl.mcaddon) · [Blockbench project](gauge_owl.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:gauge_owl ~ ~ ~`. This creature rig has 26 bones and 67 cubes. The entity has 16 health. It plays `swivel` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.7 s

![gauge_owl full animation reel](previews/gauge_owl-all.gif)

idle → walk ×4 → swivel → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/gauge_owl-idle.gif) · 4.6 s · loop | [Walk](previews/gauge_owl-walk.gif) · 0.7 s · loop |
|:---:|:---:|
| ![gauge_owl idle](previews/gauge_owl-idle.gif) | ![gauge_owl walk](previews/gauge_owl-walk.gif) |

| [Swivel](previews/gauge_owl-swivel.gif) · 3.4 s · hold | [Hit](previews/gauge_owl-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![gauge_owl swivel](previews/gauge_owl-swivel.gif) | ![gauge_owl hit](previews/gauge_owl-hit.gif) |

[Death](previews/gauge_owl-death.gif) · 2.6 s · hold

![gauge_owl death](previews/gauge_owl-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Gauge Owl front](previews/gauge_owl-front.png) | ![Gauge Owl back](previews/gauge_owl-back.png) | ![Gauge Owl left](previews/gauge_owl-left.png) |
| Right | Top | Bottom |
| ![Gauge Owl right](previews/gauge_owl-right.png) | ![Gauge Owl top](previews/gauge_owl-top.png) | ![Gauge Owl bottom](previews/gauge_owl-bottom.png) |

## Artwork

| Editor texture | [32 px icon](gauge_owl.png) |
| --- | --- |
| ![Gauge Owl texture](previews/gauge_owl-texture.png) | ![Gauge Owl icon](previews/gauge_owl-icon.png) |

[Geometry](RP/models/entity/gauge_owl.geo.json) · [Animation](RP/animations/gauge_owl.animation.json) · [Emissive texture](RP/textures/entity/gauge_owl.png) · [Behavior](BP/entities/gauge_owl.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
