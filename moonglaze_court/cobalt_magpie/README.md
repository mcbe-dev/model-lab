# Cobalt Magpie

A magpie dipped tail first in cobalt glaze. It collects every shard that falls from the broken columns and chatters at anyone who walks too close to its hoard.

![Cobalt Magpie 3d](previews/cobalt_magpie-3d.png)

[Standalone add-on](cobalt_magpie.mcaddon) · [Blockbench project](cobalt_magpie.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:cobalt_magpie ~ ~ ~`. This creature rig has 21 bones and 34 cubes. The entity has 8 health. It plays `peck` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.3 s

![cobalt_magpie full animation reel](previews/cobalt_magpie-all.gif)

idle → walk ×4 → peck → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/cobalt_magpie-idle.gif) · 3.2 s · loop | [Walk](previews/cobalt_magpie-walk.gif) · 0.6 s · loop |
|:---:|:---:|
| ![cobalt_magpie idle](previews/cobalt_magpie-idle.gif) | ![cobalt_magpie walk](previews/cobalt_magpie-walk.gif) |

| [Peck](previews/cobalt_magpie-peck.gif) · 2.4 s · hold | [Hit](previews/cobalt_magpie-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![cobalt_magpie peck](previews/cobalt_magpie-peck.gif) | ![cobalt_magpie hit](previews/cobalt_magpie-hit.gif) |

[Death](previews/cobalt_magpie-death.gif) · 2 s · hold

![cobalt_magpie death](previews/cobalt_magpie-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Cobalt Magpie front](previews/cobalt_magpie-front.png) | ![Cobalt Magpie back](previews/cobalt_magpie-back.png) | ![Cobalt Magpie left](previews/cobalt_magpie-left.png) |
| Right | Top | Bottom |
| ![Cobalt Magpie right](previews/cobalt_magpie-right.png) | ![Cobalt Magpie top](previews/cobalt_magpie-top.png) | ![Cobalt Magpie bottom](previews/cobalt_magpie-bottom.png) |

## Artwork

| Editor texture | [32 px icon](cobalt_magpie.png) |
| --- | --- |
| ![Cobalt Magpie texture](previews/cobalt_magpie-texture.png) | ![Cobalt Magpie icon](previews/cobalt_magpie-icon.png) |

[Geometry](RP/models/entity/cobalt_magpie.geo.json) · [Animation](RP/animations/cobalt_magpie.animation.json) · [Emissive texture](RP/textures/entity/cobalt_magpie.png) · [Behavior](BP/entities/cobalt_magpie.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
