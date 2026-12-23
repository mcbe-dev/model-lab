# Teapot Tortoise

The oldest guest of the house. The tea under the shell never cools and the lid rattles when company arrives.

![Teapot Tortoise 3d](previews/teapot_tortoise-3d.png)

[Standalone add-on](teapot_tortoise.mcaddon) · [Blockbench project](teapot_tortoise.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:teapot_tortoise ~ ~ ~`. This creature rig has 23 bones and 133 cubes. The entity has 40 health. It plays `brew` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.3 s

![teapot_tortoise full animation reel](previews/teapot_tortoise-all.gif)

idle → walk ×2 → brew → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/teapot_tortoise-idle.gif) · 4 s · loop | [Walk](previews/teapot_tortoise-walk.gif) · 1.6 s · loop |
|:---:|:---:|
| ![teapot_tortoise idle](previews/teapot_tortoise-idle.gif) | ![teapot_tortoise walk](previews/teapot_tortoise-walk.gif) |

| [Brew](previews/teapot_tortoise-brew.gif) · 3 s · hold | [Hit](previews/teapot_tortoise-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![teapot_tortoise brew](previews/teapot_tortoise-brew.gif) | ![teapot_tortoise hit](previews/teapot_tortoise-hit.gif) |

[Death](previews/teapot_tortoise-death.gif) · 2.8 s · hold

![teapot_tortoise death](previews/teapot_tortoise-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Teapot Tortoise front](previews/teapot_tortoise-front.png) | ![Teapot Tortoise back](previews/teapot_tortoise-back.png) | ![Teapot Tortoise left](previews/teapot_tortoise-left.png) |
| Right | Top | Bottom |
| ![Teapot Tortoise right](previews/teapot_tortoise-right.png) | ![Teapot Tortoise top](previews/teapot_tortoise-top.png) | ![Teapot Tortoise bottom](previews/teapot_tortoise-bottom.png) |

## Artwork

| Editor texture | [32 px icon](teapot_tortoise.png) |
| --- | --- |
| ![Teapot Tortoise texture](previews/teapot_tortoise-texture.png) | ![Teapot Tortoise icon](previews/teapot_tortoise-icon.png) |

[Geometry](RP/models/entity/teapot_tortoise.geo.json) · [Animation](RP/animations/teapot_tortoise.animation.json) · [Emissive texture](RP/textures/entity/teapot_tortoise.png) · [Behavior](BP/entities/teapot_tortoise.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
