# Paddle Sampan

A pleasure boat that left the pool and kept going. It rides a cushion of mist across the terrace, its paddle wheel turning, a lotus on its roof.

![Paddle Sampan 3d](previews/paddle_sampan-3d.png)

[Standalone add-on](paddle_sampan.mcaddon) · [Blockbench project](paddle_sampan.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:paddle_sampan ~ ~ ~`. This creature rig has 5 bones and 52 cubes. The entity has 26 health. It plays `twirl` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.7 s

![paddle_sampan full animation reel](previews/paddle_sampan-all.gif)

idle → glide ×3 → twirl → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/paddle_sampan-idle.gif) · 2 s · loop | [Glide](previews/paddle_sampan-glide.gif) · 1 s · loop |
|:---:|:---:|
| ![paddle_sampan idle](previews/paddle_sampan-idle.gif) | ![paddle_sampan glide](previews/paddle_sampan-glide.gif) |

| [Twirl](previews/paddle_sampan-twirl.gif) · 2.4 s · hold | [Hit](previews/paddle_sampan-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![paddle_sampan twirl](previews/paddle_sampan-twirl.gif) | ![paddle_sampan hit](previews/paddle_sampan-hit.gif) |

[Death](previews/paddle_sampan-death.gif) · 2 s · hold

![paddle_sampan death](previews/paddle_sampan-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Paddle Sampan front](previews/paddle_sampan-front.png) | ![Paddle Sampan back](previews/paddle_sampan-back.png) | ![Paddle Sampan left](previews/paddle_sampan-left.png) |
| Right | Top | Bottom |
| ![Paddle Sampan right](previews/paddle_sampan-right.png) | ![Paddle Sampan top](previews/paddle_sampan-top.png) | ![Paddle Sampan bottom](previews/paddle_sampan-bottom.png) |

## Artwork

| Editor texture | [32 px icon](paddle_sampan.png) |
| --- | --- |
| ![Paddle Sampan texture](previews/paddle_sampan-texture.png) | ![Paddle Sampan icon](previews/paddle_sampan-icon.png) |

[Geometry](RP/models/entity/paddle_sampan.geo.json) · [Animation](RP/animations/paddle_sampan.animation.json) · [Emissive texture](RP/textures/entity/paddle_sampan.png) · [Behavior](BP/entities/paddle_sampan.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
