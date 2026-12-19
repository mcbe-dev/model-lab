# Homing Pigeon

A pigeon flies the same route between two islands every day. It brings the reply back in a brass tube on its ankle.

![Homing Pigeon 3d](previews/homing_pigeon-3d.png)

[Standalone add-on](homing_pigeon.mcaddon) · [Blockbench project](homing_pigeon.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:homing_pigeon ~ ~ ~`. This creature rig has 7 bones and 26 cubes. The entity has 8 health. It plays `coo` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.1 s

![homing_pigeon full animation reel](previews/homing_pigeon-all.gif)

idle → walk ×4 → coo → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/homing_pigeon-idle.gif) · 2.4 s · loop | [Walk](previews/homing_pigeon-walk.gif) · 0.6 s · loop |
|:---:|:---:|
| ![homing_pigeon idle](previews/homing_pigeon-idle.gif) | ![homing_pigeon walk](previews/homing_pigeon-walk.gif) |

| [Coo](previews/homing_pigeon-coo.gif) · 2.4 s · hold | [Hit](previews/homing_pigeon-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![homing_pigeon coo](previews/homing_pigeon-coo.gif) | ![homing_pigeon hit](previews/homing_pigeon-hit.gif) |

[Death](previews/homing_pigeon-death.gif) · 1.6 s · hold

![homing_pigeon death](previews/homing_pigeon-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Homing Pigeon front](previews/homing_pigeon-front.png) | ![Homing Pigeon back](previews/homing_pigeon-back.png) | ![Homing Pigeon left](previews/homing_pigeon-left.png) |
| Right | Top | Bottom |
| ![Homing Pigeon right](previews/homing_pigeon-right.png) | ![Homing Pigeon top](previews/homing_pigeon-top.png) | ![Homing Pigeon bottom](previews/homing_pigeon-bottom.png) |

## Artwork

| Editor texture | [32 px icon](homing_pigeon.png) |
| --- | --- |
| ![Homing Pigeon texture](previews/homing_pigeon-texture.png) | ![Homing Pigeon icon](previews/homing_pigeon-icon.png) |

[Geometry](RP/models/entity/homing_pigeon.geo.json) · [Animation](RP/animations/homing_pigeon.animation.json) · [Emissive texture](RP/textures/entity/homing_pigeon.png) · [Behavior](BP/entities/homing_pigeon.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
