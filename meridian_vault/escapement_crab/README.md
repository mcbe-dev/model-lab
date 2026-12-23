# Escapement Crab

A six-legged mechanic tests worn gear teeth with two hinged pincers. The movement on its back ticks with every step.

![Escapement Crab 3d](previews/escapement_crab-3d.png)

[Standalone add-on](escapement_crab.mcaddon) · [Blockbench project](escapement_crab.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:escapement_crab ~ ~ ~`. This rig has 37 bones and 95 cubes.

The **gear** turns continuously around the Y axis. The editor loops contain one full turn each. In Bedrock a persistent clock carries the angle through the gesture and hit response. Only the speed changes, from 37.5°/s at rest to 60°/s while moving and 75°/s during the gesture. During death it slows at a constant rate and stops after 1.4 s. The full reel uses the same clock across clip boundaries.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 21.8 s

![escapement_crab full animation reel](previews/escapement_crab-all.gif)

idle → walk → pinch → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/escapement_crab-idle.gif) · 9.6 s · loop | [Walk](previews/escapement_crab-walk.gif) · 6 s · loop |
|:---:|:---:|
| ![escapement_crab idle](previews/escapement_crab-idle.gif) | ![escapement_crab walk](previews/escapement_crab-walk.gif) |

| [Pinch](previews/escapement_crab-pinch.gif) · 2.4 s · hold | [Hit](previews/escapement_crab-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![escapement_crab pinch](previews/escapement_crab-pinch.gif) | ![escapement_crab hit](previews/escapement_crab-hit.gif) |

[Death](previews/escapement_crab-death.gif) · 2.4 s · hold

![escapement_crab death](previews/escapement_crab-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Escapement Crab front](previews/escapement_crab-front.png) | ![Escapement Crab back](previews/escapement_crab-back.png) | ![Escapement Crab left](previews/escapement_crab-left.png) |
| Right | Top | Bottom |
| ![Escapement Crab right](previews/escapement_crab-right.png) | ![Escapement Crab top](previews/escapement_crab-top.png) | ![Escapement Crab bottom](previews/escapement_crab-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](escapement_crab.png) |
| --- | --- |
| ![Escapement Crab texture](previews/escapement_crab-texture.png) | ![Escapement Crab icon](previews/escapement_crab-icon.png) |

[Geometry](RP/models/entity/escapement_crab.geo.json) · [Animation](RP/animations/escapement_crab.animation.json) · [Emissive texture](RP/textures/entity/escapement_crab.png) · [Behavior](BP/entities/escapement_crab.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
