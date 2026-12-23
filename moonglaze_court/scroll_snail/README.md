# Scroll Snail

A snail carries the court records in its shell. Each turn of the spiral holds one year.

![Scroll Snail 3d](previews/scroll_snail-3d.png)

[Standalone add-on](scroll_snail.mcaddon) · [Blockbench project](scroll_snail.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:scroll_snail ~ ~ ~`. This creature rig has 35 bones and 136 cubes. The entity has 22 health. It plays `tuck` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.55 s

![scroll_snail full animation reel](previews/scroll_snail-all.gif)

idle → crawl → tuck → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/scroll_snail-idle.gif) · 3.2 s · loop | [Crawl](previews/scroll_snail-crawl.gif) · 2 s · loop |
|:---:|:---:|
| ![scroll_snail idle](previews/scroll_snail-idle.gif) | ![scroll_snail crawl](previews/scroll_snail-crawl.gif) |

| [Tuck](previews/scroll_snail-tuck.gif) · 3.4 s · hold | [Hit](previews/scroll_snail-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![scroll_snail tuck](previews/scroll_snail-tuck.gif) | ![scroll_snail hit](previews/scroll_snail-hit.gif) |

[Death](previews/scroll_snail-death.gif) · 2.6 s · hold

![scroll_snail death](previews/scroll_snail-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Scroll Snail front](previews/scroll_snail-front.png) | ![Scroll Snail back](previews/scroll_snail-back.png) | ![Scroll Snail left](previews/scroll_snail-left.png) |
| Right | Top | Bottom |
| ![Scroll Snail right](previews/scroll_snail-right.png) | ![Scroll Snail top](previews/scroll_snail-top.png) | ![Scroll Snail bottom](previews/scroll_snail-bottom.png) |

## Artwork

| Editor texture | [32 px icon](scroll_snail.png) |
| --- | --- |
| ![Scroll Snail texture](previews/scroll_snail-texture.png) | ![Scroll Snail icon](previews/scroll_snail-icon.png) |

[Geometry](RP/models/entity/scroll_snail.geo.json) · [Animation](RP/animations/scroll_snail.animation.json) · [Emissive texture](RP/textures/entity/scroll_snail.png) · [Behavior](BP/entities/scroll_snail.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
