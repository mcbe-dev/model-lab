# Tea Horse

A packhorse from the old tea road. It carries pressed tea cakes wrapped in bamboo leaves, and the bell under its neck tells the kitchen it is home.

![Tea Horse 3d](previews/tea_horse-3d.png)

[Standalone add-on](tea_horse.mcaddon) · [Blockbench project](tea_horse.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:tea_horse ~ ~ ~`. This creature rig has 32 bones and 97 cubes. The entity has 50 health. It plays `stamp` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.4 s

![tea_horse full animation reel](previews/tea_horse-all.gif)

idle → walk ×2 → stamp → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/tea_horse-idle.gif) · 4.6 s · loop | [Walk](previews/tea_horse-walk.gif) · 1.2 s · loop |
|:---:|:---:|
| ![tea_horse idle](previews/tea_horse-idle.gif) | ![tea_horse walk](previews/tea_horse-walk.gif) |

| [Stamp](previews/tea_horse-stamp.gif) · 3.2 s · hold | [Hit](previews/tea_horse-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![tea_horse stamp](previews/tea_horse-stamp.gif) | ![tea_horse hit](previews/tea_horse-hit.gif) |

[Death](previews/tea_horse-death.gif) · 2.8 s · hold

![tea_horse death](previews/tea_horse-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Tea Horse front](previews/tea_horse-front.png) | ![Tea Horse back](previews/tea_horse-back.png) | ![Tea Horse left](previews/tea_horse-left.png) |
| Right | Top | Bottom |
| ![Tea Horse right](previews/tea_horse-right.png) | ![Tea Horse top](previews/tea_horse-top.png) | ![Tea Horse bottom](previews/tea_horse-bottom.png) |

## Artwork

| Editor texture | [32 px icon](tea_horse.png) |
| --- | --- |
| ![Tea Horse texture](previews/tea_horse-texture.png) | ![Tea Horse icon](previews/tea_horse-icon.png) |

[Geometry](RP/models/entity/tea_horse.geo.json) · [Animation](RP/animations/tea_horse.animation.json) · [Emissive texture](RP/textures/entity/tea_horse.png) · [Behavior](BP/entities/tea_horse.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
