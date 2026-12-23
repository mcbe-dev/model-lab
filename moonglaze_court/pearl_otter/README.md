# Pearl Otter

An otter that dives for the pearls the moon left in the pool. It keeps the best one on its belly and rolls it from paw to paw.

![Pearl Otter 3d](previews/pearl_otter-3d.png)

[Standalone add-on](pearl_otter.mcaddon) · [Blockbench project](pearl_otter.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:pearl_otter ~ ~ ~`. This creature rig has 26 bones and 43 cubes. The entity has 16 health. It plays `juggle` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.7 s

![pearl_otter full animation reel](previews/pearl_otter-all.gif)

idle → walk ×3 → juggle → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/pearl_otter-idle.gif) · 3.2 s · loop | [Walk](previews/pearl_otter-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![pearl_otter idle](previews/pearl_otter-idle.gif) | ![pearl_otter walk](previews/pearl_otter-walk.gif) |

| [Juggle](previews/pearl_otter-juggle.gif) · 2.8 s · hold | [Hit](previews/pearl_otter-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![pearl_otter juggle](previews/pearl_otter-juggle.gif) | ![pearl_otter hit](previews/pearl_otter-hit.gif) |

[Death](previews/pearl_otter-death.gif) · 2 s · hold

![pearl_otter death](previews/pearl_otter-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Pearl Otter front](previews/pearl_otter-front.png) | ![Pearl Otter back](previews/pearl_otter-back.png) | ![Pearl Otter left](previews/pearl_otter-left.png) |
| Right | Top | Bottom |
| ![Pearl Otter right](previews/pearl_otter-right.png) | ![Pearl Otter top](previews/pearl_otter-top.png) | ![Pearl Otter bottom](previews/pearl_otter-bottom.png) |

## Artwork

| Editor texture | [32 px icon](pearl_otter.png) |
| --- | --- |
| ![Pearl Otter texture](previews/pearl_otter-texture.png) | ![Pearl Otter icon](previews/pearl_otter-icon.png) |

[Geometry](RP/models/entity/pearl_otter.geo.json) · [Animation](RP/animations/pearl_otter.animation.json) · [Emissive texture](RP/textures/entity/pearl_otter.png) · [Behavior](BP/entities/pearl_otter.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
