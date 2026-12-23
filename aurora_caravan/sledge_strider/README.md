# Sledge Strider

A brass walker on four snowshoes hauls the heavy crates across the crevasse field. The aurora light on its mast shows how much steam is left.

![Sledge Strider 3d](previews/sledge_strider-3d.png)

Download the [standalone add-on](sledge_strider.mcaddon), open the [Blockbench project](sledge_strider.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:sledge_strider ~ ~ ~`. This creature rig has 35 bones and 79 cubes. The entity has 30 health. It plays `scan` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 16.9 s

![sledge_strider full animation reel](previews/sledge_strider-all.gif)

idle → walk ×2 → scan → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/sledge_strider-idle.gif) · 4.8 s · loop | [Walk](previews/sledge_strider-walk.gif) · 1.4 s · loop |
|:---:|:---:|
| ![sledge_strider idle](previews/sledge_strider-idle.gif) | ![sledge_strider walk](previews/sledge_strider-walk.gif) |

| [Scan](previews/sledge_strider-scan.gif) · 5.4 s · hold | [Hit](previews/sledge_strider-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![sledge_strider scan](previews/sledge_strider-scan.gif) | ![sledge_strider hit](previews/sledge_strider-hit.gif) |

[Death](previews/sledge_strider-death.gif) · 2.6 s · hold

![sledge_strider death](previews/sledge_strider-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Sledge Strider front](previews/sledge_strider-front.png) | ![Sledge Strider back](previews/sledge_strider-back.png) | ![Sledge Strider left](previews/sledge_strider-left.png) |
| Right | Top | Bottom |
| ![Sledge Strider right](previews/sledge_strider-right.png) | ![Sledge Strider top](previews/sledge_strider-top.png) | ![Sledge Strider bottom](previews/sledge_strider-bottom.png) |

## Artwork

| Editor texture | [32 px icon](sledge_strider.png) |
| --- | --- |
| ![Sledge Strider texture](previews/sledge_strider-texture.png) | ![Sledge Strider icon](previews/sledge_strider-icon.png) |

Source files: [Geometry](RP/models/entity/sledge_strider.geo.json), [Animation](RP/animations/sledge_strider.animation.json), [Emissive texture](RP/textures/entity/sledge_strider.png), [Behavior](BP/entities/sledge_strider.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
