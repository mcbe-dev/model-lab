# Aeon Spindle

The spindle inverts an ivory hourglass inside a revolving brass gimbal to reclaim the missing minute. The hourglass advances half a turn at each inversion. All four states read the same angle, so recovery never winds it backward. The sand reads that angle too: it runs out of whichever bulb is above and gathers in the one below until the next inversion.

![Aeon Spindle 3d](previews/aeon_spindle-3d.png)

[Standalone add-on](aeon_spindle.mcaddon) · [Blockbench project](aeon_spindle.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:aeon_spindle ~ ~ ~`. This rig has 21 bones and 94 cubes.

The **gimbal** turns continuously around the Z axis. The editor loops contain one full turn each. In Bedrock a persistent clock carries the angle through the gesture and hit response. Only the speed changes, from 37.5°/s at rest to 60°/s while moving and 75°/s during the gesture. During death it slows at a constant rate and stops after 1.4 s. The full reel uses the same clock across clip boundaries.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 21 s

![aeon_spindle full animation reel](previews/aeon_spindle-all.gif)

idle → walk → invert → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/aeon_spindle-idle.gif) · 9.6 s · loop | [Walk](previews/aeon_spindle-walk.gif) · 6 s · loop |
|:---:|:---:|
| ![aeon_spindle idle](previews/aeon_spindle-idle.gif) | ![aeon_spindle walk](previews/aeon_spindle-walk.gif) |

| [Invert](previews/aeon_spindle-invert.gif) · 1.6 s · hold | [Hit](previews/aeon_spindle-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![aeon_spindle invert](previews/aeon_spindle-invert.gif) | ![aeon_spindle hit](previews/aeon_spindle-hit.gif) |

[Death](previews/aeon_spindle-death.gif) · 2.4 s · hold

![aeon_spindle death](previews/aeon_spindle-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Aeon Spindle front](previews/aeon_spindle-front.png) | ![Aeon Spindle back](previews/aeon_spindle-back.png) | ![Aeon Spindle left](previews/aeon_spindle-left.png) |
| Right | Top | Bottom |
| ![Aeon Spindle right](previews/aeon_spindle-right.png) | ![Aeon Spindle top](previews/aeon_spindle-top.png) | ![Aeon Spindle bottom](previews/aeon_spindle-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](aeon_spindle.png) |
| --- | --- |
| ![Aeon Spindle texture](previews/aeon_spindle-texture.png) | ![Aeon Spindle icon](previews/aeon_spindle-icon.png) |

[Geometry](RP/models/entity/aeon_spindle.geo.json) · [Animation](RP/animations/aeon_spindle.animation.json) · [Emissive texture](RP/textures/entity/aeon_spindle.png) · [Behavior](BP/entities/aeon_spindle.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
