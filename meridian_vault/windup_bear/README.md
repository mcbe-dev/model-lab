# Windup Bear

A wind-up bear cub with a brass key in its back. It marches in place to wind itself whenever the key runs down.

![Windup Bear 3d](previews/windup_bear-3d.png)

[Standalone add-on](windup_bear.mcaddon) · [Blockbench project](windup_bear.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:windup_bear ~ ~ ~`. This rig has 14 bones and 52 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.6 s

![windup_bear full animation reel](previews/windup_bear-all.gif)

idle → walk ×2 → wind → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/windup_bear-idle.gif) · 4.5 s · loop | [Walk](previews/windup_bear-walk.gif) · 1.6 s · loop |
|:---:|:---:|
| ![windup_bear idle](previews/windup_bear-idle.gif) | ![windup_bear walk](previews/windup_bear-walk.gif) |

| [Wind](previews/windup_bear-wind.gif) · 3.2 s · hold | [Hit](previews/windup_bear-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![windup_bear wind](previews/windup_bear-wind.gif) | ![windup_bear hit](previews/windup_bear-hit.gif) |

[Death](previews/windup_bear-death.gif) · 2.4 s · hold

![windup_bear death](previews/windup_bear-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Windup Bear front](previews/windup_bear-front.png) | ![Windup Bear back](previews/windup_bear-back.png) | ![Windup Bear left](previews/windup_bear-left.png) |
| Right | Top | Bottom |
| ![Windup Bear right](previews/windup_bear-right.png) | ![Windup Bear top](previews/windup_bear-top.png) | ![Windup Bear bottom](previews/windup_bear-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](windup_bear.png) |
| --- | --- |
| ![Windup Bear texture](previews/windup_bear-texture.png) | ![Windup Bear icon](previews/windup_bear-icon.png) |

[Geometry](RP/models/entity/windup_bear.geo.json) · [Animation](RP/animations/windup_bear.animation.json) · [Emissive texture](RP/textures/entity/windup_bear.png) · [Behavior](BP/entities/windup_bear.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
