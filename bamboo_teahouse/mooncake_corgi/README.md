# Mooncake Corgi

A corgi who delivers mooncakes during the harvest festival. The gift box on its back is tied with gold ribbon, and one cake always rides on top as a sample.

![Mooncake Corgi 3d](previews/mooncake_corgi-3d.png)

[Standalone add-on](mooncake_corgi.mcaddon) · [Blockbench project](mooncake_corgi.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:mooncake_corgi ~ ~ ~`. This creature rig has 11 bones and 23 cubes. The entity has 16 health. It plays `beg` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.3 s

![mooncake_corgi full animation reel](previews/mooncake_corgi-all.gif)

idle → walk ×4 → beg → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/mooncake_corgi-idle.gif) · 3.4 s · loop | [Walk](previews/mooncake_corgi-walk.gif) · 0.6 s · loop |
|:---:|:---:|
| ![mooncake_corgi idle](previews/mooncake_corgi-idle.gif) | ![mooncake_corgi walk](previews/mooncake_corgi-walk.gif) |

| [Beg](previews/mooncake_corgi-beg.gif) · 3 s · hold | [Hit](previews/mooncake_corgi-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![mooncake_corgi beg](previews/mooncake_corgi-beg.gif) | ![mooncake_corgi hit](previews/mooncake_corgi-hit.gif) |

[Death](previews/mooncake_corgi-death.gif) · 2.2 s · hold

![mooncake_corgi death](previews/mooncake_corgi-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Mooncake Corgi front](previews/mooncake_corgi-front.png) | ![Mooncake Corgi back](previews/mooncake_corgi-back.png) | ![Mooncake Corgi left](previews/mooncake_corgi-left.png) |
| Right | Top | Bottom |
| ![Mooncake Corgi right](previews/mooncake_corgi-right.png) | ![Mooncake Corgi top](previews/mooncake_corgi-top.png) | ![Mooncake Corgi bottom](previews/mooncake_corgi-bottom.png) |

## Artwork

| Editor texture | [32 px icon](mooncake_corgi.png) |
| --- | --- |
| ![Mooncake Corgi texture](previews/mooncake_corgi-texture.png) | ![Mooncake Corgi icon](previews/mooncake_corgi-icon.png) |

[Geometry](RP/models/entity/mooncake_corgi.geo.json) · [Animation](RP/animations/mooncake_corgi.animation.json) · [Emissive texture](RP/textures/entity/mooncake_corgi.png) · [Behavior](BP/entities/mooncake_corgi.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
