# Moon Gimbal

A moon lamp hung inside two gilt rings. It drifts along the colonnade and the rings keep its light level however hard the wind blows.

![Moon Gimbal 3d](previews/moon_gimbal-3d.png)

[Standalone add-on](moon_gimbal.mcaddon) · [Blockbench project](moon_gimbal.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:moon_gimbal ~ ~ ~`. This creature rig has 5 bones and 65 cubes. The entity has 18 health. It plays `level` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 19.9 s

![moon_gimbal full animation reel](previews/moon_gimbal-all.gif)

idle → drift → level → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/moon_gimbal-idle.gif) · 10 s · loop | [Drift](previews/moon_gimbal-drift.gif) · 2.4 s · loop |
|:---:|:---:|
| ![moon_gimbal idle](previews/moon_gimbal-idle.gif) | ![moon_gimbal drift](previews/moon_gimbal-drift.gif) |

| [Level](previews/moon_gimbal-level.gif) · 3.4 s · hold | [Hit](previews/moon_gimbal-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![moon_gimbal level](previews/moon_gimbal-level.gif) | ![moon_gimbal hit](previews/moon_gimbal-hit.gif) |

[Death](previews/moon_gimbal-death.gif) · 2.8 s · hold

![moon_gimbal death](previews/moon_gimbal-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Moon Gimbal front](previews/moon_gimbal-front.png) | ![Moon Gimbal back](previews/moon_gimbal-back.png) | ![Moon Gimbal left](previews/moon_gimbal-left.png) |
| Right | Top | Bottom |
| ![Moon Gimbal right](previews/moon_gimbal-right.png) | ![Moon Gimbal top](previews/moon_gimbal-top.png) | ![Moon Gimbal bottom](previews/moon_gimbal-bottom.png) |

## Artwork

| Editor texture | [32 px icon](moon_gimbal.png) |
| --- | --- |
| ![Moon Gimbal texture](previews/moon_gimbal-texture.png) | ![Moon Gimbal icon](previews/moon_gimbal-icon.png) |

[Geometry](RP/models/entity/moon_gimbal.geo.json) · [Animation](RP/animations/moon_gimbal.animation.json) · [Emissive texture](RP/textures/entity/moon_gimbal.png) · [Behavior](BP/entities/moon_gimbal.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
