# Polar Cub

A polar bear cub follows the caravan for the cocoa. Somebody gave it orange earmuffs and now it thinks it is in charge.

![Polar Cub 3d](previews/polar_cub-3d.png)

Download the [standalone add-on](polar_cub.mcaddon), open the [Blockbench project](polar_cub.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:polar_cub ~ ~ ~`. This juvenile rig has 24 bones and 71 cubes. The entity has 20 health. It plays `stand` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 15.9 s

![polar_cub full animation reel](previews/polar_cub-all.gif)

idle → walk ×3 → stand → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/polar_cub-idle.gif) · 4.4 s · loop | [Walk](previews/polar_cub-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![polar_cub idle](previews/polar_cub-idle.gif) | ![polar_cub walk](previews/polar_cub-walk.gif) |

| [Stand](previews/polar_cub-stand.gif) · 4.8 s · hold | [Hit](previews/polar_cub-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![polar_cub stand](previews/polar_cub-stand.gif) | ![polar_cub hit](previews/polar_cub-hit.gif) |

[Death](previews/polar_cub-death.gif) · 2.4 s · hold

![polar_cub death](previews/polar_cub-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Polar Cub front](previews/polar_cub-front.png) | ![Polar Cub back](previews/polar_cub-back.png) | ![Polar Cub left](previews/polar_cub-left.png) |
| Right | Top | Bottom |
| ![Polar Cub right](previews/polar_cub-right.png) | ![Polar Cub top](previews/polar_cub-top.png) | ![Polar Cub bottom](previews/polar_cub-bottom.png) |

## Artwork

| Editor texture | [32 px icon](polar_cub.png) |
| --- | --- |
| ![Polar Cub texture](previews/polar_cub-texture.png) | ![Polar Cub icon](previews/polar_cub-icon.png) |

Source files: [Geometry](RP/models/entity/polar_cub.geo.json), [Animation](RP/animations/polar_cub.animation.json), [Emissive texture](RP/textures/entity/polar_cub.png), [Behavior](BP/entities/polar_cub.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
