# Vellum Hare

A walking courier listens for a chime with two long ears and presents a sealed almanac.

![Vellum Hare 3d](previews/vellum_hare-3d.png)

[Standalone add-on](vellum_hare.mcaddon) · [Blockbench project](vellum_hare.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:vellum_hare ~ ~ ~`. This rig has 27 bones and 45 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.85 s

![vellum_hare full animation reel](previews/vellum_hare-all.gif)

idle → walk ×4 → present → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/vellum_hare-idle.gif) · 4.8 s · loop | [Walk](previews/vellum_hare-walk.gif) · 0.7 s · loop |
|:---:|:---:|
| ![vellum_hare idle](previews/vellum_hare-idle.gif) | ![vellum_hare walk](previews/vellum_hare-walk.gif) |

| [Present](previews/vellum_hare-present.gif) · 2.6 s · hold | [Hit](previews/vellum_hare-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![vellum_hare present](previews/vellum_hare-present.gif) | ![vellum_hare hit](previews/vellum_hare-hit.gif) |

[Death](previews/vellum_hare-death.gif) · 2.3 s · hold

![vellum_hare death](previews/vellum_hare-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Vellum Hare front](previews/vellum_hare-front.png) | ![Vellum Hare back](previews/vellum_hare-back.png) | ![Vellum Hare left](previews/vellum_hare-left.png) |
| Right | Top | Bottom |
| ![Vellum Hare right](previews/vellum_hare-right.png) | ![Vellum Hare top](previews/vellum_hare-top.png) | ![Vellum Hare bottom](previews/vellum_hare-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](vellum_hare.png) |
| --- | --- |
| ![Vellum Hare texture](previews/vellum_hare-texture.png) | ![Vellum Hare icon](previews/vellum_hare-icon.png) |

[Geometry](RP/models/entity/vellum_hare.geo.json) · [Animation](RP/animations/vellum_hare.animation.json) · [Emissive texture](RP/textures/entity/vellum_hare.png) · [Behavior](BP/entities/vellum_hare.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
