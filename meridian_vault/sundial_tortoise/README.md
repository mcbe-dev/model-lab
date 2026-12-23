# Sundial Tortoise

A slow archivist whose shell is a working sundial. It turns the gnomon to follow the vault lamps.

![Sundial Tortoise 3d](previews/sundial_tortoise-3d.png)

[Standalone add-on](sundial_tortoise.mcaddon) · [Blockbench project](sundial_tortoise.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:sundial_tortoise ~ ~ ~`. This rig has 24 bones and 56 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.9 s

![sundial_tortoise full animation reel](previews/sundial_tortoise-all.gif)

idle → walk ×2 → bask → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/sundial_tortoise-idle.gif) · 4.8 s · loop | [Walk](previews/sundial_tortoise-walk.gif) · 1.6 s · loop |
|:---:|:---:|
| ![sundial_tortoise idle](previews/sundial_tortoise-idle.gif) | ![sundial_tortoise walk](previews/sundial_tortoise-walk.gif) |

| [Bask](previews/sundial_tortoise-bask.gif) · 3.2 s · hold | [Hit](previews/sundial_tortoise-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![sundial_tortoise bask](previews/sundial_tortoise-bask.gif) | ![sundial_tortoise hit](previews/sundial_tortoise-hit.gif) |

[Death](previews/sundial_tortoise-death.gif) · 2.4 s · hold

![sundial_tortoise death](previews/sundial_tortoise-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Sundial Tortoise front](previews/sundial_tortoise-front.png) | ![Sundial Tortoise back](previews/sundial_tortoise-back.png) | ![Sundial Tortoise left](previews/sundial_tortoise-left.png) |
| Right | Top | Bottom |
| ![Sundial Tortoise right](previews/sundial_tortoise-right.png) | ![Sundial Tortoise top](previews/sundial_tortoise-top.png) | ![Sundial Tortoise bottom](previews/sundial_tortoise-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](sundial_tortoise.png) |
| --- | --- |
| ![Sundial Tortoise texture](previews/sundial_tortoise-texture.png) | ![Sundial Tortoise icon](previews/sundial_tortoise-icon.png) |

[Geometry](RP/models/entity/sundial_tortoise.geo.json) · [Animation](RP/animations/sundial_tortoise.animation.json) · [Emissive texture](RP/textures/entity/sundial_tortoise.png) · [Behavior](BP/entities/sundial_tortoise.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
