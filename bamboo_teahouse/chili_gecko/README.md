# Chili Gecko

A gecko that naps in the spice drawer. Its tail curls tighter as the day gets hotter.

![Chili Gecko 3d](previews/chili_gecko-3d.png)

[Standalone add-on](chili_gecko.mcaddon) · [Blockbench project](chili_gecko.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:chili_gecko ~ ~ ~`. This creature rig has 29 bones and 79 cubes. The entity has 12 health. It plays `spice` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.9 s

![chili_gecko full animation reel](previews/chili_gecko-all.gif)

idle → walk ×3 → spice → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/chili_gecko-idle.gif) · 4 s · loop | [Walk](previews/chili_gecko-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![chili_gecko idle](previews/chili_gecko-idle.gif) | ![chili_gecko walk](previews/chili_gecko-walk.gif) |

| [Spice](previews/chili_gecko-spice.gif) · 2.8 s · hold | [Hit](previews/chili_gecko-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![chili_gecko spice](previews/chili_gecko-spice.gif) | ![chili_gecko hit](previews/chili_gecko-hit.gif) |

[Death](previews/chili_gecko-death.gif) · 2.4 s · hold

![chili_gecko death](previews/chili_gecko-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Chili Gecko front](previews/chili_gecko-front.png) | ![Chili Gecko back](previews/chili_gecko-back.png) | ![Chili Gecko left](previews/chili_gecko-left.png) |
| Right | Top | Bottom |
| ![Chili Gecko right](previews/chili_gecko-right.png) | ![Chili Gecko top](previews/chili_gecko-top.png) | ![Chili Gecko bottom](previews/chili_gecko-bottom.png) |

## Artwork

| Editor texture | [32 px icon](chili_gecko.png) |
| --- | --- |
| ![Chili Gecko texture](previews/chili_gecko-texture.png) | ![Chili Gecko icon](previews/chili_gecko-icon.png) |

[Geometry](RP/models/entity/chili_gecko.geo.json) · [Animation](RP/animations/chili_gecko.animation.json) · [Emissive texture](RP/textures/entity/chili_gecko.png) · [Behavior](BP/entities/chili_gecko.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
