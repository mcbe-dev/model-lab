# Lantern Moth

A moth that sleeps folded inside the paper lanterns and wakes when they are lit. It hums around the eaves until the last guest leaves.

![Lantern Moth 3d](previews/lantern_moth-3d.png)

[Standalone add-on](lantern_moth.mcaddon) · [Blockbench project](lantern_moth.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:lantern_moth ~ ~ ~`. This creature rig has 8 bones and 18 cubes. The entity has 8 health. It plays `twirl` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.9 s

![lantern_moth full animation reel](previews/lantern_moth-all.gif)

idle → fly ×3 → twirl → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lantern_moth-idle.gif) · 2.4 s · loop | [Fly](previews/lantern_moth-fly.gif) · 0.8 s · loop |
|:---:|:---:|
| ![lantern_moth idle](previews/lantern_moth-idle.gif) | ![lantern_moth fly](previews/lantern_moth-fly.gif) |

| [Twirl](previews/lantern_moth-twirl.gif) · 2.6 s · hold | [Hit](previews/lantern_moth-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![lantern_moth twirl](previews/lantern_moth-twirl.gif) | ![lantern_moth hit](previews/lantern_moth-hit.gif) |

[Death](previews/lantern_moth-death.gif) · 2.2 s · hold

![lantern_moth death](previews/lantern_moth-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Lantern Moth front](previews/lantern_moth-front.png) | ![Lantern Moth back](previews/lantern_moth-back.png) | ![Lantern Moth left](previews/lantern_moth-left.png) |
| Right | Top | Bottom |
| ![Lantern Moth right](previews/lantern_moth-right.png) | ![Lantern Moth top](previews/lantern_moth-top.png) | ![Lantern Moth bottom](previews/lantern_moth-bottom.png) |

## Artwork

| Editor texture | [32 px icon](lantern_moth.png) |
| --- | --- |
| ![Lantern Moth texture](previews/lantern_moth-texture.png) | ![Lantern Moth icon](previews/lantern_moth-icon.png) |

[Geometry](RP/models/entity/lantern_moth.geo.json) · [Animation](RP/animations/lantern_moth.animation.json) · [Emissive texture](RP/textures/entity/lantern_moth.png) · [Behavior](BP/entities/lantern_moth.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
