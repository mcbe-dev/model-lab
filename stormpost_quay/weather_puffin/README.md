# Weather Puffin

A puffin wears a weather vane on its cap and reads the wind for the morning flights. It is right four days in five and loud on all five.

![Weather Puffin 3d](previews/weather_puffin-3d.png)

[Standalone add-on](weather_puffin.mcaddon) · [Blockbench project](weather_puffin.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:weather_puffin ~ ~ ~`. This creature rig has 8 bones and 24 cubes. The entity has 8 health. It plays `forecast` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.9 s

![weather_puffin full animation reel](previews/weather_puffin-all.gif)

idle → waddle ×4 → forecast → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/weather_puffin-idle.gif) · 2.6 s · loop | [Waddle](previews/weather_puffin-waddle.gif) · 0.6 s · loop |
|:---:|:---:|
| ![weather_puffin idle](previews/weather_puffin-idle.gif) | ![weather_puffin waddle](previews/weather_puffin-waddle.gif) |

| [Forecast](previews/weather_puffin-forecast.gif) · 3 s · hold | [Hit](previews/weather_puffin-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![weather_puffin forecast](previews/weather_puffin-forecast.gif) | ![weather_puffin hit](previews/weather_puffin-hit.gif) |

[Death](previews/weather_puffin-death.gif) · 1.6 s · hold

![weather_puffin death](previews/weather_puffin-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Weather Puffin front](previews/weather_puffin-front.png) | ![Weather Puffin back](previews/weather_puffin-back.png) | ![Weather Puffin left](previews/weather_puffin-left.png) |
| Right | Top | Bottom |
| ![Weather Puffin right](previews/weather_puffin-right.png) | ![Weather Puffin top](previews/weather_puffin-top.png) | ![Weather Puffin bottom](previews/weather_puffin-bottom.png) |

## Artwork

| Editor texture | [32 px icon](weather_puffin.png) |
| --- | --- |
| ![Weather Puffin texture](previews/weather_puffin-texture.png) | ![Weather Puffin icon](previews/weather_puffin-icon.png) |

[Geometry](RP/models/entity/weather_puffin.geo.json) · [Animation](RP/animations/weather_puffin.animation.json) · [Emissive texture](RP/textures/entity/weather_puffin.png) · [Behavior](BP/entities/weather_puffin.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
