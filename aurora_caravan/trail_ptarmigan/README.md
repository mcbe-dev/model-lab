# Trail Ptarmigan

A ptarmigan in its white winter coat carries the stamps for the caravan mail. It walks everywhere and flies only when somebody laughs at it.

![Trail Ptarmigan 3d](previews/trail_ptarmigan-3d.png)

Download the [standalone add-on](trail_ptarmigan.mcaddon), open the [Blockbench project](trail_ptarmigan.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:trail_ptarmigan ~ ~ ~`. This creature rig has 22 bones and 60 cubes. The entity has 10 health. It plays `flutter` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 15.1 s

![trail_ptarmigan full animation reel](previews/trail_ptarmigan-all.gif)

idle → walk ×3 → flutter → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/trail_ptarmigan-idle.gif) · 4.4 s · loop | [Walk](previews/trail_ptarmigan-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![trail_ptarmigan idle](previews/trail_ptarmigan-idle.gif) | ![trail_ptarmigan walk](previews/trail_ptarmigan-walk.gif) |

| [Flutter](previews/trail_ptarmigan-flutter.gif) · 4.8 s · hold | [Hit](previews/trail_ptarmigan-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![trail_ptarmigan flutter](previews/trail_ptarmigan-flutter.gif) | ![trail_ptarmigan hit](previews/trail_ptarmigan-hit.gif) |

[Death](previews/trail_ptarmigan-death.gif) · 2.2 s · hold

![trail_ptarmigan death](previews/trail_ptarmigan-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Trail Ptarmigan front](previews/trail_ptarmigan-front.png) | ![Trail Ptarmigan back](previews/trail_ptarmigan-back.png) | ![Trail Ptarmigan left](previews/trail_ptarmigan-left.png) |
| Right | Top | Bottom |
| ![Trail Ptarmigan right](previews/trail_ptarmigan-right.png) | ![Trail Ptarmigan top](previews/trail_ptarmigan-top.png) | ![Trail Ptarmigan bottom](previews/trail_ptarmigan-bottom.png) |

## Artwork

| Editor texture | [32 px icon](trail_ptarmigan.png) |
| --- | --- |
| ![Trail Ptarmigan texture](previews/trail_ptarmigan-texture.png) | ![Trail Ptarmigan icon](previews/trail_ptarmigan-icon.png) |

Source files: [Geometry](RP/models/entity/trail_ptarmigan.geo.json), [Animation](RP/animations/trail_ptarmigan.animation.json), [Emissive texture](RP/textures/entity/trail_ptarmigan.png), [Behavior](BP/entities/trail_ptarmigan.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
