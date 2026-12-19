# Inkquill Hedgehog

A hedgehog keeps the station quills in its spines and lends them out for signatures. It counts them back in every evening.

![Inkquill Hedgehog 3d](previews/inkquill_hedgehog-3d.png)

[Standalone add-on](inkquill_hedgehog.mcaddon) · [Blockbench project](inkquill_hedgehog.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:inkquill_hedgehog ~ ~ ~`. This creature rig has 9 bones and 36 cubes. The entity has 10 health. It plays `curl` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.1 s

![inkquill_hedgehog full animation reel](previews/inkquill_hedgehog-all.gif)

idle → trundle ×4 → curl → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/inkquill_hedgehog-idle.gif) · 2.8 s · loop | [Trundle](previews/inkquill_hedgehog-trundle.gif) · 0.6 s · loop |
|:---:|:---:|
| ![inkquill_hedgehog idle](previews/inkquill_hedgehog-idle.gif) | ![inkquill_hedgehog trundle](previews/inkquill_hedgehog-trundle.gif) |

| [Curl](previews/inkquill_hedgehog-curl.gif) · 3 s · hold | [Hit](previews/inkquill_hedgehog-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![inkquill_hedgehog curl](previews/inkquill_hedgehog-curl.gif) | ![inkquill_hedgehog hit](previews/inkquill_hedgehog-hit.gif) |

[Death](previews/inkquill_hedgehog-death.gif) · 1.6 s · hold

![inkquill_hedgehog death](previews/inkquill_hedgehog-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Inkquill Hedgehog front](previews/inkquill_hedgehog-front.png) | ![Inkquill Hedgehog back](previews/inkquill_hedgehog-back.png) | ![Inkquill Hedgehog left](previews/inkquill_hedgehog-left.png) |
| Right | Top | Bottom |
| ![Inkquill Hedgehog right](previews/inkquill_hedgehog-right.png) | ![Inkquill Hedgehog top](previews/inkquill_hedgehog-top.png) | ![Inkquill Hedgehog bottom](previews/inkquill_hedgehog-bottom.png) |

## Artwork

| Editor texture | [32 px icon](inkquill_hedgehog.png) |
| --- | --- |
| ![Inkquill Hedgehog texture](previews/inkquill_hedgehog-texture.png) | ![Inkquill Hedgehog icon](previews/inkquill_hedgehog-icon.png) |

[Geometry](RP/models/entity/inkquill_hedgehog.geo.json) · [Animation](RP/animations/inkquill_hedgehog.animation.json) · [Emissive texture](RP/textures/entity/inkquill_hedgehog.png) · [Behavior](BP/entities/inkquill_hedgehog.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
