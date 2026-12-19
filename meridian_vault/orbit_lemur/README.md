# Orbit Lemur

A grey lemur whose tail carries three brass orbit rings. It sits up to greet the morning lamps with its arms open.

![Orbit Lemur 3d](previews/orbit_lemur-3d.png)

[Standalone add-on](orbit_lemur.mcaddon) · [Blockbench project](orbit_lemur.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:orbit_lemur ~ ~ ~`. This rig has 11 bones and 20 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.3 s

![orbit_lemur full animation reel](previews/orbit_lemur-all.gif)

idle → walk ×3 → salute → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/orbit_lemur-idle.gif) · 3.6 s · loop | [Walk](previews/orbit_lemur-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![orbit_lemur idle](previews/orbit_lemur-idle.gif) | ![orbit_lemur walk](previews/orbit_lemur-walk.gif) |

| [Salute](previews/orbit_lemur-salute.gif) · 2.8 s · hold | [Hit](previews/orbit_lemur-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![orbit_lemur salute](previews/orbit_lemur-salute.gif) | ![orbit_lemur hit](previews/orbit_lemur-hit.gif) |

[Death](previews/orbit_lemur-death.gif) · 2.2 s · hold

![orbit_lemur death](previews/orbit_lemur-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Orbit Lemur front](previews/orbit_lemur-front.png) | ![Orbit Lemur back](previews/orbit_lemur-back.png) | ![Orbit Lemur left](previews/orbit_lemur-left.png) |
| Right | Top | Bottom |
| ![Orbit Lemur right](previews/orbit_lemur-right.png) | ![Orbit Lemur top](previews/orbit_lemur-top.png) | ![Orbit Lemur bottom](previews/orbit_lemur-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](orbit_lemur.png) |
| --- | --- |
| ![Orbit Lemur texture](previews/orbit_lemur-texture.png) | ![Orbit Lemur icon](previews/orbit_lemur-icon.png) |

[Geometry](RP/models/entity/orbit_lemur.geo.json) · [Animation](RP/animations/orbit_lemur.animation.json) · [Emissive texture](RP/textures/entity/orbit_lemur.png) · [Behavior](BP/entities/orbit_lemur.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
