# Orrery Hound

The vault hound carries a tiny planet on its tail and howls whenever a star returns to its chart.

![Orrery Hound 3d](previews/orrery_hound-3d.png)

[Standalone add-on](orrery_hound.mcaddon) · [Blockbench project](orrery_hound.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:orrery_hound ~ ~ ~`. This rig has 10 bones and 23 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.5 s

![orrery_hound full animation reel](previews/orrery_hound-all.gif)

idle → walk ×3 → howl → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/orrery_hound-idle.gif) · 3.2 s · loop | [Walk](previews/orrery_hound-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![orrery_hound idle](previews/orrery_hound-idle.gif) | ![orrery_hound walk](previews/orrery_hound-walk.gif) |

| [Howl](previews/orrery_hound-howl.gif) · 2.4 s · hold | [Hit](previews/orrery_hound-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![orrery_hound howl](previews/orrery_hound-howl.gif) | ![orrery_hound hit](previews/orrery_hound-hit.gif) |

[Death](previews/orrery_hound-death.gif) · 2.2 s · hold

![orrery_hound death](previews/orrery_hound-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Orrery Hound front](previews/orrery_hound-front.png) | ![Orrery Hound back](previews/orrery_hound-back.png) | ![Orrery Hound left](previews/orrery_hound-left.png) |
| Right | Top | Bottom |
| ![Orrery Hound right](previews/orrery_hound-right.png) | ![Orrery Hound top](previews/orrery_hound-top.png) | ![Orrery Hound bottom](previews/orrery_hound-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](orrery_hound.png) |
| --- | --- |
| ![Orrery Hound texture](previews/orrery_hound-texture.png) | ![Orrery Hound icon](previews/orrery_hound-icon.png) |

[Geometry](RP/models/entity/orrery_hound.geo.json) · [Animation](RP/animations/orrery_hound.animation.json) · [Emissive texture](RP/textures/entity/orrery_hound.png) · [Behavior](BP/entities/orrery_hound.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
