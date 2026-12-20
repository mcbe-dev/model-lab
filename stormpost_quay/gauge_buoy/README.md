# Gauge Buoy

A harbour buoy that reads the weather. It floats just above the quay, counts the wind on its brass cups and rings its bell when a storm is close.

![Gauge Buoy 3d](previews/gauge_buoy-3d.png)

[Standalone add-on](gauge_buoy.mcaddon) · [Blockbench project](gauge_buoy.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:gauge_buoy ~ ~ ~`. This creature rig has 3 bones and 21 cubes. The entity has 24 health. It plays `toll` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.5 s

![gauge_buoy full animation reel](previews/gauge_buoy-all.gif)

idle → drift ×2 → toll → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/gauge_buoy-idle.gif) · 3 s · loop | [Drift](previews/gauge_buoy-drift.gif) · 1.5 s · loop |
|:---:|:---:|
| ![gauge_buoy idle](previews/gauge_buoy-idle.gif) | ![gauge_buoy drift](previews/gauge_buoy-drift.gif) |

| [Toll](previews/gauge_buoy-toll.gif) · 3 s · hold | [Hit](previews/gauge_buoy-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![gauge_buoy toll](previews/gauge_buoy-toll.gif) | ![gauge_buoy hit](previews/gauge_buoy-hit.gif) |

[Death](previews/gauge_buoy-death.gif) · 2.2 s · hold

![gauge_buoy death](previews/gauge_buoy-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Gauge Buoy front](previews/gauge_buoy-front.png) | ![Gauge Buoy back](previews/gauge_buoy-back.png) | ![Gauge Buoy left](previews/gauge_buoy-left.png) |
| Right | Top | Bottom |
| ![Gauge Buoy right](previews/gauge_buoy-right.png) | ![Gauge Buoy top](previews/gauge_buoy-top.png) | ![Gauge Buoy bottom](previews/gauge_buoy-bottom.png) |

## Artwork

| Editor texture | [32 px icon](gauge_buoy.png) |
| --- | --- |
| ![Gauge Buoy texture](previews/gauge_buoy-texture.png) | ![Gauge Buoy icon](previews/gauge_buoy-icon.png) |

[Geometry](RP/models/entity/gauge_buoy.geo.json) · [Animation](RP/animations/gauge_buoy.animation.json) · [Emissive texture](RP/textures/entity/gauge_buoy.png) · [Behavior](BP/entities/gauge_buoy.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
