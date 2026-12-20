# Snow Crawler

A stove on two caterpillar tracks pushes a plough blade ahead of the caravan. It clears the camp every morning and packs the snow into neat banks.

![Snow Crawler 3d](previews/snow_crawler-3d.png)

Download the [standalone add-on](snow_crawler.mcaddon), open the [Blockbench project](snow_crawler.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:snow_crawler ~ ~ ~`. This creature rig has 15 bones and 37 cubes. The entity has 36 health. It plays `plow` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.5 s

![snow_crawler full animation reel](previews/snow_crawler-all.gif)

idle → crawl ×2 → plow → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/snow_crawler-idle.gif) · 2.4 s · loop | [Crawl](previews/snow_crawler-crawl.gif) · 1.2 s · loop |
|:---:|:---:|
| ![snow_crawler idle](previews/snow_crawler-idle.gif) | ![snow_crawler crawl](previews/snow_crawler-crawl.gif) |

| [Plow](previews/snow_crawler-plow.gif) · 3.2 s · hold | [Hit](previews/snow_crawler-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![snow_crawler plow](previews/snow_crawler-plow.gif) | ![snow_crawler hit](previews/snow_crawler-hit.gif) |

[Death](previews/snow_crawler-death.gif) · 2.2 s · hold

![snow_crawler death](previews/snow_crawler-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Snow Crawler front](previews/snow_crawler-front.png) | ![Snow Crawler back](previews/snow_crawler-back.png) | ![Snow Crawler left](previews/snow_crawler-left.png) |
| Right | Top | Bottom |
| ![Snow Crawler right](previews/snow_crawler-right.png) | ![Snow Crawler top](previews/snow_crawler-top.png) | ![Snow Crawler bottom](previews/snow_crawler-bottom.png) |

## Artwork

| Editor texture | [32 px icon](snow_crawler.png) |
| --- | --- |
| ![Snow Crawler texture](previews/snow_crawler-texture.png) | ![Snow Crawler icon](previews/snow_crawler-icon.png) |

Source files: [Geometry](RP/models/entity/snow_crawler.geo.json), [Animation](RP/animations/snow_crawler.animation.json), [Emissive texture](RP/textures/entity/snow_crawler.png), [Behavior](BP/entities/snow_crawler.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
