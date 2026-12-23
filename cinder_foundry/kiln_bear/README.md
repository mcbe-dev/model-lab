# Kiln Bear

A bear that carries a kiln on its back and keeps it lit with the fat of the winter. The night crew warms their hands on the firebox and the bear lets them.

![Kiln Bear 3d](previews/kiln_bear-3d.png)

[Standalone add-on](kiln_bear.mcaddon) · [Blockbench project](kiln_bear.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:kiln_bear ~ ~ ~`. This creature rig has 30 bones and 69 cubes. The entity has 60 health. It plays `rear` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.8 s

![kiln_bear full animation reel](previews/kiln_bear-all.gif)

idle → walk ×2 → rear → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/kiln_bear-idle.gif) · 4.4 s · loop | [Walk](previews/kiln_bear-walk.gif) · 1.15 s · loop |
|:---:|:---:|
| ![kiln_bear idle](previews/kiln_bear-idle.gif) | ![kiln_bear walk](previews/kiln_bear-walk.gif) |

| [Rear](previews/kiln_bear-rear.gif) · 3.2 s · hold | [Hit](previews/kiln_bear-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![kiln_bear rear](previews/kiln_bear-rear.gif) | ![kiln_bear hit](previews/kiln_bear-hit.gif) |

[Death](previews/kiln_bear-death.gif) · 2.6 s · hold

![kiln_bear death](previews/kiln_bear-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Kiln Bear front](previews/kiln_bear-front.png) | ![Kiln Bear back](previews/kiln_bear-back.png) | ![Kiln Bear left](previews/kiln_bear-left.png) |
| Right | Top | Bottom |
| ![Kiln Bear right](previews/kiln_bear-right.png) | ![Kiln Bear top](previews/kiln_bear-top.png) | ![Kiln Bear bottom](previews/kiln_bear-bottom.png) |

## Artwork

| Editor texture | [32 px icon](kiln_bear.png) |
| --- | --- |
| ![Kiln Bear texture](previews/kiln_bear-texture.png) | ![Kiln Bear icon](previews/kiln_bear-icon.png) |

[Geometry](RP/models/entity/kiln_bear.geo.json) · [Animation](RP/animations/kiln_bear.animation.json) · [Emissive texture](RP/textures/entity/kiln_bear.png) · [Behavior](BP/entities/kiln_bear.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
