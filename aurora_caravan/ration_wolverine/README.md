# Ration Wolverine

A wolverine stole the biscuit tin on the first night and has carried it ever since. It shares, eventually, one biscuit at a time.

![Ration Wolverine 3d](previews/ration_wolverine-3d.png)

Download the [standalone add-on](ration_wolverine.mcaddon), open the [Blockbench project](ration_wolverine.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:ration_wolverine ~ ~ ~`. This creature rig has 32 bones and 64 cubes. The entity has 24 health. It plays `snack` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 15.75 s

![ration_wolverine full animation reel](previews/ration_wolverine-all.gif)

idle → lope ×3 → snack → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/ration_wolverine-idle.gif) · 4.4 s · loop | [Lope](previews/ration_wolverine-lope.gif) · 0.85 s · loop |
|:---:|:---:|
| ![ration_wolverine idle](previews/ration_wolverine-idle.gif) | ![ration_wolverine lope](previews/ration_wolverine-lope.gif) |

| [Snack](previews/ration_wolverine-snack.gif) · 5.2 s · hold | [Hit](previews/ration_wolverine-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![ration_wolverine snack](previews/ration_wolverine-snack.gif) | ![ration_wolverine hit](previews/ration_wolverine-hit.gif) |

[Death](previews/ration_wolverine-death.gif) · 2.3 s · hold

![ration_wolverine death](previews/ration_wolverine-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Ration Wolverine front](previews/ration_wolverine-front.png) | ![Ration Wolverine back](previews/ration_wolverine-back.png) | ![Ration Wolverine left](previews/ration_wolverine-left.png) |
| Right | Top | Bottom |
| ![Ration Wolverine right](previews/ration_wolverine-right.png) | ![Ration Wolverine top](previews/ration_wolverine-top.png) | ![Ration Wolverine bottom](previews/ration_wolverine-bottom.png) |

## Artwork

| Editor texture | [32 px icon](ration_wolverine.png) |
| --- | --- |
| ![Ration Wolverine texture](previews/ration_wolverine-texture.png) | ![Ration Wolverine icon](previews/ration_wolverine-icon.png) |

Source files: [Geometry](RP/models/entity/ration_wolverine.geo.json), [Animation](RP/animations/ration_wolverine.animation.json), [Emissive texture](RP/textures/entity/ration_wolverine.png), [Behavior](BP/entities/ration_wolverine.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
