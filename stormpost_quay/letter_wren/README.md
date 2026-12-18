# Letter Wren

An express letter folded itself into wings. It reaches the far islands before the ink is dry.

![Letter Wren 3d](previews/letter_wren-3d.png)

[Standalone add-on](letter_wren.mcaddon) · [Blockbench project](letter_wren.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:letter_wren ~ ~ ~`. This creature rig has 7 bones and 30 cubes. The entity has 6 health. It plays `loop` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.7 s

![letter_wren full animation reel](previews/letter_wren-all.gif)

idle ×2 → fly ×3 → loop → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/letter_wren-idle.gif) · 1.6 s · loop | [Fly](previews/letter_wren-fly.gif) · 0.8 s · loop |
|:---:|:---:|
| ![letter_wren idle](previews/letter_wren-idle.gif) | ![letter_wren fly](previews/letter_wren-fly.gif) |

| [Loop](previews/letter_wren-loop.gif) · 2 s · hold | [Hit](previews/letter_wren-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![letter_wren loop](previews/letter_wren-loop.gif) | ![letter_wren hit](previews/letter_wren-hit.gif) |

[Death](previews/letter_wren-death.gif) · 1.8 s · hold

![letter_wren death](previews/letter_wren-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Letter Wren front](previews/letter_wren-front.png) | ![Letter Wren back](previews/letter_wren-back.png) | ![Letter Wren left](previews/letter_wren-left.png) |
| Right | Top | Bottom |
| ![Letter Wren right](previews/letter_wren-right.png) | ![Letter Wren top](previews/letter_wren-top.png) | ![Letter Wren bottom](previews/letter_wren-bottom.png) |

## Artwork

| Editor texture | [32 px icon](letter_wren.png) |
| --- | --- |
| ![Letter Wren texture](previews/letter_wren-texture.png) | ![Letter Wren icon](previews/letter_wren-icon.png) |

[Geometry](RP/models/entity/letter_wren.geo.json) · [Animation](RP/animations/letter_wren.animation.json) · [Emissive texture](RP/textures/entity/letter_wren.png) · [Behavior](BP/entities/letter_wren.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
