# Fan Sampan

A river sampan that left the water for the courtyard. The stove in its cabin heats a cushion of steam under the hull, and the bamboo fan at the stern pushes it between the tables.

![Fan Sampan 3d](previews/fan_sampan-3d.png)

[Standalone add-on](fan_sampan.mcaddon) · [Blockbench project](fan_sampan.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:fan_sampan ~ ~ ~`. This creature rig has 6 bones and 26 cubes. The entity has 26 health. It plays `swerve` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.7 s

![fan_sampan full animation reel](previews/fan_sampan-all.gif)

idle → glide ×3 → swerve → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/fan_sampan-idle.gif) · 2 s · loop | [Glide](previews/fan_sampan-glide.gif) · 1 s · loop |
|:---:|:---:|
| ![fan_sampan idle](previews/fan_sampan-idle.gif) | ![fan_sampan glide](previews/fan_sampan-glide.gif) |

| [Swerve](previews/fan_sampan-swerve.gif) · 2.4 s · hold | [Hit](previews/fan_sampan-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![fan_sampan swerve](previews/fan_sampan-swerve.gif) | ![fan_sampan hit](previews/fan_sampan-hit.gif) |

[Death](previews/fan_sampan-death.gif) · 2 s · hold

![fan_sampan death](previews/fan_sampan-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Fan Sampan front](previews/fan_sampan-front.png) | ![Fan Sampan back](previews/fan_sampan-back.png) | ![Fan Sampan left](previews/fan_sampan-left.png) |
| Right | Top | Bottom |
| ![Fan Sampan right](previews/fan_sampan-right.png) | ![Fan Sampan top](previews/fan_sampan-top.png) | ![Fan Sampan bottom](previews/fan_sampan-bottom.png) |

## Artwork

| Editor texture | [32 px icon](fan_sampan.png) |
| --- | --- |
| ![Fan Sampan texture](previews/fan_sampan-texture.png) | ![Fan Sampan icon](previews/fan_sampan-icon.png) |

[Geometry](RP/models/entity/fan_sampan.geo.json) · [Animation](RP/animations/fan_sampan.animation.json) · [Emissive texture](RP/textures/entity/fan_sampan.png) · [Behavior](BP/entities/fan_sampan.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
