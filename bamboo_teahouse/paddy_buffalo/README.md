# Paddy Buffalo

A water buffalo who brings the rice harvest up from the paddies in two tied sheaves. It is slow, patient and certain that the teahouse door is wide enough.

![Paddy Buffalo 3d](previews/paddy_buffalo-3d.png)

[Standalone add-on](paddy_buffalo.mcaddon) · [Blockbench project](paddy_buffalo.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:paddy_buffalo ~ ~ ~`. This creature rig has 12 bones and 27 cubes. The entity has 60 health. It plays `graze` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.9 s

![paddy_buffalo full animation reel](previews/paddy_buffalo-all.gif)

idle → walk ×2 → graze → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/paddy_buffalo-idle.gif) · 4.4 s · loop | [Walk](previews/paddy_buffalo-walk.gif) · 1.4 s · loop |
|:---:|:---:|
| ![paddy_buffalo idle](previews/paddy_buffalo-idle.gif) | ![paddy_buffalo walk](previews/paddy_buffalo-walk.gif) |

| [Graze](previews/paddy_buffalo-graze.gif) · 3.6 s · hold | [Hit](previews/paddy_buffalo-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![paddy_buffalo graze](previews/paddy_buffalo-graze.gif) | ![paddy_buffalo hit](previews/paddy_buffalo-hit.gif) |

[Death](previews/paddy_buffalo-death.gif) · 2.8 s · hold

![paddy_buffalo death](previews/paddy_buffalo-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Paddy Buffalo front](previews/paddy_buffalo-front.png) | ![Paddy Buffalo back](previews/paddy_buffalo-back.png) | ![Paddy Buffalo left](previews/paddy_buffalo-left.png) |
| Right | Top | Bottom |
| ![Paddy Buffalo right](previews/paddy_buffalo-right.png) | ![Paddy Buffalo top](previews/paddy_buffalo-top.png) | ![Paddy Buffalo bottom](previews/paddy_buffalo-bottom.png) |

## Artwork

| Editor texture | [32 px icon](paddy_buffalo.png) |
| --- | --- |
| ![Paddy Buffalo texture](previews/paddy_buffalo-texture.png) | ![Paddy Buffalo icon](previews/paddy_buffalo-icon.png) |

[Geometry](RP/models/entity/paddy_buffalo.geo.json) · [Animation](RP/animations/paddy_buffalo.animation.json) · [Emissive texture](RP/textures/entity/paddy_buffalo.png) · [Behavior](BP/entities/paddy_buffalo.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
