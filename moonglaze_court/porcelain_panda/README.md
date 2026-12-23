# Porcelain Panda

A panda cub painted in blue and white like the court dishes. It steals lotus stems from the pool and chews them in the shade of the pavilion.

![Porcelain Panda 3d](previews/porcelain_panda-3d.png)

[Standalone add-on](porcelain_panda.mcaddon) · [Blockbench project](porcelain_panda.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:porcelain_panda ~ ~ ~`. This creature rig has 23 bones and 46 cubes. The entity has 20 health. It plays `munch` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.3 s

![porcelain_panda full animation reel](previews/porcelain_panda-all.gif)

idle → walk ×2 → munch → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/porcelain_panda-idle.gif) · 4 s · loop | [Walk](previews/porcelain_panda-walk.gif) · 1.2 s · loop |
|:---:|:---:|
| ![porcelain_panda idle](previews/porcelain_panda-idle.gif) | ![porcelain_panda walk](previews/porcelain_panda-walk.gif) |

| [Munch](previews/porcelain_panda-munch.gif) · 3.2 s · hold | [Hit](previews/porcelain_panda-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![porcelain_panda munch](previews/porcelain_panda-munch.gif) | ![porcelain_panda hit](previews/porcelain_panda-hit.gif) |

[Death](previews/porcelain_panda-death.gif) · 2.4 s · hold

![porcelain_panda death](previews/porcelain_panda-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Porcelain Panda front](previews/porcelain_panda-front.png) | ![Porcelain Panda back](previews/porcelain_panda-back.png) | ![Porcelain Panda left](previews/porcelain_panda-left.png) |
| Right | Top | Bottom |
| ![Porcelain Panda right](previews/porcelain_panda-right.png) | ![Porcelain Panda top](previews/porcelain_panda-top.png) | ![Porcelain Panda bottom](previews/porcelain_panda-bottom.png) |

## Artwork

| Editor texture | [32 px icon](porcelain_panda.png) |
| --- | --- |
| ![Porcelain Panda texture](previews/porcelain_panda-texture.png) | ![Porcelain Panda icon](previews/porcelain_panda-icon.png) |

[Geometry](RP/models/entity/porcelain_panda.geo.json) · [Animation](RP/animations/porcelain_panda.animation.json) · [Emissive texture](RP/textures/entity/porcelain_panda.png) · [Behavior](BP/entities/porcelain_panda.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
