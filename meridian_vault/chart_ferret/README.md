# Chart Ferret

A ferret courier that carries rolled star charts across the stacks. It sits up to unroll one for anyone who asks.

![Chart Ferret 3d](previews/chart_ferret-3d.png)

[Standalone add-on](chart_ferret.mcaddon) · [Blockbench project](chart_ferret.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:chart_ferret ~ ~ ~`. This rig has 34 bones and 42 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.1 s

![chart_ferret full animation reel](previews/chart_ferret-all.gif)

idle → walk ×4 → unroll → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/chart_ferret-idle.gif) · 4.5 s · loop | [Walk](previews/chart_ferret-walk.gif) · 0.7 s · loop |
|:---:|:---:|
| ![chart_ferret idle](previews/chart_ferret-idle.gif) | ![chart_ferret walk](previews/chart_ferret-walk.gif) |

| [Unroll](previews/chart_ferret-unroll.gif) · 3.2 s · hold | [Hit](previews/chart_ferret-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![chart_ferret unroll](previews/chart_ferret-unroll.gif) | ![chart_ferret hit](previews/chart_ferret-hit.gif) |

[Death](previews/chart_ferret-death.gif) · 2.3 s · hold

![chart_ferret death](previews/chart_ferret-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Chart Ferret front](previews/chart_ferret-front.png) | ![Chart Ferret back](previews/chart_ferret-back.png) | ![Chart Ferret left](previews/chart_ferret-left.png) |
| Right | Top | Bottom |
| ![Chart Ferret right](previews/chart_ferret-right.png) | ![Chart Ferret top](previews/chart_ferret-top.png) | ![Chart Ferret bottom](previews/chart_ferret-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](chart_ferret.png) |
| --- | --- |
| ![Chart Ferret texture](previews/chart_ferret-texture.png) | ![Chart Ferret icon](previews/chart_ferret-icon.png) |

[Geometry](RP/models/entity/chart_ferret.geo.json) · [Animation](RP/animations/chart_ferret.animation.json) · [Emissive texture](RP/textures/entity/chart_ferret.png) · [Behavior](BP/entities/chart_ferret.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
