# Beckon Cat

A porcelain cat from the gate shrine that stepped down from its shelf. When it sits it still lifts one paw to wave visitors into the court.

![Beckon Cat 3d](previews/beckon_cat-3d.png)

[Standalone add-on](beckon_cat.mcaddon) · [Blockbench project](beckon_cat.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:beckon_cat ~ ~ ~`. This companion rig has 26 bones and 40 cubes. The entity has 12 health. It plays `beckon` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.1 s

![beckon_cat full animation reel](previews/beckon_cat-all.gif)

idle → walk ×3 → beckon → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/beckon_cat-idle.gif) · 3.6 s · loop | [Walk](previews/beckon_cat-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![beckon_cat idle](previews/beckon_cat-idle.gif) | ![beckon_cat walk](previews/beckon_cat-walk.gif) |

| [Beckon](previews/beckon_cat-beckon.gif) · 3.2 s · hold | [Hit](previews/beckon_cat-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![beckon_cat beckon](previews/beckon_cat-beckon.gif) | ![beckon_cat hit](previews/beckon_cat-hit.gif) |

[Death](previews/beckon_cat-death.gif) · 2 s · hold

![beckon_cat death](previews/beckon_cat-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Beckon Cat front](previews/beckon_cat-front.png) | ![Beckon Cat back](previews/beckon_cat-back.png) | ![Beckon Cat left](previews/beckon_cat-left.png) |
| Right | Top | Bottom |
| ![Beckon Cat right](previews/beckon_cat-right.png) | ![Beckon Cat top](previews/beckon_cat-top.png) | ![Beckon Cat bottom](previews/beckon_cat-bottom.png) |

## Artwork

| Editor texture | [32 px icon](beckon_cat.png) |
| --- | --- |
| ![Beckon Cat texture](previews/beckon_cat-texture.png) | ![Beckon Cat icon](previews/beckon_cat-icon.png) |

[Geometry](RP/models/entity/beckon_cat.geo.json) · [Animation](RP/animations/beckon_cat.animation.json) · [Emissive texture](RP/textures/entity/beckon_cat.png) · [Behavior](BP/entities/beckon_cat.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
