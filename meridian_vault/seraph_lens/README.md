# Seraph Lens

Six feathered wings guard one great survey lens. The dial around its pupil measures the distance between stars. The pupil shifts and widens inside a turning dial. Two lids blink over the lens, and the six wings fold in front of it before they burst open.

![Seraph Lens 3d](previews/seraph_lens-3d.png)

[Standalone add-on](seraph_lens.mcaddon) · [Blockbench project](seraph_lens.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:seraph_lens ~ ~ ~`. This rig has 25 bones and 102 cubes.

The **reticle** turns continuously around the Z axis. The editor loops contain one full turn each. In Bedrock a persistent clock carries the angle through the gesture and hit response. Only the speed changes, from 37.5°/s at rest to 60°/s while moving and 75°/s during the gesture. During death it slows at a constant rate and stops after 1.4 s. The full reel uses the same clock across clip boundaries.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 22.2 s

![seraph_lens full animation reel](previews/seraph_lens-all.gif)

idle → walk → unseal → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/seraph_lens-idle.gif) · 9.6 s · loop | [Walk](previews/seraph_lens-walk.gif) · 6 s · loop |
|:---:|:---:|
| ![seraph_lens idle](previews/seraph_lens-idle.gif) | ![seraph_lens walk](previews/seraph_lens-walk.gif) |

| [Unseal](previews/seraph_lens-unseal.gif) · 2.8 s · hold | [Hit](previews/seraph_lens-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![seraph_lens unseal](previews/seraph_lens-unseal.gif) | ![seraph_lens hit](previews/seraph_lens-hit.gif) |

[Death](previews/seraph_lens-death.gif) · 2.4 s · hold

![seraph_lens death](previews/seraph_lens-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Seraph Lens front](previews/seraph_lens-front.png) | ![Seraph Lens back](previews/seraph_lens-back.png) | ![Seraph Lens left](previews/seraph_lens-left.png) |
| Right | Top | Bottom |
| ![Seraph Lens right](previews/seraph_lens-right.png) | ![Seraph Lens top](previews/seraph_lens-top.png) | ![Seraph Lens bottom](previews/seraph_lens-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](seraph_lens.png) |
| --- | --- |
| ![Seraph Lens texture](previews/seraph_lens-texture.png) | ![Seraph Lens icon](previews/seraph_lens-icon.png) |

[Geometry](RP/models/entity/seraph_lens.geo.json) · [Animation](RP/animations/seraph_lens.animation.json) · [Emissive texture](RP/textures/entity/seraph_lens.png) · [Behavior](BP/entities/seraph_lens.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
