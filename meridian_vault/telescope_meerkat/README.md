# Telescope Meerkat

A meerkat lookout with a brass telescope strapped to its back. It stands tall and draws the tube out to watch the dark aisles.

![Telescope Meerkat 3d](previews/telescope_meerkat-3d.png)

[Standalone add-on](telescope_meerkat.mcaddon) · [Blockbench project](telescope_meerkat.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:telescope_meerkat ~ ~ ~`. This rig has 32 bones and 43 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.8 s

![telescope_meerkat full animation reel](previews/telescope_meerkat-all.gif)

idle → walk ×5 → lookout → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/telescope_meerkat-idle.gif) · 4.4 s · loop | [Walk](previews/telescope_meerkat-walk.gif) · 0.5 s · loop |
|:---:|:---:|
| ![telescope_meerkat idle](previews/telescope_meerkat-idle.gif) | ![telescope_meerkat walk](previews/telescope_meerkat-walk.gif) |

| [Lookout](previews/telescope_meerkat-lookout.gif) · 3.2 s · hold | [Hit](previews/telescope_meerkat-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![telescope_meerkat lookout](previews/telescope_meerkat-lookout.gif) | ![telescope_meerkat hit](previews/telescope_meerkat-hit.gif) |

[Death](previews/telescope_meerkat-death.gif) · 2.4 s · hold

![telescope_meerkat death](previews/telescope_meerkat-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Telescope Meerkat front](previews/telescope_meerkat-front.png) | ![Telescope Meerkat back](previews/telescope_meerkat-back.png) | ![Telescope Meerkat left](previews/telescope_meerkat-left.png) |
| Right | Top | Bottom |
| ![Telescope Meerkat right](previews/telescope_meerkat-right.png) | ![Telescope Meerkat top](previews/telescope_meerkat-top.png) | ![Telescope Meerkat bottom](previews/telescope_meerkat-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](telescope_meerkat.png) |
| --- | --- |
| ![Telescope Meerkat texture](previews/telescope_meerkat-texture.png) | ![Telescope Meerkat icon](previews/telescope_meerkat-icon.png) |

[Geometry](RP/models/entity/telescope_meerkat.geo.json) · [Animation](RP/animations/telescope_meerkat.animation.json) · [Emissive texture](RP/textures/entity/telescope_meerkat.png) · [Behavior](BP/entities/telescope_meerkat.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
