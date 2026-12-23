# Kettle Hopper

A camp kettle that grew a spring and a snowshoe. It hops from tent to tent with hot water and whistles through its spout when the cocoa is ready.

![Kettle Hopper 3d](previews/kettle_hopper-3d.png)

Download the [standalone add-on](kettle_hopper.mcaddon), open the [Blockbench project](kettle_hopper.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:kettle_hopper ~ ~ ~`. This creature rig has 38 bones and 107 cubes. The entity has 18 health. It plays `whistle` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.6 s

![kettle_hopper full animation reel](previews/kettle_hopper-all.gif)

idle → hop ×2 → whistle → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/kettle_hopper-idle.gif) · 2.4 s · loop | [Hop](previews/kettle_hopper-hop.gif) · 1.2 s · loop |
|:---:|:---:|
| ![kettle_hopper idle](previews/kettle_hopper-idle.gif) | ![kettle_hopper hop](previews/kettle_hopper-hop.gif) |

| [Whistle](previews/kettle_hopper-whistle.gif) · 2.8 s · hold | [Hit](previews/kettle_hopper-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![kettle_hopper whistle](previews/kettle_hopper-whistle.gif) | ![kettle_hopper hit](previews/kettle_hopper-hit.gif) |

[Death](previews/kettle_hopper-death.gif) · 2.6 s · hold

![kettle_hopper death](previews/kettle_hopper-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Kettle Hopper front](previews/kettle_hopper-front.png) | ![Kettle Hopper back](previews/kettle_hopper-back.png) | ![Kettle Hopper left](previews/kettle_hopper-left.png) |
| Right | Top | Bottom |
| ![Kettle Hopper right](previews/kettle_hopper-right.png) | ![Kettle Hopper top](previews/kettle_hopper-top.png) | ![Kettle Hopper bottom](previews/kettle_hopper-bottom.png) |

## Artwork

| Editor texture | [32 px icon](kettle_hopper.png) |
| --- | --- |
| ![Kettle Hopper texture](previews/kettle_hopper-texture.png) | ![Kettle Hopper icon](previews/kettle_hopper-icon.png) |

Source files: [Geometry](RP/models/entity/kettle_hopper.geo.json), [Animation](RP/animations/kettle_hopper.animation.json), [Emissive texture](RP/textures/entity/kettle_hopper.png), [Behavior](BP/entities/kettle_hopper.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
