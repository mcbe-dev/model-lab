# Fan Skiff

A furnace raft that rides a cushion of its own hot air. The big fan at the stern pushes it across the slag pools faster than anything with feet.

![Fan Skiff 3d](previews/fan_skiff-3d.png)

[Standalone add-on](fan_skiff.mcaddon) · [Blockbench project](fan_skiff.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:fan_skiff ~ ~ ~`. This creature rig has 16 bones and 69 cubes. The entity has 26 health. It plays `swerve` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.7 s

![fan_skiff full animation reel](previews/fan_skiff-all.gif)

idle → glide ×3 → swerve → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/fan_skiff-idle.gif) · 2 s · loop | [Glide](previews/fan_skiff-glide.gif) · 1 s · loop |
|:---:|:---:|
| ![fan_skiff idle](previews/fan_skiff-idle.gif) | ![fan_skiff glide](previews/fan_skiff-glide.gif) |

| [Swerve](previews/fan_skiff-swerve.gif) · 2.4 s · hold | [Hit](previews/fan_skiff-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![fan_skiff swerve](previews/fan_skiff-swerve.gif) | ![fan_skiff hit](previews/fan_skiff-hit.gif) |

[Death](previews/fan_skiff-death.gif) · 2 s · hold

![fan_skiff death](previews/fan_skiff-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Fan Skiff front](previews/fan_skiff-front.png) | ![Fan Skiff back](previews/fan_skiff-back.png) | ![Fan Skiff left](previews/fan_skiff-left.png) |
| Right | Top | Bottom |
| ![Fan Skiff right](previews/fan_skiff-right.png) | ![Fan Skiff top](previews/fan_skiff-top.png) | ![Fan Skiff bottom](previews/fan_skiff-bottom.png) |

## Artwork

| Editor texture | [32 px icon](fan_skiff.png) |
| --- | --- |
| ![Fan Skiff texture](previews/fan_skiff-texture.png) | ![Fan Skiff icon](previews/fan_skiff-icon.png) |

[Geometry](RP/models/entity/fan_skiff.geo.json) · [Animation](RP/animations/fan_skiff.animation.json) · [Emissive texture](RP/textures/entity/fan_skiff.png) · [Behavior](BP/entities/fan_skiff.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
