# Marker Hare

An arctic hare runs ahead with the trail markers in its saddle pack. It thumps the ice twice where the crust is thin.

![Marker Hare 3d](previews/marker_hare-3d.png)

Download the [standalone add-on](marker_hare.mcaddon), open the [Blockbench project](marker_hare.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:marker_hare ~ ~ ~`. This creature rig has 42 bones and 79 cubes. The entity has 12 health. It plays `thump` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.3 s

![marker_hare full animation reel](previews/marker_hare-all.gif)

idle → hop ×3 → thump → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/marker_hare-idle.gif) · 3.2 s · loop | [Hop](previews/marker_hare-hop.gif) · 0.8 s · loop |
|:---:|:---:|
| ![marker_hare idle](previews/marker_hare-idle.gif) | ![marker_hare hop](previews/marker_hare-hop.gif) |

| [Thump](previews/marker_hare-thump.gif) · 2.4 s · hold | [Hit](previews/marker_hare-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![marker_hare thump](previews/marker_hare-thump.gif) | ![marker_hare hit](previews/marker_hare-hit.gif) |

[Death](previews/marker_hare-death.gif) · 2 s · hold

![marker_hare death](previews/marker_hare-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Marker Hare front](previews/marker_hare-front.png) | ![Marker Hare back](previews/marker_hare-back.png) | ![Marker Hare left](previews/marker_hare-left.png) |
| Right | Top | Bottom |
| ![Marker Hare right](previews/marker_hare-right.png) | ![Marker Hare top](previews/marker_hare-top.png) | ![Marker Hare bottom](previews/marker_hare-bottom.png) |

## Artwork

| Editor texture | [32 px icon](marker_hare.png) |
| --- | --- |
| ![Marker Hare texture](previews/marker_hare-texture.png) | ![Marker Hare icon](previews/marker_hare-icon.png) |

Source files: [Geometry](RP/models/entity/marker_hare.geo.json), [Animation](RP/animations/marker_hare.animation.json), [Emissive texture](RP/textures/entity/marker_hare.png), [Behavior](BP/entities/marker_hare.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
