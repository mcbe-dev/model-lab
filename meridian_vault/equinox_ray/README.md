# Equinox Ray

A sky ray sweeps dust from the star charts with articulated porcelain fins. Its tail marks true north.

![Equinox Ray 3d](previews/equinox_ray-3d.png)

[Standalone add-on](equinox_ray.mcaddon) · [Blockbench project](equinox_ray.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:equinox_ray ~ ~ ~`. This rig has 22 bones and 64 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 15 s

![equinox_ray full animation reel](previews/equinox_ray-all.gif)

idle → walk ×2 → bank → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/equinox_ray-idle.gif) · 4.8 s · loop | [Walk](previews/equinox_ray-walk.gif) · 1.6 s · loop |
|:---:|:---:|
| ![equinox_ray idle](previews/equinox_ray-idle.gif) | ![equinox_ray walk](previews/equinox_ray-walk.gif) |

| [Bank](previews/equinox_ray-bank.gif) · 3.2 s · hold | [Hit](previews/equinox_ray-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![equinox_ray bank](previews/equinox_ray-bank.gif) | ![equinox_ray hit](previews/equinox_ray-hit.gif) |

[Death](previews/equinox_ray-death.gif) · 2.4 s · hold

![equinox_ray death](previews/equinox_ray-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Equinox Ray front](previews/equinox_ray-front.png) | ![Equinox Ray back](previews/equinox_ray-back.png) | ![Equinox Ray left](previews/equinox_ray-left.png) |
| Right | Top | Bottom |
| ![Equinox Ray right](previews/equinox_ray-right.png) | ![Equinox Ray top](previews/equinox_ray-top.png) | ![Equinox Ray bottom](previews/equinox_ray-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](equinox_ray.png) |
| --- | --- |
| ![Equinox Ray texture](previews/equinox_ray-texture.png) | ![Equinox Ray icon](previews/equinox_ray-icon.png) |

[Geometry](RP/models/entity/equinox_ray.geo.json) · [Animation](RP/animations/equinox_ray.animation.json) · [Emissive texture](RP/textures/entity/equinox_ray.png) · [Behavior](BP/entities/equinox_ray.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
