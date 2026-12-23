# Mandarin Duck

A mandarin drake who waddles between the tables with his sails raised like two paper fans. He is only polite to the teapot.

![Mandarin Duck 3d](previews/mandarin_duck-3d.png)

[Standalone add-on](mandarin_duck.mcaddon) · [Blockbench project](mandarin_duck.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:mandarin_duck ~ ~ ~`. This creature rig has 31 bones and 71 cubes. The entity has 10 health. It plays `flap` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.2 s

![mandarin_duck full animation reel](previews/mandarin_duck-all.gif)

idle → walk ×4 → flap → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/mandarin_duck-idle.gif) · 4 s · loop | [Walk](previews/mandarin_duck-walk.gif) · 0.6 s · loop |
|:---:|:---:|
| ![mandarin_duck idle](previews/mandarin_duck-idle.gif) | ![mandarin_duck walk](previews/mandarin_duck-walk.gif) |

| [Flap](previews/mandarin_duck-flap.gif) · 3 s · hold | [Hit](previews/mandarin_duck-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![mandarin_duck flap](previews/mandarin_duck-flap.gif) | ![mandarin_duck hit](previews/mandarin_duck-hit.gif) |

[Death](previews/mandarin_duck-death.gif) · 2.4 s · hold

![mandarin_duck death](previews/mandarin_duck-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Mandarin Duck front](previews/mandarin_duck-front.png) | ![Mandarin Duck back](previews/mandarin_duck-back.png) | ![Mandarin Duck left](previews/mandarin_duck-left.png) |
| Right | Top | Bottom |
| ![Mandarin Duck right](previews/mandarin_duck-right.png) | ![Mandarin Duck top](previews/mandarin_duck-top.png) | ![Mandarin Duck bottom](previews/mandarin_duck-bottom.png) |

## Artwork

| Editor texture | [32 px icon](mandarin_duck.png) |
| --- | --- |
| ![Mandarin Duck texture](previews/mandarin_duck-texture.png) | ![Mandarin Duck icon](previews/mandarin_duck-icon.png) |

[Geometry](RP/models/entity/mandarin_duck.geo.json) · [Animation](RP/animations/mandarin_duck.animation.json) · [Emissive texture](RP/textures/entity/mandarin_duck.png) · [Behavior](BP/entities/mandarin_duck.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
