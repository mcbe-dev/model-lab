# Qilin Foal

A young qilin born from the glaze kiln on the night the moon fell. Its single horn ends in a bud, and its hooves never crush the lotus it walks on.

![Qilin Foal 3d](previews/qilin_foal-3d.png)

[Standalone add-on](qilin_foal.mcaddon) · [Blockbench project](qilin_foal.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:qilin_foal ~ ~ ~`. This creature rig has 10 bones and 35 cubes. The entity has 26 health. It plays `prance` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.1 s

![qilin_foal full animation reel](previews/qilin_foal-all.gif)

idle → walk ×3 → prance → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/qilin_foal-idle.gif) · 4 s · loop | [Walk](previews/qilin_foal-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![qilin_foal idle](previews/qilin_foal-idle.gif) | ![qilin_foal walk](previews/qilin_foal-walk.gif) |

| [Prance](previews/qilin_foal-prance.gif) · 2.4 s · hold | [Hit](previews/qilin_foal-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![qilin_foal prance](previews/qilin_foal-prance.gif) | ![qilin_foal hit](previews/qilin_foal-hit.gif) |

[Death](previews/qilin_foal-death.gif) · 2.4 s · hold

![qilin_foal death](previews/qilin_foal-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Qilin Foal front](previews/qilin_foal-front.png) | ![Qilin Foal back](previews/qilin_foal-back.png) | ![Qilin Foal left](previews/qilin_foal-left.png) |
| Right | Top | Bottom |
| ![Qilin Foal right](previews/qilin_foal-right.png) | ![Qilin Foal top](previews/qilin_foal-top.png) | ![Qilin Foal bottom](previews/qilin_foal-bottom.png) |

## Artwork

| Editor texture | [32 px icon](qilin_foal.png) |
| --- | --- |
| ![Qilin Foal texture](previews/qilin_foal-texture.png) | ![Qilin Foal icon](previews/qilin_foal-icon.png) |

[Geometry](RP/models/entity/qilin_foal.geo.json) · [Animation](RP/animations/qilin_foal.animation.json) · [Emissive texture](RP/textures/entity/qilin_foal.png) · [Behavior](BP/entities/qilin_foal.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
