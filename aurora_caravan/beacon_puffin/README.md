# Beacon Puffin

A puffin carries a little aurora lamp on a cord around its neck. It stands at the edge of the ice and bows the caravan across.

![Beacon Puffin 3d](previews/beacon_puffin-3d.png)

Download the [standalone add-on](beacon_puffin.mcaddon), open the [Blockbench project](beacon_puffin.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:beacon_puffin ~ ~ ~`. This creature rig has 21 bones and 53 cubes. The entity has 10 health. It plays `bow` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.7 s

![beacon_puffin full animation reel](previews/beacon_puffin-all.gif)

idle → walk ×3 → bow → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/beacon_puffin-idle.gif) · 4.2 s · loop | [Walk](previews/beacon_puffin-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![beacon_puffin idle](previews/beacon_puffin-idle.gif) | ![beacon_puffin walk](previews/beacon_puffin-walk.gif) |

| [Bow](previews/beacon_puffin-bow.gif) · 4.4 s · hold | [Hit](previews/beacon_puffin-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![beacon_puffin bow](previews/beacon_puffin-bow.gif) | ![beacon_puffin hit](previews/beacon_puffin-hit.gif) |

[Death](previews/beacon_puffin-death.gif) · 2.4 s · hold

![beacon_puffin death](previews/beacon_puffin-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Beacon Puffin front](previews/beacon_puffin-front.png) | ![Beacon Puffin back](previews/beacon_puffin-back.png) | ![Beacon Puffin left](previews/beacon_puffin-left.png) |
| Right | Top | Bottom |
| ![Beacon Puffin right](previews/beacon_puffin-right.png) | ![Beacon Puffin top](previews/beacon_puffin-top.png) | ![Beacon Puffin bottom](previews/beacon_puffin-bottom.png) |

## Artwork

| Editor texture | [32 px icon](beacon_puffin.png) |
| --- | --- |
| ![Beacon Puffin texture](previews/beacon_puffin-texture.png) | ![Beacon Puffin icon](previews/beacon_puffin-icon.png) |

Source files: [Geometry](RP/models/entity/beacon_puffin.geo.json), [Animation](RP/animations/beacon_puffin.animation.json), [Emissive texture](RP/textures/entity/beacon_puffin.png), [Behavior](BP/entities/beacon_puffin.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
