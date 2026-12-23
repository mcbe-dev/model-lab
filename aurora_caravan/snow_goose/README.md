# Snow Goose

A snow goose takes the roll call at every camp and honks at whoever is late. It wears the caravan scarf as a badge of office.

![Snow Goose 3d](previews/snow_goose-3d.png)

Download the [standalone add-on](snow_goose.mcaddon), open the [Blockbench project](snow_goose.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:snow_goose ~ ~ ~`. This creature rig has 32 bones and 55 cubes. The entity has 14 health. It plays `honk` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 15.75 s

![snow_goose full animation reel](previews/snow_goose-all.gif)

idle → walk ×3 → honk → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/snow_goose-idle.gif) · 4.6 s · loop | [Walk](previews/snow_goose-walk.gif) · 0.95 s · loop |
|:---:|:---:|
| ![snow_goose idle](previews/snow_goose-idle.gif) | ![snow_goose walk](previews/snow_goose-walk.gif) |

| [Honk](previews/snow_goose-honk.gif) · 4.6 s · hold | [Hit](previews/snow_goose-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![snow_goose honk](previews/snow_goose-honk.gif) | ![snow_goose hit](previews/snow_goose-hit.gif) |

[Death](previews/snow_goose-death.gif) · 2.4 s · hold

![snow_goose death](previews/snow_goose-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Snow Goose front](previews/snow_goose-front.png) | ![Snow Goose back](previews/snow_goose-back.png) | ![Snow Goose left](previews/snow_goose-left.png) |
| Right | Top | Bottom |
| ![Snow Goose right](previews/snow_goose-right.png) | ![Snow Goose top](previews/snow_goose-top.png) | ![Snow Goose bottom](previews/snow_goose-bottom.png) |

## Artwork

| Editor texture | [32 px icon](snow_goose.png) |
| --- | --- |
| ![Snow Goose texture](previews/snow_goose-texture.png) | ![Snow Goose icon](previews/snow_goose-icon.png) |

Source files: [Geometry](RP/models/entity/snow_goose.geo.json), [Animation](RP/animations/snow_goose.animation.json), [Emissive texture](RP/textures/entity/snow_goose.png), [Behavior](BP/entities/snow_goose.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
