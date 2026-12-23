# Oolong Shar Pei

A wrinkled shar pei who waits on every table and has never spilled a drop. It carries the teapot and two cups on a lacquer tray and bows to each guest it serves.

![Oolong Shar Pei 3d](previews/oolong_shar_pei-3d.png)

[Standalone add-on](oolong_shar_pei.mcaddon) · [Blockbench project](oolong_shar_pei.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:oolong_shar_pei ~ ~ ~`. This creature rig has 36 bones and 80 cubes. The entity has 20 health. It plays `serve` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.3 s

![oolong_shar_pei full animation reel](previews/oolong_shar_pei-all.gif)

idle → walk ×4 → serve → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/oolong_shar_pei-idle.gif) · 3.6 s · loop | [Walk](previews/oolong_shar_pei-walk.gif) · 0.6 s · loop |
|:---:|:---:|
| ![oolong_shar_pei idle](previews/oolong_shar_pei-idle.gif) | ![oolong_shar_pei walk](previews/oolong_shar_pei-walk.gif) |

| [Serve](previews/oolong_shar_pei-serve.gif) · 3.4 s · hold | [Hit](previews/oolong_shar_pei-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![oolong_shar_pei serve](previews/oolong_shar_pei-serve.gif) | ![oolong_shar_pei hit](previews/oolong_shar_pei-hit.gif) |

[Death](previews/oolong_shar_pei-death.gif) · 2.6 s · hold

![oolong_shar_pei death](previews/oolong_shar_pei-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Oolong Shar Pei front](previews/oolong_shar_pei-front.png) | ![Oolong Shar Pei back](previews/oolong_shar_pei-back.png) | ![Oolong Shar Pei left](previews/oolong_shar_pei-left.png) |
| Right | Top | Bottom |
| ![Oolong Shar Pei right](previews/oolong_shar_pei-right.png) | ![Oolong Shar Pei top](previews/oolong_shar_pei-top.png) | ![Oolong Shar Pei bottom](previews/oolong_shar_pei-bottom.png) |

## Artwork

| Editor texture | [32 px icon](oolong_shar_pei.png) |
| --- | --- |
| ![Oolong Shar Pei texture](previews/oolong_shar_pei-texture.png) | ![Oolong Shar Pei icon](previews/oolong_shar_pei-icon.png) |

[Geometry](RP/models/entity/oolong_shar_pei.geo.json) · [Animation](RP/animations/oolong_shar_pei.animation.json) · [Emissive texture](RP/textures/entity/oolong_shar_pei.png) · [Behavior](BP/entities/oolong_shar_pei.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
