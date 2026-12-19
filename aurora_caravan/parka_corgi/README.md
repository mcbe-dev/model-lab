# Parka Corgi

A corgi in a tiny orange parka herds the caravan from behind. Nobody asked it to, and nobody has fallen behind since.

![Parka Corgi 3d](previews/parka_corgi-3d.png)

Download the [standalone add-on](parka_corgi.mcaddon), open the [Blockbench project](parka_corgi.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:parka_corgi ~ ~ ~`. This creature rig has 10 bones and 26 cubes. The entity has 18 health. It plays `wiggle` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.3 s

![parka_corgi full animation reel](previews/parka_corgi-all.gif)

idle → walk ×4 → wiggle → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/parka_corgi-idle.gif) · 2.4 s · loop | [Walk](previews/parka_corgi-walk.gif) · 0.6 s · loop |
|:---:|:---:|
| ![parka_corgi idle](previews/parka_corgi-idle.gif) | ![parka_corgi walk](previews/parka_corgi-walk.gif) |

| [Wiggle](previews/parka_corgi-wiggle.gif) · 2.4 s · hold | [Hit](previews/parka_corgi-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![parka_corgi wiggle](previews/parka_corgi-wiggle.gif) | ![parka_corgi hit](previews/parka_corgi-hit.gif) |

[Death](previews/parka_corgi-death.gif) · 1.8 s · hold

![parka_corgi death](previews/parka_corgi-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Parka Corgi front](previews/parka_corgi-front.png) | ![Parka Corgi back](previews/parka_corgi-back.png) | ![Parka Corgi left](previews/parka_corgi-left.png) |
| Right | Top | Bottom |
| ![Parka Corgi right](previews/parka_corgi-right.png) | ![Parka Corgi top](previews/parka_corgi-top.png) | ![Parka Corgi bottom](previews/parka_corgi-bottom.png) |

## Artwork

| Editor texture | [32 px icon](parka_corgi.png) |
| --- | --- |
| ![Parka Corgi texture](previews/parka_corgi-texture.png) | ![Parka Corgi icon](previews/parka_corgi-icon.png) |

Source files: [Geometry](RP/models/entity/parka_corgi.geo.json), [Animation](RP/animations/parka_corgi.animation.json), [Emissive texture](RP/textures/entity/parka_corgi.png), [Behavior](BP/entities/parka_corgi.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
