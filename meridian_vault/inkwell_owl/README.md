# Inkwell Owl

A night clerk in brass spectacles. It swivels its head to read two shelves at once.

![Inkwell Owl 3d](previews/inkwell_owl-3d.png)

[Standalone add-on](inkwell_owl.mcaddon) · [Blockbench project](inkwell_owl.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:inkwell_owl ~ ~ ~`. This rig has 26 bones and 58 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.3 s

![inkwell_owl full animation reel](previews/inkwell_owl-all.gif)

idle → walk ×3 → swivel → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/inkwell_owl-idle.gif) · 4.4 s · loop | [Walk](previews/inkwell_owl-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![inkwell_owl idle](previews/inkwell_owl-idle.gif) | ![inkwell_owl walk](previews/inkwell_owl-walk.gif) |

| [Swivel](previews/inkwell_owl-swivel.gif) · 2.8 s · hold | [Hit](previews/inkwell_owl-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![inkwell_owl swivel](previews/inkwell_owl-swivel.gif) | ![inkwell_owl hit](previews/inkwell_owl-hit.gif) |

[Death](previews/inkwell_owl-death.gif) · 2.4 s · hold

![inkwell_owl death](previews/inkwell_owl-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Inkwell Owl front](previews/inkwell_owl-front.png) | ![Inkwell Owl back](previews/inkwell_owl-back.png) | ![Inkwell Owl left](previews/inkwell_owl-left.png) |
| Right | Top | Bottom |
| ![Inkwell Owl right](previews/inkwell_owl-right.png) | ![Inkwell Owl top](previews/inkwell_owl-top.png) | ![Inkwell Owl bottom](previews/inkwell_owl-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](inkwell_owl.png) |
| --- | --- |
| ![Inkwell Owl texture](previews/inkwell_owl-texture.png) | ![Inkwell Owl icon](previews/inkwell_owl-icon.png) |

[Geometry](RP/models/entity/inkwell_owl.geo.json) · [Animation](RP/animations/inkwell_owl.animation.json) · [Emissive texture](RP/textures/entity/inkwell_owl.png) · [Behavior](BP/entities/inkwell_owl.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
