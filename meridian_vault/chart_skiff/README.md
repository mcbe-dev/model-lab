# Chart Skiff

A survey hovercraft with a bellows skirt, a ducted stern fan and a drafting board over its window. It sights the vault walls through the theodolite on its fan duct, and a plotter arm draws what it finds.

![Chart Skiff 3d](previews/chart_skiff-3d.png)

[Standalone add-on](chart_skiff.mcaddon) · [Blockbench project](chart_skiff.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:chart_skiff ~ ~ ~`. This rig has 30 bones and 118 cubes.

Parts that turn without end keep one running angle in game: **fan** (360, 540, 720°/s). Every state only sets their speed, which eases to the new value, so no part jumps or winds back when the state changes. The editor clips hold the same turns as keyframes. The death clip winds each part down to a fixed rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.7 s

![chart_skiff full animation reel](previews/chart_skiff-all.gif)

idle → walk → survey → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/chart_skiff-idle.gif) · 4 s · loop | [Walk](previews/chart_skiff-walk.gif) · 2 s · loop |
|:---:|:---:|
| ![chart_skiff idle](previews/chart_skiff-idle.gif) | ![chart_skiff walk](previews/chart_skiff-walk.gif) |

| [Survey](previews/chart_skiff-survey.gif) · 3 s · hold | [Hit](previews/chart_skiff-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![chart_skiff survey](previews/chart_skiff-survey.gif) | ![chart_skiff hit](previews/chart_skiff-hit.gif) |

[Death](previews/chart_skiff-death.gif) · 2.4 s · hold

![chart_skiff death](previews/chart_skiff-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Chart Skiff front](previews/chart_skiff-front.png) | ![Chart Skiff back](previews/chart_skiff-back.png) | ![Chart Skiff left](previews/chart_skiff-left.png) |
| Right | Top | Bottom |
| ![Chart Skiff right](previews/chart_skiff-right.png) | ![Chart Skiff top](previews/chart_skiff-top.png) | ![Chart Skiff bottom](previews/chart_skiff-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](chart_skiff.png) |
| --- | --- |
| ![Chart Skiff texture](previews/chart_skiff-texture.png) | ![Chart Skiff icon](previews/chart_skiff-icon.png) |

[Geometry](RP/models/entity/chart_skiff.geo.json) · [Animation](RP/animations/chart_skiff.animation.json) · [Emissive texture](RP/textures/entity/chart_skiff.png) · [Behavior](BP/entities/chart_skiff.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
