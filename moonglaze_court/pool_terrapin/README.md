# Pool Terrapin

A terrapin wearing an upturned rice bowl for a shell. It suns itself on the pool rim and keeps a lotus growing from the foot of the bowl.

![Pool Terrapin 3d](previews/pool_terrapin-3d.png)

[Standalone add-on](pool_terrapin.mcaddon) · [Blockbench project](pool_terrapin.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:pool_terrapin ~ ~ ~`. This creature rig has 21 bones and 73 cubes. The entity has 20 health. It plays `tuck` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.7 s

![pool_terrapin full animation reel](previews/pool_terrapin-all.gif)

idle → walk ×2 → tuck → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/pool_terrapin-idle.gif) · 4 s · loop | [Walk](previews/pool_terrapin-walk.gif) · 1.6 s · loop |
|:---:|:---:|
| ![pool_terrapin idle](previews/pool_terrapin-idle.gif) | ![pool_terrapin walk](previews/pool_terrapin-walk.gif) |

| [Tuck](previews/pool_terrapin-tuck.gif) · 3 s · hold | [Hit](previews/pool_terrapin-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![pool_terrapin tuck](previews/pool_terrapin-tuck.gif) | ![pool_terrapin hit](previews/pool_terrapin-hit.gif) |

[Death](previews/pool_terrapin-death.gif) · 2.2 s · hold

![pool_terrapin death](previews/pool_terrapin-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Pool Terrapin front](previews/pool_terrapin-front.png) | ![Pool Terrapin back](previews/pool_terrapin-back.png) | ![Pool Terrapin left](previews/pool_terrapin-left.png) |
| Right | Top | Bottom |
| ![Pool Terrapin right](previews/pool_terrapin-right.png) | ![Pool Terrapin top](previews/pool_terrapin-top.png) | ![Pool Terrapin bottom](previews/pool_terrapin-bottom.png) |

## Artwork

| Editor texture | [32 px icon](pool_terrapin.png) |
| --- | --- |
| ![Pool Terrapin texture](previews/pool_terrapin-texture.png) | ![Pool Terrapin icon](previews/pool_terrapin-icon.png) |

[Geometry](RP/models/entity/pool_terrapin.geo.json) · [Animation](RP/animations/pool_terrapin.animation.json) · [Emissive texture](RP/textures/entity/pool_terrapin.png) · [Behavior](BP/entities/pool_terrapin.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
