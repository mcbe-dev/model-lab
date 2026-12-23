# Courier Stork

A stork walks the morning route with a red satchel. It claps its bill at every door and never leaves before the answer.

![Courier Stork 3d](previews/courier_stork-3d.png)

[Standalone add-on](courier_stork.mcaddon) · [Blockbench project](courier_stork.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:courier_stork ~ ~ ~`. This creature rig has 27 bones and 106 cubes. The entity has 24 health. It plays `clatter` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 15.5 s

![courier_stork full animation reel](previews/courier_stork-all.gif)

idle → walk ×2 → clatter → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/courier_stork-idle.gif) · 5.2 s · loop | [Walk](previews/courier_stork-walk.gif) · 1.8 s · loop |
|:---:|:---:|
| ![courier_stork idle](previews/courier_stork-idle.gif) | ![courier_stork walk](previews/courier_stork-walk.gif) |

| [Clatter](previews/courier_stork-clatter.gif) · 2.8 s · hold | [Hit](previews/courier_stork-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![courier_stork clatter](previews/courier_stork-clatter.gif) | ![courier_stork hit](previews/courier_stork-hit.gif) |

[Death](previews/courier_stork-death.gif) · 2.6 s · hold

![courier_stork death](previews/courier_stork-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Courier Stork front](previews/courier_stork-front.png) | ![Courier Stork back](previews/courier_stork-back.png) | ![Courier Stork left](previews/courier_stork-left.png) |
| Right | Top | Bottom |
| ![Courier Stork right](previews/courier_stork-right.png) | ![Courier Stork top](previews/courier_stork-top.png) | ![Courier Stork bottom](previews/courier_stork-bottom.png) |

## Artwork

| Editor texture | [32 px icon](courier_stork.png) |
| --- | --- |
| ![Courier Stork texture](previews/courier_stork-texture.png) | ![Courier Stork icon](previews/courier_stork-icon.png) |

[Geometry](RP/models/entity/courier_stork.geo.json) · [Animation](RP/animations/courier_stork.animation.json) · [Emissive texture](RP/textures/entity/courier_stork.png) · [Behavior](BP/entities/courier_stork.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
