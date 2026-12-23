# Kiln Hatchling

A young maw, still warm from the kiln. It practices its roar on the snails and has never frightened one.

![Kiln Hatchling 3d](previews/kiln_hatchling-3d.png)

[Standalone add-on](kiln_hatchling.mcaddon) · [Blockbench project](kiln_hatchling.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:kiln_hatchling ~ ~ ~`. This juvenile rig has 34 bones and 124 cubes. The entity has 20 health. It plays `roar` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.1 s

![kiln_hatchling full animation reel](previews/kiln_hatchling-all.gif)

idle → walk ×4 → roar → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/kiln_hatchling-idle.gif) · 2.8 s · loop | [Walk](previews/kiln_hatchling-walk.gif) · 0.6 s · loop |
|:---:|:---:|
| ![kiln_hatchling idle](previews/kiln_hatchling-idle.gif) | ![kiln_hatchling walk](previews/kiln_hatchling-walk.gif) |

| [Roar](previews/kiln_hatchling-roar.gif) · 2.4 s · hold | [Hit](previews/kiln_hatchling-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![kiln_hatchling roar](previews/kiln_hatchling-roar.gif) | ![kiln_hatchling hit](previews/kiln_hatchling-hit.gif) |

[Death](previews/kiln_hatchling-death.gif) · 2.2 s · hold

![kiln_hatchling death](previews/kiln_hatchling-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Kiln Hatchling front](previews/kiln_hatchling-front.png) | ![Kiln Hatchling back](previews/kiln_hatchling-back.png) | ![Kiln Hatchling left](previews/kiln_hatchling-left.png) |
| Right | Top | Bottom |
| ![Kiln Hatchling right](previews/kiln_hatchling-right.png) | ![Kiln Hatchling top](previews/kiln_hatchling-top.png) | ![Kiln Hatchling bottom](previews/kiln_hatchling-bottom.png) |

## Artwork

| Editor texture | [32 px icon](kiln_hatchling.png) |
| --- | --- |
| ![Kiln Hatchling texture](previews/kiln_hatchling-texture.png) | ![Kiln Hatchling icon](previews/kiln_hatchling-icon.png) |

[Geometry](RP/models/entity/kiln_hatchling.geo.json) · [Animation](RP/animations/kiln_hatchling.animation.json) · [Emissive texture](RP/textures/entity/kiln_hatchling.png) · [Behavior](BP/entities/kiln_hatchling.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
