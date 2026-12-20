# Chart Skiff

A hover raft with a stern fan and a chart table on deck. It drifts along the map galleries and turns slowly to take its bearings.

![Chart Skiff 3d](previews/chart_skiff-3d.png)

[Standalone add-on](chart_skiff.mcaddon) · [Blockbench project](chart_skiff.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:chart_skiff ~ ~ ~`. This rig has 7 bones and 31 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.3 s

![chart_skiff full animation reel](previews/chart_skiff-all.gif)

idle → walk ×3 → survey → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/chart_skiff-idle.gif) · 2 s · loop | [Walk](previews/chart_skiff-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![chart_skiff idle](previews/chart_skiff-idle.gif) | ![chart_skiff walk](previews/chart_skiff-walk.gif) |

| [Survey](previews/chart_skiff-survey.gif) · 3 s · hold | [Hit](previews/chart_skiff-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![chart_skiff survey](previews/chart_skiff-survey.gif) | ![chart_skiff hit](previews/chart_skiff-hit.gif) |

[Death](previews/chart_skiff-death.gif) · 2 s · hold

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
