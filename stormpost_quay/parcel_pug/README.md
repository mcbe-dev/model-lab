# Parcel Pug

A pug delivers the small parcels within snorting distance of the quay. It snorts at every doorstep, so nobody can say it did not knock.

![Parcel Pug 3d](previews/parcel_pug-3d.png)

[Standalone add-on](parcel_pug.mcaddon) · [Blockbench project](parcel_pug.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:parcel_pug ~ ~ ~`. This creature rig has 30 bones and 56 cubes. The entity has 14 health. It plays `snort` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.8 s

![parcel_pug full animation reel](previews/parcel_pug-all.gif)

idle → trot ×5 → snort → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/parcel_pug-idle.gif) · 3.6 s · loop | [Trot](previews/parcel_pug-trot.gif) · 0.5 s · loop |
|:---:|:---:|
| ![parcel_pug idle](previews/parcel_pug-idle.gif) | ![parcel_pug trot](previews/parcel_pug-trot.gif) |

| [Snort](previews/parcel_pug-snort.gif) · 3.6 s · hold | [Hit](previews/parcel_pug-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![parcel_pug snort](previews/parcel_pug-snort.gif) | ![parcel_pug hit](previews/parcel_pug-hit.gif) |

[Death](previews/parcel_pug-death.gif) · 1.8 s · hold

![parcel_pug death](previews/parcel_pug-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Parcel Pug front](previews/parcel_pug-front.png) | ![Parcel Pug back](previews/parcel_pug-back.png) | ![Parcel Pug left](previews/parcel_pug-left.png) |
| Right | Top | Bottom |
| ![Parcel Pug right](previews/parcel_pug-right.png) | ![Parcel Pug top](previews/parcel_pug-top.png) | ![Parcel Pug bottom](previews/parcel_pug-bottom.png) |

## Artwork

| Editor texture | [32 px icon](parcel_pug.png) |
| --- | --- |
| ![Parcel Pug texture](previews/parcel_pug-texture.png) | ![Parcel Pug icon](previews/parcel_pug-icon.png) |

[Geometry](RP/models/entity/parcel_pug.geo.json) · [Animation](RP/animations/parcel_pug.animation.json) · [Emissive texture](RP/textures/entity/parcel_pug.png) · [Behavior](BP/entities/parcel_pug.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
