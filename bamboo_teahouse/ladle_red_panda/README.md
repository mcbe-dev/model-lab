# Ladle Red Panda

A red panda who keeps the soup ladle strapped to its back like a sword. When anyone comes too close to the pot it rears up on its hind legs to look twice as big.

![Ladle Red Panda 3d](previews/ladle_red_panda-3d.png)

[Standalone add-on](ladle_red_panda.mcaddon) · [Blockbench project](ladle_red_panda.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:ladle_red_panda ~ ~ ~`. This creature rig has 26 bones and 73 cubes. The entity has 16 health. It plays `rear` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.8 s

![ladle_red_panda full animation reel](previews/ladle_red_panda-all.gif)

idle → walk ×3 → rear → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/ladle_red_panda-idle.gif) · 4 s · loop | [Walk](previews/ladle_red_panda-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![ladle_red_panda idle](previews/ladle_red_panda-idle.gif) | ![ladle_red_panda walk](previews/ladle_red_panda-walk.gif) |

| [Rear](previews/ladle_red_panda-rear.gif) · 3.4 s · hold | [Hit](previews/ladle_red_panda-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![ladle_red_panda rear](previews/ladle_red_panda-rear.gif) | ![ladle_red_panda hit](previews/ladle_red_panda-hit.gif) |

[Death](previews/ladle_red_panda-death.gif) · 2.6 s · hold

![ladle_red_panda death](previews/ladle_red_panda-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Ladle Red Panda front](previews/ladle_red_panda-front.png) | ![Ladle Red Panda back](previews/ladle_red_panda-back.png) | ![Ladle Red Panda left](previews/ladle_red_panda-left.png) |
| Right | Top | Bottom |
| ![Ladle Red Panda right](previews/ladle_red_panda-right.png) | ![Ladle Red Panda top](previews/ladle_red_panda-top.png) | ![Ladle Red Panda bottom](previews/ladle_red_panda-bottom.png) |

## Artwork

| Editor texture | [32 px icon](ladle_red_panda.png) |
| --- | --- |
| ![Ladle Red Panda texture](previews/ladle_red_panda-texture.png) | ![Ladle Red Panda icon](previews/ladle_red_panda-icon.png) |

[Geometry](RP/models/entity/ladle_red_panda.geo.json) · [Animation](RP/animations/ladle_red_panda.animation.json) · [Emissive texture](RP/textures/entity/ladle_red_panda.png) · [Behavior](BP/entities/ladle_red_panda.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
