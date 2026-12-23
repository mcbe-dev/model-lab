# Teapot Buggy

A cobalt teapot on four wheels. It brings tea to anyone sitting alone on the terrace and whistles steam from its spout when the pot is ready.

![Teapot Buggy 3d](previews/teapot_buggy-3d.png)

[Standalone add-on](teapot_buggy.mcaddon) · [Blockbench project](teapot_buggy.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:teapot_buggy ~ ~ ~`. This creature rig has 16 bones and 99 cubes. The entity has 30 health. It plays `pour` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.9 s

![teapot_buggy full animation reel](previews/teapot_buggy-all.gif)

idle → roll ×2 → pour → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/teapot_buggy-idle.gif) · 3.6 s · loop | [Roll](previews/teapot_buggy-roll.gif) · 1.6 s · loop |
|:---:|:---:|
| ![teapot_buggy idle](previews/teapot_buggy-idle.gif) | ![teapot_buggy roll](previews/teapot_buggy-roll.gif) |

| [Pour](previews/teapot_buggy-pour.gif) · 3.4 s · hold | [Hit](previews/teapot_buggy-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![teapot_buggy pour](previews/teapot_buggy-pour.gif) | ![teapot_buggy hit](previews/teapot_buggy-hit.gif) |

[Death](previews/teapot_buggy-death.gif) · 2.4 s · hold

![teapot_buggy death](previews/teapot_buggy-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Teapot Buggy front](previews/teapot_buggy-front.png) | ![Teapot Buggy back](previews/teapot_buggy-back.png) | ![Teapot Buggy left](previews/teapot_buggy-left.png) |
| Right | Top | Bottom |
| ![Teapot Buggy right](previews/teapot_buggy-right.png) | ![Teapot Buggy top](previews/teapot_buggy-top.png) | ![Teapot Buggy bottom](previews/teapot_buggy-bottom.png) |

## Artwork

| Editor texture | [32 px icon](teapot_buggy.png) |
| --- | --- |
| ![Teapot Buggy texture](previews/teapot_buggy-texture.png) | ![Teapot Buggy icon](previews/teapot_buggy-icon.png) |

[Geometry](RP/models/entity/teapot_buggy.geo.json) · [Animation](RP/animations/teapot_buggy.animation.json) · [Emissive texture](RP/textures/entity/teapot_buggy.png) · [Behavior](BP/entities/teapot_buggy.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
