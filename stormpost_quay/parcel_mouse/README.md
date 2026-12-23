# Parcel Mouse

A mouse delivers the smallest parcels to the smallest doors. Return postage is one crumb of cheese.

![Parcel Mouse 3d](previews/parcel_mouse-3d.png)

[Standalone add-on](parcel_mouse.mcaddon) · [Blockbench project](parcel_mouse.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:parcel_mouse ~ ~ ~`. This creature rig has 30 bones and 71 cubes. The entity has 8 health. It plays `present` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.45 s

![parcel_mouse full animation reel](previews/parcel_mouse-all.gif)

idle → scurry ×5 → present → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/parcel_mouse-idle.gif) · 4.8 s · loop | [Scurry](previews/parcel_mouse-scurry.gif) · 0.35 s · loop |
|:---:|:---:|
| ![parcel_mouse idle](previews/parcel_mouse-idle.gif) | ![parcel_mouse scurry](previews/parcel_mouse-scurry.gif) |

| [Present](previews/parcel_mouse-present.gif) · 3 s · hold | [Hit](previews/parcel_mouse-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![parcel_mouse present](previews/parcel_mouse-present.gif) | ![parcel_mouse hit](previews/parcel_mouse-hit.gif) |

[Death](previews/parcel_mouse-death.gif) · 1.6 s · hold

![parcel_mouse death](previews/parcel_mouse-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Parcel Mouse front](previews/parcel_mouse-front.png) | ![Parcel Mouse back](previews/parcel_mouse-back.png) | ![Parcel Mouse left](previews/parcel_mouse-left.png) |
| Right | Top | Bottom |
| ![Parcel Mouse right](previews/parcel_mouse-right.png) | ![Parcel Mouse top](previews/parcel_mouse-top.png) | ![Parcel Mouse bottom](previews/parcel_mouse-bottom.png) |

## Artwork

| Editor texture | [32 px icon](parcel_mouse.png) |
| --- | --- |
| ![Parcel Mouse texture](previews/parcel_mouse-texture.png) | ![Parcel Mouse icon](previews/parcel_mouse-icon.png) |

[Geometry](RP/models/entity/parcel_mouse.geo.json) · [Animation](RP/animations/parcel_mouse.animation.json) · [Emissive texture](RP/textures/entity/parcel_mouse.png) · [Behavior](BP/entities/parcel_mouse.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
