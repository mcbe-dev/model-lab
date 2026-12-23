# Pagoda Strider

A pagoda lantern that walks the court on two porcelain legs. The pinwheel on its roof spins faster the closer it gets to the moon pool.

![Pagoda Strider 3d](previews/pagoda_strider-3d.png)

[Standalone add-on](pagoda_strider.mcaddon) · [Blockbench project](pagoda_strider.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:pagoda_strider ~ ~ ~`. This creature rig has 16 bones and 119 cubes. The entity has 30 health. It plays `chime` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.5 s

![pagoda_strider full animation reel](previews/pagoda_strider-all.gif)

idle → walk ×2 → chime → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/pagoda_strider-idle.gif) · 4 s · loop | [Walk](previews/pagoda_strider-walk.gif) · 1.4 s · loop |
|:---:|:---:|
| ![pagoda_strider idle](previews/pagoda_strider-idle.gif) | ![pagoda_strider walk](previews/pagoda_strider-walk.gif) |

| [Chime](previews/pagoda_strider-chime.gif) · 3 s · hold | [Hit](previews/pagoda_strider-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![pagoda_strider chime](previews/pagoda_strider-chime.gif) | ![pagoda_strider hit](previews/pagoda_strider-hit.gif) |

[Death](previews/pagoda_strider-death.gif) · 2.4 s · hold

![pagoda_strider death](previews/pagoda_strider-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Pagoda Strider front](previews/pagoda_strider-front.png) | ![Pagoda Strider back](previews/pagoda_strider-back.png) | ![Pagoda Strider left](previews/pagoda_strider-left.png) |
| Right | Top | Bottom |
| ![Pagoda Strider right](previews/pagoda_strider-right.png) | ![Pagoda Strider top](previews/pagoda_strider-top.png) | ![Pagoda Strider bottom](previews/pagoda_strider-bottom.png) |

## Artwork

| Editor texture | [32 px icon](pagoda_strider.png) |
| --- | --- |
| ![Pagoda Strider texture](previews/pagoda_strider-texture.png) | ![Pagoda Strider icon](previews/pagoda_strider-icon.png) |

[Geometry](RP/models/entity/pagoda_strider.geo.json) · [Animation](RP/animations/pagoda_strider.animation.json) · [Emissive texture](RP/textures/entity/pagoda_strider.png) · [Behavior](BP/entities/pagoda_strider.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
