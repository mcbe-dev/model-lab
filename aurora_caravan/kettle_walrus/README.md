# Kettle Walrus

A walrus in a knitted hat carries the camp kettle on its back. Tea is ready whenever it stops, and it stops often.

![Kettle Walrus 3d](previews/kettle_walrus-3d.png)

Download the [standalone add-on](kettle_walrus.mcaddon), open the [Blockbench project](kettle_walrus.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:kettle_walrus ~ ~ ~`. This creature rig has 12 bones and 32 cubes. The entity has 36 health. It plays `brew` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.3 s

![kettle_walrus full animation reel](previews/kettle_walrus-all.gif)

idle → scoot ×2 → brew → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/kettle_walrus-idle.gif) · 3.6 s · loop | [Scoot](previews/kettle_walrus-scoot.gif) · 1.4 s · loop |
|:---:|:---:|
| ![kettle_walrus idle](previews/kettle_walrus-idle.gif) | ![kettle_walrus scoot](previews/kettle_walrus-scoot.gif) |

| [Brew](previews/kettle_walrus-brew.gif) · 3.2 s · hold | [Hit](previews/kettle_walrus-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![kettle_walrus brew](previews/kettle_walrus-brew.gif) | ![kettle_walrus hit](previews/kettle_walrus-hit.gif) |

[Death](previews/kettle_walrus-death.gif) · 2.4 s · hold

![kettle_walrus death](previews/kettle_walrus-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Kettle Walrus front](previews/kettle_walrus-front.png) | ![Kettle Walrus back](previews/kettle_walrus-back.png) | ![Kettle Walrus left](previews/kettle_walrus-left.png) |
| Right | Top | Bottom |
| ![Kettle Walrus right](previews/kettle_walrus-right.png) | ![Kettle Walrus top](previews/kettle_walrus-top.png) | ![Kettle Walrus bottom](previews/kettle_walrus-bottom.png) |

## Artwork

| Editor texture | [32 px icon](kettle_walrus.png) |
| --- | --- |
| ![Kettle Walrus texture](previews/kettle_walrus-texture.png) | ![Kettle Walrus icon](previews/kettle_walrus-icon.png) |

Source files: [Geometry](RP/models/entity/kettle_walrus.geo.json), [Animation](RP/animations/kettle_walrus.animation.json), [Emissive texture](RP/textures/entity/kettle_walrus.png), [Behavior](BP/entities/kettle_walrus.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
