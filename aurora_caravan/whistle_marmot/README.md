# Whistle Marmot

A hoary marmot stands guard on the rocks by the trail. One whistle means snow is coming, and two mean somebody opened the cocoa.

![Whistle Marmot 3d](previews/whistle_marmot-3d.png)

Download the [standalone add-on](whistle_marmot.mcaddon), open the [Blockbench project](whistle_marmot.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:whistle_marmot ~ ~ ~`. This creature rig has 36 bones and 68 cubes. The entity has 14 health. It plays `whistle` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 15.4 s

![whistle_marmot full animation reel](previews/whistle_marmot-all.gif)

idle → walk ×3 → whistle → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/whistle_marmot-idle.gif) · 4.2 s · loop | [Walk](previews/whistle_marmot-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![whistle_marmot idle](previews/whistle_marmot-idle.gif) | ![whistle_marmot walk](previews/whistle_marmot-walk.gif) |

| [Whistle](previews/whistle_marmot-whistle.gif) · 5.2 s · hold | [Hit](previews/whistle_marmot-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![whistle_marmot whistle](previews/whistle_marmot-whistle.gif) | ![whistle_marmot hit](previews/whistle_marmot-hit.gif) |

[Death](previews/whistle_marmot-death.gif) · 2.3 s · hold

![whistle_marmot death](previews/whistle_marmot-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Whistle Marmot front](previews/whistle_marmot-front.png) | ![Whistle Marmot back](previews/whistle_marmot-back.png) | ![Whistle Marmot left](previews/whistle_marmot-left.png) |
| Right | Top | Bottom |
| ![Whistle Marmot right](previews/whistle_marmot-right.png) | ![Whistle Marmot top](previews/whistle_marmot-top.png) | ![Whistle Marmot bottom](previews/whistle_marmot-bottom.png) |

## Artwork

| Editor texture | [32 px icon](whistle_marmot.png) |
| --- | --- |
| ![Whistle Marmot texture](previews/whistle_marmot-texture.png) | ![Whistle Marmot icon](previews/whistle_marmot-icon.png) |

Source files: [Geometry](RP/models/entity/whistle_marmot.geo.json), [Animation](RP/animations/whistle_marmot.animation.json), [Emissive texture](RP/textures/entity/whistle_marmot.png), [Behavior](BP/entities/whistle_marmot.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
