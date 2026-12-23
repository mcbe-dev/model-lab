# Goggle Lynx

A lynx in brass snow goggles watches the ridges for the caravan. It pushes the goggles up to wash its face and never quite gets them back.

![Goggle Lynx 3d](previews/goggle_lynx-3d.png)

Download the [standalone add-on](goggle_lynx.mcaddon), open the [Blockbench project](goggle_lynx.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:goggle_lynx ~ ~ ~`. This creature rig has 33 bones and 61 cubes. The entity has 22 health. It plays `groom` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 16.3 s

![goggle_lynx full animation reel](previews/goggle_lynx-all.gif)

idle → walk ×2 → groom → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/goggle_lynx-idle.gif) · 4.4 s · loop | [Walk](previews/goggle_lynx-walk.gif) · 1.3 s · loop |
|:---:|:---:|
| ![goggle_lynx idle](previews/goggle_lynx-idle.gif) | ![goggle_lynx walk](previews/goggle_lynx-walk.gif) |

| [Groom](previews/goggle_lynx-groom.gif) · 5.6 s · hold | [Hit](previews/goggle_lynx-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![goggle_lynx groom](previews/goggle_lynx-groom.gif) | ![goggle_lynx hit](previews/goggle_lynx-hit.gif) |

[Death](previews/goggle_lynx-death.gif) · 2.4 s · hold

![goggle_lynx death](previews/goggle_lynx-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Goggle Lynx front](previews/goggle_lynx-front.png) | ![Goggle Lynx back](previews/goggle_lynx-back.png) | ![Goggle Lynx left](previews/goggle_lynx-left.png) |
| Right | Top | Bottom |
| ![Goggle Lynx right](previews/goggle_lynx-right.png) | ![Goggle Lynx top](previews/goggle_lynx-top.png) | ![Goggle Lynx bottom](previews/goggle_lynx-bottom.png) |

## Artwork

| Editor texture | [32 px icon](goggle_lynx.png) |
| --- | --- |
| ![Goggle Lynx texture](previews/goggle_lynx-texture.png) | ![Goggle Lynx icon](previews/goggle_lynx-icon.png) |

Source files: [Geometry](RP/models/entity/goggle_lynx.geo.json), [Animation](RP/animations/goggle_lynx.animation.json), [Emissive texture](RP/textures/entity/goggle_lynx.png), [Behavior](BP/entities/goggle_lynx.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
