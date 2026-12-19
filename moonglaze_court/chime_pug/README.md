# Chime Pug

A pug that wears a porcelain wind chime on its collar. It snores in the pavilion doorway, and the chime rings softly with every breath.

![Chime Pug 3d](previews/chime_pug-3d.png)

[Standalone add-on](chime_pug.mcaddon) · [Blockbench project](chime_pug.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:chime_pug ~ ~ ~`. This companion rig has 10 bones and 26 cubes. The entity has 14 health. It plays `tilt` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.3 s

![chime_pug full animation reel](previews/chime_pug-all.gif)

idle → walk ×3 → tilt → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/chime_pug-idle.gif) · 3.2 s · loop | [Walk](previews/chime_pug-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![chime_pug idle](previews/chime_pug-idle.gif) | ![chime_pug walk](previews/chime_pug-walk.gif) |

| [Tilt](previews/chime_pug-tilt.gif) · 2.4 s · hold | [Hit](previews/chime_pug-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![chime_pug tilt](previews/chime_pug-tilt.gif) | ![chime_pug hit](previews/chime_pug-hit.gif) |

[Death](previews/chime_pug-death.gif) · 2 s · hold

![chime_pug death](previews/chime_pug-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Chime Pug front](previews/chime_pug-front.png) | ![Chime Pug back](previews/chime_pug-back.png) | ![Chime Pug left](previews/chime_pug-left.png) |
| Right | Top | Bottom |
| ![Chime Pug right](previews/chime_pug-right.png) | ![Chime Pug top](previews/chime_pug-top.png) | ![Chime Pug bottom](previews/chime_pug-bottom.png) |

## Artwork

| Editor texture | [32 px icon](chime_pug.png) |
| --- | --- |
| ![Chime Pug texture](previews/chime_pug-texture.png) | ![Chime Pug icon](previews/chime_pug-icon.png) |

[Geometry](RP/models/entity/chime_pug.geo.json) · [Animation](RP/animations/chime_pug.animation.json) · [Emissive texture](RP/textures/entity/chime_pug.png) · [Behavior](BP/entities/chime_pug.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
