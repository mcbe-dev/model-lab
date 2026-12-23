# Trail Calf

A mammoth calf on its first crossing. It carries the mail because nobody trusts it with the lunch.

![Trail Calf 3d](previews/trail_calf-3d.png)

Download the [standalone add-on](trail_calf.mcaddon), open the [Blockbench project](trail_calf.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:trail_calf ~ ~ ~`. This juvenile rig has 50 bones and 115 cubes. The entity has 30 health. It plays `spray` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.5 s

![trail_calf full animation reel](previews/trail_calf-all.gif)

idle → walk ×3 → spray → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/trail_calf-idle.gif) · 2.8 s · loop | [Walk](previews/trail_calf-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![trail_calf idle](previews/trail_calf-idle.gif) | ![trail_calf walk](previews/trail_calf-walk.gif) |

| [Spray](previews/trail_calf-spray.gif) · 2.4 s · hold | [Hit](previews/trail_calf-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![trail_calf spray](previews/trail_calf-spray.gif) | ![trail_calf hit](previews/trail_calf-hit.gif) |

[Death](previews/trail_calf-death.gif) · 2 s · hold

![trail_calf death](previews/trail_calf-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Trail Calf front](previews/trail_calf-front.png) | ![Trail Calf back](previews/trail_calf-back.png) | ![Trail Calf left](previews/trail_calf-left.png) |
| Right | Top | Bottom |
| ![Trail Calf right](previews/trail_calf-right.png) | ![Trail Calf top](previews/trail_calf-top.png) | ![Trail Calf bottom](previews/trail_calf-bottom.png) |

## Artwork

| Editor texture | [32 px icon](trail_calf.png) |
| --- | --- |
| ![Trail Calf texture](previews/trail_calf-texture.png) | ![Trail Calf icon](previews/trail_calf-icon.png) |

Source files: [Geometry](RP/models/entity/trail_calf.geo.json), [Animation](RP/animations/trail_calf.animation.json), [Emissive texture](RP/textures/entity/trail_calf.png), [Behavior](BP/entities/trail_calf.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
