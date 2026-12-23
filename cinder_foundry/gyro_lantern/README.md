# Gyro Lantern

A lantern stove hung inside two spinning rings. It drifts above the night shift and the rings keep the flame level whatever it bumps into.

![Gyro Lantern 3d](previews/gyro_lantern-3d.png)

[Standalone add-on](gyro_lantern.mcaddon) · [Blockbench project](gyro_lantern.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:gyro_lantern ~ ~ ~`. This creature rig has 7 bones and 49 cubes. The entity has 18 health. It plays `level` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.3 s

![gyro_lantern full animation reel](previews/gyro_lantern-all.gif)

idle → drift → level → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/gyro_lantern-idle.gif) · 4 s · loop | [Drift](previews/gyro_lantern-drift.gif) · 2 s · loop |
|:---:|:---:|
| ![gyro_lantern idle](previews/gyro_lantern-idle.gif) | ![gyro_lantern drift](previews/gyro_lantern-drift.gif) |

| [Level](previews/gyro_lantern-level.gif) · 3 s · hold | [Hit](previews/gyro_lantern-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![gyro_lantern level](previews/gyro_lantern-level.gif) | ![gyro_lantern hit](previews/gyro_lantern-hit.gif) |

[Death](previews/gyro_lantern-death.gif) · 2 s · hold

![gyro_lantern death](previews/gyro_lantern-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Gyro Lantern front](previews/gyro_lantern-front.png) | ![Gyro Lantern back](previews/gyro_lantern-back.png) | ![Gyro Lantern left](previews/gyro_lantern-left.png) |
| Right | Top | Bottom |
| ![Gyro Lantern right](previews/gyro_lantern-right.png) | ![Gyro Lantern top](previews/gyro_lantern-top.png) | ![Gyro Lantern bottom](previews/gyro_lantern-bottom.png) |

## Artwork

| Editor texture | [32 px icon](gyro_lantern.png) |
| --- | --- |
| ![Gyro Lantern texture](previews/gyro_lantern-texture.png) | ![Gyro Lantern icon](previews/gyro_lantern-icon.png) |

[Geometry](RP/models/entity/gyro_lantern.geo.json) · [Animation](RP/animations/gyro_lantern.animation.json) · [Emissive texture](RP/textures/entity/gyro_lantern.png) · [Behavior](BP/entities/gyro_lantern.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
