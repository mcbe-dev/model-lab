# Flywheel Tortoise

An old tortoise that dozed under the line shaft until a flywheel settled into its shell. It keeps the wheel turning for the night shift and pulls its head in when the bearings run hot.

![Flywheel Tortoise 3d](previews/flywheel_tortoise-3d.png)

[Standalone add-on](flywheel_tortoise.mcaddon) · [Blockbench project](flywheel_tortoise.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:flywheel_tortoise ~ ~ ~`. This creature rig has 25 bones and 82 cubes. The entity has 70 health. It plays `spin` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 15.2 s

![flywheel_tortoise full animation reel](previews/flywheel_tortoise-all.gif)

idle → walk ×2 → spin → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/flywheel_tortoise-idle.gif) · 4.5 s · loop | [Walk](previews/flywheel_tortoise-walk.gif) · 1.8 s · loop |
|:---:|:---:|
| ![flywheel_tortoise idle](previews/flywheel_tortoise-idle.gif) | ![flywheel_tortoise walk](previews/flywheel_tortoise-walk.gif) |

| [Spin](previews/flywheel_tortoise-spin.gif) · 3.2 s · hold | [Hit](previews/flywheel_tortoise-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![flywheel_tortoise spin](previews/flywheel_tortoise-spin.gif) | ![flywheel_tortoise hit](previews/flywheel_tortoise-hit.gif) |

[Death](previews/flywheel_tortoise-death.gif) · 2.6 s · hold

![flywheel_tortoise death](previews/flywheel_tortoise-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Flywheel Tortoise front](previews/flywheel_tortoise-front.png) | ![Flywheel Tortoise back](previews/flywheel_tortoise-back.png) | ![Flywheel Tortoise left](previews/flywheel_tortoise-left.png) |
| Right | Top | Bottom |
| ![Flywheel Tortoise right](previews/flywheel_tortoise-right.png) | ![Flywheel Tortoise top](previews/flywheel_tortoise-top.png) | ![Flywheel Tortoise bottom](previews/flywheel_tortoise-bottom.png) |

## Artwork

| Editor texture | [32 px icon](flywheel_tortoise.png) |
| --- | --- |
| ![Flywheel Tortoise texture](previews/flywheel_tortoise-texture.png) | ![Flywheel Tortoise icon](previews/flywheel_tortoise-icon.png) |

[Geometry](RP/models/entity/flywheel_tortoise.geo.json) · [Animation](RP/animations/flywheel_tortoise.animation.json) · [Emissive texture](RP/textures/entity/flywheel_tortoise.png) · [Behavior](BP/entities/flywheel_tortoise.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
