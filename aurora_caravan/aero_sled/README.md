# Aero Sled

A stove on two long skis with a propeller on its tail. It tows the mail across the frozen lakes and leaves a plume of steam and powder behind it.

![Aero Sled 3d](previews/aero_sled-3d.png)

Download the [standalone add-on](aero_sled.mcaddon), open the [Blockbench project](aero_sled.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:aero_sled ~ ~ ~`. This creature rig has 6 bones and 31 cubes. The entity has 28 health. It plays `rev` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.3 s

![aero_sled full animation reel](previews/aero_sled-all.gif)

idle → glide ×3 → rev → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/aero_sled-idle.gif) · 2 s · loop | [Glide](previews/aero_sled-glide.gif) · 1 s · loop |
|:---:|:---:|
| ![aero_sled idle](previews/aero_sled-idle.gif) | ![aero_sled glide](previews/aero_sled-glide.gif) |

| [Rev](previews/aero_sled-rev.gif) · 2.8 s · hold | [Hit](previews/aero_sled-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![aero_sled rev](previews/aero_sled-rev.gif) | ![aero_sled hit](previews/aero_sled-hit.gif) |

[Death](previews/aero_sled-death.gif) · 2.2 s · hold

![aero_sled death](previews/aero_sled-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Aero Sled front](previews/aero_sled-front.png) | ![Aero Sled back](previews/aero_sled-back.png) | ![Aero Sled left](previews/aero_sled-left.png) |
| Right | Top | Bottom |
| ![Aero Sled right](previews/aero_sled-right.png) | ![Aero Sled top](previews/aero_sled-top.png) | ![Aero Sled bottom](previews/aero_sled-bottom.png) |

## Artwork

| Editor texture | [32 px icon](aero_sled.png) |
| --- | --- |
| ![Aero Sled texture](previews/aero_sled-texture.png) | ![Aero Sled icon](previews/aero_sled-icon.png) |

Source files: [Geometry](RP/models/entity/aero_sled.geo.json), [Animation](RP/animations/aero_sled.animation.json), [Emissive texture](RP/textures/entity/aero_sled.png), [Behavior](BP/entities/aero_sled.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
