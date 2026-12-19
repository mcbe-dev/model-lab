# Map Lemming

A lemming keeps the caravan’s oldest map rolled up on its back. It reads it upside down and still finds every shortcut.

![Map Lemming 3d](previews/map_lemming-3d.png)

Download the [standalone add-on](map_lemming.mcaddon), open the [Blockbench project](map_lemming.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:map_lemming ~ ~ ~`. This juvenile rig has 8 bones and 15 cubes. The entity has 6 health. It plays `read` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.1 s

![map_lemming full animation reel](previews/map_lemming-all.gif)

idle → scurry ×5 → read → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/map_lemming-idle.gif) · 2 s · loop | [Scurry](previews/map_lemming-scurry.gif) · 0.4 s · loop |
|:---:|:---:|
| ![map_lemming idle](previews/map_lemming-idle.gif) | ![map_lemming scurry](previews/map_lemming-scurry.gif) |

| [Read](previews/map_lemming-read.gif) · 3.2 s · hold | [Hit](previews/map_lemming-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![map_lemming read](previews/map_lemming-read.gif) | ![map_lemming hit](previews/map_lemming-hit.gif) |

[Death](previews/map_lemming-death.gif) · 1.6 s · hold

![map_lemming death](previews/map_lemming-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Map Lemming front](previews/map_lemming-front.png) | ![Map Lemming back](previews/map_lemming-back.png) | ![Map Lemming left](previews/map_lemming-left.png) |
| Right | Top | Bottom |
| ![Map Lemming right](previews/map_lemming-right.png) | ![Map Lemming top](previews/map_lemming-top.png) | ![Map Lemming bottom](previews/map_lemming-bottom.png) |

## Artwork

| Editor texture | [32 px icon](map_lemming.png) |
| --- | --- |
| ![Map Lemming texture](previews/map_lemming-texture.png) | ![Map Lemming icon](previews/map_lemming-icon.png) |

Source files: [Geometry](RP/models/entity/map_lemming.geo.json), [Animation](RP/animations/map_lemming.animation.json), [Emissive texture](RP/textures/entity/map_lemming.png), [Behavior](BP/entities/map_lemming.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
