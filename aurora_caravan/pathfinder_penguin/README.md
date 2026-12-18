# Pathfinder Penguin

A penguin in an orange parka cuts steps for everyone behind it. It has never been lost, only early.

![Pathfinder Penguin 3d](previews/pathfinder_penguin-3d.png)

Download the [standalone add-on](pathfinder_penguin.mcaddon), open the [Blockbench project](pathfinder_penguin.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:pathfinder_penguin ~ ~ ~`. This creature rig has 8 bones and 57 cubes. The entity has 24 health. It plays `chip` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.1 s

![pathfinder_penguin full animation reel](previews/pathfinder_penguin-all.gif)

idle → walk ×3 → chip → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/pathfinder_penguin-idle.gif) · 3.2 s · loop | [Walk](previews/pathfinder_penguin-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![pathfinder_penguin idle](previews/pathfinder_penguin-idle.gif) | ![pathfinder_penguin walk](previews/pathfinder_penguin-walk.gif) |

| [Chip](previews/pathfinder_penguin-chip.gif) · 2.4 s · hold | [Hit](previews/pathfinder_penguin-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![pathfinder_penguin chip](previews/pathfinder_penguin-chip.gif) | ![pathfinder_penguin hit](previews/pathfinder_penguin-hit.gif) |

[Death](previews/pathfinder_penguin-death.gif) · 1.8 s · hold

![pathfinder_penguin death](previews/pathfinder_penguin-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Pathfinder Penguin front](previews/pathfinder_penguin-front.png) | ![Pathfinder Penguin back](previews/pathfinder_penguin-back.png) | ![Pathfinder Penguin left](previews/pathfinder_penguin-left.png) |
| Right | Top | Bottom |
| ![Pathfinder Penguin right](previews/pathfinder_penguin-right.png) | ![Pathfinder Penguin top](previews/pathfinder_penguin-top.png) | ![Pathfinder Penguin bottom](previews/pathfinder_penguin-bottom.png) |

## Artwork

| Editor texture | [32 px icon](pathfinder_penguin.png) |
| --- | --- |
| ![Pathfinder Penguin texture](previews/pathfinder_penguin-texture.png) | ![Pathfinder Penguin icon](previews/pathfinder_penguin-icon.png) |

Source files: [Geometry](RP/models/entity/pathfinder_penguin.geo.json), [Animation](RP/animations/pathfinder_penguin.animation.json), [Emissive texture](RP/textures/entity/pathfinder_penguin.png), [Behavior](BP/entities/pathfinder_penguin.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
