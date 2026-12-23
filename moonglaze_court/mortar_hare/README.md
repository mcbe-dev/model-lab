# Mortar Hare

The hare from the moon came down with its mortar. It grinds fallen moonlight into the glaze that keeps the court blue.

![Mortar Hare 3d](previews/mortar_hare-3d.png)

[Standalone add-on](mortar_hare.mcaddon) · [Blockbench project](mortar_hare.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:mortar_hare ~ ~ ~`. This creature rig has 30 bones and 126 cubes. The entity has 14 health. It plays `pound` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.5 s

![mortar_hare full animation reel](previews/mortar_hare-all.gif)

idle → hop ×3 → pound → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/mortar_hare-idle.gif) · 3.6 s · loop | [Hop](previews/mortar_hare-hop.gif) · 1 s · loop |
|:---:|:---:|
| ![mortar_hare idle](previews/mortar_hare-idle.gif) | ![mortar_hare hop](previews/mortar_hare-hop.gif) |

| [Pound](previews/mortar_hare-pound.gif) · 3 s · hold | [Hit](previews/mortar_hare-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![mortar_hare pound](previews/mortar_hare-pound.gif) | ![mortar_hare hit](previews/mortar_hare-hit.gif) |

[Death](previews/mortar_hare-death.gif) · 2.6 s · hold

![mortar_hare death](previews/mortar_hare-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Mortar Hare front](previews/mortar_hare-front.png) | ![Mortar Hare back](previews/mortar_hare-back.png) | ![Mortar Hare left](previews/mortar_hare-left.png) |
| Right | Top | Bottom |
| ![Mortar Hare right](previews/mortar_hare-right.png) | ![Mortar Hare top](previews/mortar_hare-top.png) | ![Mortar Hare bottom](previews/mortar_hare-bottom.png) |

## Artwork

| Editor texture | [32 px icon](mortar_hare.png) |
| --- | --- |
| ![Mortar Hare texture](previews/mortar_hare-texture.png) | ![Mortar Hare icon](previews/mortar_hare-icon.png) |

[Geometry](RP/models/entity/mortar_hare.geo.json) · [Animation](RP/animations/mortar_hare.animation.json) · [Emissive texture](RP/textures/entity/mortar_hare.png) · [Behavior](BP/entities/mortar_hare.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
