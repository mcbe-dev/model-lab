# Ladle Pelican

Its bill is a casting ladle and the pouch below it never cools. It waddles to the molds at the end of every pour and tips in what is left.

![Ladle Pelican 3d](previews/ladle_pelican-3d.png)

[Standalone add-on](ladle_pelican.mcaddon) · [Blockbench project](ladle_pelican.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:ladle_pelican ~ ~ ~`. This creature rig has 27 bones and 60 cubes. The entity has 22 health. It plays `pour` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.4 s

![ladle_pelican full animation reel](previews/ladle_pelican-all.gif)

idle → walk ×4 → pour → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/ladle_pelican-idle.gif) · 4.6 s · loop | [Walk](previews/ladle_pelican-walk.gif) · 0.7 s · loop |
|:---:|:---:|
| ![ladle_pelican idle](previews/ladle_pelican-idle.gif) | ![ladle_pelican walk](previews/ladle_pelican-walk.gif) |

| [Pour](previews/ladle_pelican-pour.gif) · 3.1 s · hold | [Hit](previews/ladle_pelican-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![ladle_pelican pour](previews/ladle_pelican-pour.gif) | ![ladle_pelican hit](previews/ladle_pelican-hit.gif) |

[Death](previews/ladle_pelican-death.gif) · 2.6 s · hold

![ladle_pelican death](previews/ladle_pelican-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Ladle Pelican front](previews/ladle_pelican-front.png) | ![Ladle Pelican back](previews/ladle_pelican-back.png) | ![Ladle Pelican left](previews/ladle_pelican-left.png) |
| Right | Top | Bottom |
| ![Ladle Pelican right](previews/ladle_pelican-right.png) | ![Ladle Pelican top](previews/ladle_pelican-top.png) | ![Ladle Pelican bottom](previews/ladle_pelican-bottom.png) |

## Artwork

| Editor texture | [32 px icon](ladle_pelican.png) |
| --- | --- |
| ![Ladle Pelican texture](previews/ladle_pelican-texture.png) | ![Ladle Pelican icon](previews/ladle_pelican-icon.png) |

[Geometry](RP/models/entity/ladle_pelican.geo.json) · [Animation](RP/animations/ladle_pelican.animation.json) · [Emissive texture](RP/textures/entity/ladle_pelican.png) · [Behavior](BP/entities/ladle_pelican.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
