# Tassel Crane

A crane keeps the hours of the court. Two glass tassels hang from its crown and ring when it bows to the moon.

![Tassel Crane 3d](previews/tassel_crane-3d.png)

[Standalone add-on](tassel_crane.mcaddon) · [Blockbench project](tassel_crane.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:tassel_crane ~ ~ ~`. This creature rig has 36 bones and 138 cubes. The entity has 24 health. It plays `bow` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.9 s

![tassel_crane full animation reel](previews/tassel_crane-all.gif)

idle → walk ×2 → bow → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/tassel_crane-idle.gif) · 4.2 s · loop | [Walk](previews/tassel_crane-walk.gif) · 1.3 s · loop |
|:---:|:---:|
| ![tassel_crane idle](previews/tassel_crane-idle.gif) | ![tassel_crane walk](previews/tassel_crane-walk.gif) |

| [Bow](previews/tassel_crane-bow.gif) · 3.2 s · hold | [Hit](previews/tassel_crane-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![tassel_crane bow](previews/tassel_crane-bow.gif) | ![tassel_crane hit](previews/tassel_crane-hit.gif) |

[Death](previews/tassel_crane-death.gif) · 2.6 s · hold

![tassel_crane death](previews/tassel_crane-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Tassel Crane front](previews/tassel_crane-front.png) | ![Tassel Crane back](previews/tassel_crane-back.png) | ![Tassel Crane left](previews/tassel_crane-left.png) |
| Right | Top | Bottom |
| ![Tassel Crane right](previews/tassel_crane-right.png) | ![Tassel Crane top](previews/tassel_crane-top.png) | ![Tassel Crane bottom](previews/tassel_crane-bottom.png) |

## Artwork

| Editor texture | [32 px icon](tassel_crane.png) |
| --- | --- |
| ![Tassel Crane texture](previews/tassel_crane-texture.png) | ![Tassel Crane icon](previews/tassel_crane-icon.png) |

[Geometry](RP/models/entity/tassel_crane.geo.json) · [Animation](RP/animations/tassel_crane.animation.json) · [Emissive texture](RP/textures/entity/tassel_crane.png) · [Behavior](BP/entities/tassel_crane.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
