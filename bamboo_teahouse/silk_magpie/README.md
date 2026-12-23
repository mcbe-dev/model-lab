# Silk Magpie

A magpie folded from kitchen silk. It carries orders from the valley and returns with gossip.

![Silk Magpie 3d](previews/silk_magpie-3d.png)

[Standalone add-on](silk_magpie.mcaddon) · [Blockbench project](silk_magpie.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:silk_magpie ~ ~ ~`. This creature rig has 30 bones and 85 cubes. The entity has 14 health. It plays `swoop` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.3 s

![silk_magpie full animation reel](previews/silk_magpie-all.gif)

idle → fly ×2 → swoop → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/silk_magpie-idle.gif) · 3.2 s · loop | [Fly](previews/silk_magpie-fly.gif) · 1.4 s · loop |
|:---:|:---:|
| ![silk_magpie idle](previews/silk_magpie-idle.gif) | ![silk_magpie fly](previews/silk_magpie-fly.gif) |

| [Swoop](previews/silk_magpie-swoop.gif) · 2.4 s · hold | [Hit](previews/silk_magpie-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![silk_magpie swoop](previews/silk_magpie-swoop.gif) | ![silk_magpie hit](previews/silk_magpie-hit.gif) |

[Death](previews/silk_magpie-death.gif) · 2.6 s · hold

![silk_magpie death](previews/silk_magpie-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Silk Magpie front](previews/silk_magpie-front.png) | ![Silk Magpie back](previews/silk_magpie-back.png) | ![Silk Magpie left](previews/silk_magpie-left.png) |
| Right | Top | Bottom |
| ![Silk Magpie right](previews/silk_magpie-right.png) | ![Silk Magpie top](previews/silk_magpie-top.png) | ![Silk Magpie bottom](previews/silk_magpie-bottom.png) |

## Artwork

| Editor texture | [32 px icon](silk_magpie.png) |
| --- | --- |
| ![Silk Magpie texture](previews/silk_magpie-texture.png) | ![Silk Magpie icon](previews/silk_magpie-icon.png) |

[Geometry](RP/models/entity/silk_magpie.geo.json) · [Animation](RP/animations/silk_magpie.animation.json) · [Emissive texture](RP/textures/entity/silk_magpie.png) · [Behavior](BP/entities/silk_magpie.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
