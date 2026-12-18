# Ingot Armadillo

It collects fresh ingots and keeps them warm on its back. Counting them is the only way to make it sit still.

![Ingot Armadillo 3d](previews/ingot_armadillo-3d.png)

[Standalone add-on](ingot_armadillo.mcaddon) · [Blockbench project](ingot_armadillo.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:ingot_armadillo ~ ~ ~`. This creature rig has 14 bones and 61 cubes. The entity has 30 health. It plays `rattle` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.3 s

![ingot_armadillo full animation reel](previews/ingot_armadillo-all.gif)

idle → walk ×3 → rattle → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/ingot_armadillo-idle.gif) · 2.8 s · loop | [Walk](previews/ingot_armadillo-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![ingot_armadillo idle](previews/ingot_armadillo-idle.gif) | ![ingot_armadillo walk](previews/ingot_armadillo-walk.gif) |

| [Rattle](previews/ingot_armadillo-rattle.gif) · 2 s · once | [Hit](previews/ingot_armadillo-hit.gif) · 0.4 s · once |
|:---:|:---:|
| ![ingot_armadillo rattle](previews/ingot_armadillo-rattle.gif) | ![ingot_armadillo hit](previews/ingot_armadillo-hit.gif) |

[Death](previews/ingot_armadillo-death.gif) · 1.8 s · hold

![ingot_armadillo death](previews/ingot_armadillo-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Ingot Armadillo front](previews/ingot_armadillo-front.png) | ![Ingot Armadillo back](previews/ingot_armadillo-back.png) | ![Ingot Armadillo left](previews/ingot_armadillo-left.png) |
| Right | Top | Bottom |
| ![Ingot Armadillo right](previews/ingot_armadillo-right.png) | ![Ingot Armadillo top](previews/ingot_armadillo-top.png) | ![Ingot Armadillo bottom](previews/ingot_armadillo-bottom.png) |

## Artwork

| Editor texture | [32 px icon](ingot_armadillo.png) |
| --- | --- |
| ![Ingot Armadillo texture](previews/ingot_armadillo-texture.png) | ![Ingot Armadillo icon](previews/ingot_armadillo-icon.png) |

[Geometry](RP/models/entity/ingot_armadillo.geo.json) · [Animation](RP/animations/ingot_armadillo.animation.json) · [Emissive texture](RP/textures/entity/ingot_armadillo.png) · [Behavior](BP/entities/ingot_armadillo.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
