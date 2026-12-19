# Courier Goose

A goose runs the parcel counter and lets nobody past without a stamp. The other couriers queue very politely.

![Courier Goose 3d](previews/courier_goose-3d.png)

[Standalone add-on](courier_goose.mcaddon) · [Blockbench project](courier_goose.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:courier_goose ~ ~ ~`. This creature rig has 8 bones and 24 cubes. The entity has 14 health. It plays `honk` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.3 s

![courier_goose full animation reel](previews/courier_goose-all.gif)

idle → walk ×4 → honk → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/courier_goose-idle.gif) · 2.8 s · loop | [Walk](previews/courier_goose-walk.gif) · 0.7 s · loop |
|:---:|:---:|
| ![courier_goose idle](previews/courier_goose-idle.gif) | ![courier_goose walk](previews/courier_goose-walk.gif) |

| [Honk](previews/courier_goose-honk.gif) · 2.6 s · hold | [Hit](previews/courier_goose-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![courier_goose honk](previews/courier_goose-honk.gif) | ![courier_goose hit](previews/courier_goose-hit.gif) |

[Death](previews/courier_goose-death.gif) · 1.8 s · hold

![courier_goose death](previews/courier_goose-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Courier Goose front](previews/courier_goose-front.png) | ![Courier Goose back](previews/courier_goose-back.png) | ![Courier Goose left](previews/courier_goose-left.png) |
| Right | Top | Bottom |
| ![Courier Goose right](previews/courier_goose-right.png) | ![Courier Goose top](previews/courier_goose-top.png) | ![Courier Goose bottom](previews/courier_goose-bottom.png) |

## Artwork

| Editor texture | [32 px icon](courier_goose.png) |
| --- | --- |
| ![Courier Goose texture](previews/courier_goose-texture.png) | ![Courier Goose icon](previews/courier_goose-icon.png) |

[Geometry](RP/models/entity/courier_goose.geo.json) · [Animation](RP/animations/courier_goose.animation.json) · [Emissive texture](RP/textures/entity/courier_goose.png) · [Behavior](BP/entities/courier_goose.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
