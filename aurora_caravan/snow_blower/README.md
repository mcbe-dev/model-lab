# Snow Blower

A stove on four wheels with a striped auger across its nose. It chews through the drifts ahead of the sleds and throws the snow high over its shoulder.

![Snow Blower 3d](previews/snow_blower-3d.png)

Download the [standalone add-on](snow_blower.mcaddon), open the [Blockbench project](snow_blower.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:snow_blower ~ ~ ~`. This creature rig has 30 bones and 132 cubes. The entity has 34 health. It plays `blow` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 17.7 s

![snow_blower full animation reel](previews/snow_blower-all.gif)

idle → roll → blow → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/snow_blower-idle.gif) · 7 s · loop | [Roll](previews/snow_blower-roll.gif) · 2.2 s · loop |
|:---:|:---:|
| ![snow_blower idle](previews/snow_blower-idle.gif) | ![snow_blower roll](previews/snow_blower-roll.gif) |

| [Blow](previews/snow_blower-blow.gif) · 4.2 s · hold | [Hit](previews/snow_blower-hit.gif) · 0.6 s · hold |
|:---:|:---:|
| ![snow_blower blow](previews/snow_blower-blow.gif) | ![snow_blower hit](previews/snow_blower-hit.gif) |

[Death](previews/snow_blower-death.gif) · 2.8 s · hold

![snow_blower death](previews/snow_blower-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Snow Blower front](previews/snow_blower-front.png) | ![Snow Blower back](previews/snow_blower-back.png) | ![Snow Blower left](previews/snow_blower-left.png) |
| Right | Top | Bottom |
| ![Snow Blower right](previews/snow_blower-right.png) | ![Snow Blower top](previews/snow_blower-top.png) | ![Snow Blower bottom](previews/snow_blower-bottom.png) |

## Artwork

| Editor texture | [32 px icon](snow_blower.png) |
| --- | --- |
| ![Snow Blower texture](previews/snow_blower-texture.png) | ![Snow Blower icon](previews/snow_blower-icon.png) |

Source files: [Geometry](RP/models/entity/snow_blower.geo.json), [Animation](RP/animations/snow_blower.animation.json), [Emissive texture](RP/textures/entity/snow_blower.png), [Behavior](BP/entities/snow_blower.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
