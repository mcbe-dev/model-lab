# Cairn Malamute

A malamute hauls the marker stones and builds a cairn at every turn of the trail. It digs each one a proper footing first.

![Cairn Malamute 3d](previews/cairn_malamute-3d.png)

Download the [standalone add-on](cairn_malamute.mcaddon), open the [Blockbench project](cairn_malamute.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:cairn_malamute ~ ~ ~`. This creature rig has 39 bones and 64 cubes. The entity has 34 health. It plays `dig` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 16.1 s

![cairn_malamute full animation reel](previews/cairn_malamute-all.gif)

idle → walk ×2 → dig → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/cairn_malamute-idle.gif) · 4.4 s · loop | [Walk](previews/cairn_malamute-walk.gif) · 1.2 s · loop |
|:---:|:---:|
| ![cairn_malamute idle](previews/cairn_malamute-idle.gif) | ![cairn_malamute walk](previews/cairn_malamute-walk.gif) |

| [Dig](previews/cairn_malamute-dig.gif) · 5.6 s · hold | [Hit](previews/cairn_malamute-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![cairn_malamute dig](previews/cairn_malamute-dig.gif) | ![cairn_malamute hit](previews/cairn_malamute-hit.gif) |

[Death](previews/cairn_malamute-death.gif) · 2.4 s · hold

![cairn_malamute death](previews/cairn_malamute-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Cairn Malamute front](previews/cairn_malamute-front.png) | ![Cairn Malamute back](previews/cairn_malamute-back.png) | ![Cairn Malamute left](previews/cairn_malamute-left.png) |
| Right | Top | Bottom |
| ![Cairn Malamute right](previews/cairn_malamute-right.png) | ![Cairn Malamute top](previews/cairn_malamute-top.png) | ![Cairn Malamute bottom](previews/cairn_malamute-bottom.png) |

## Artwork

| Editor texture | [32 px icon](cairn_malamute.png) |
| --- | --- |
| ![Cairn Malamute texture](previews/cairn_malamute-texture.png) | ![Cairn Malamute icon](previews/cairn_malamute-icon.png) |

Source files: [Geometry](RP/models/entity/cairn_malamute.geo.json), [Animation](RP/animations/cairn_malamute.animation.json), [Emissive texture](RP/textures/entity/cairn_malamute.png), [Behavior](BP/entities/cairn_malamute.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
