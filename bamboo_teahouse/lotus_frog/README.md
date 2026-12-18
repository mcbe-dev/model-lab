# Lotus Frog

A pond frog who wraps sticky rice in lotus leaves for the morning crowd. It wears the widest leaf as a hat and carries the day's parcel on its back.

![Lotus Frog 3d](previews/lotus_frog-3d.png)

[Standalone add-on](lotus_frog.mcaddon) · [Blockbench project](lotus_frog.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:lotus_frog ~ ~ ~`. This creature rig has 12 bones and 31 cubes. The entity has 14 health. It plays `catch` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.5 s

![lotus_frog full animation reel](previews/lotus_frog-all.gif)

idle → walk ×3 → catch → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lotus_frog-idle.gif) · 3.6 s · loop | [Walk](previews/lotus_frog-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![lotus_frog idle](previews/lotus_frog-idle.gif) | ![lotus_frog walk](previews/lotus_frog-walk.gif) |

| [Catch](previews/lotus_frog-catch.gif) · 2.4 s · hold | [Hit](previews/lotus_frog-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![lotus_frog catch](previews/lotus_frog-catch.gif) | ![lotus_frog hit](previews/lotus_frog-hit.gif) |

[Death](previews/lotus_frog-death.gif) · 2.2 s · hold

![lotus_frog death](previews/lotus_frog-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Lotus Frog front](previews/lotus_frog-front.png) | ![Lotus Frog back](previews/lotus_frog-back.png) | ![Lotus Frog left](previews/lotus_frog-left.png) |
| Right | Top | Bottom |
| ![Lotus Frog right](previews/lotus_frog-right.png) | ![Lotus Frog top](previews/lotus_frog-top.png) | ![Lotus Frog bottom](previews/lotus_frog-bottom.png) |

## Artwork

| Editor texture | [32 px icon](lotus_frog.png) |
| --- | --- |
| ![Lotus Frog texture](previews/lotus_frog-texture.png) | ![Lotus Frog icon](previews/lotus_frog-icon.png) |

[Geometry](RP/models/entity/lotus_frog.geo.json) · [Animation](RP/animations/lotus_frog.animation.json) · [Emissive texture](RP/textures/entity/lotus_frog.png) · [Behavior](BP/entities/lotus_frog.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
