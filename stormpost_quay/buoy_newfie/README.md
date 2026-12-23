# Buoy Newfie

A Newfoundland keeps a lifebuoy on its back in case a letter falls off the quay. It has jumped after eleven letters and one very surprised pigeon.

![Buoy Newfie 3d](previews/buoy_newfie-3d.png)

[Standalone add-on](buoy_newfie.mcaddon) · [Blockbench project](buoy_newfie.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:buoy_newfie ~ ~ ~`. This creature rig has 26 bones and 70 cubes. The entity has 30 health. It plays `bark` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.2 s

![buoy_newfie full animation reel](previews/buoy_newfie-all.gif)

idle → walk ×2 → bark → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/buoy_newfie-idle.gif) · 4.4 s · loop | [Walk](previews/buoy_newfie-walk.gif) · 1.1 s · loop |
|:---:|:---:|
| ![buoy_newfie idle](previews/buoy_newfie-idle.gif) | ![buoy_newfie walk](previews/buoy_newfie-walk.gif) |

| [Bark](previews/buoy_newfie-bark.gif) · 3.2 s · hold | [Hit](previews/buoy_newfie-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![buoy_newfie bark](previews/buoy_newfie-bark.gif) | ![buoy_newfie hit](previews/buoy_newfie-hit.gif) |

[Death](previews/buoy_newfie-death.gif) · 2 s · hold

![buoy_newfie death](previews/buoy_newfie-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Buoy Newfie front](previews/buoy_newfie-front.png) | ![Buoy Newfie back](previews/buoy_newfie-back.png) | ![Buoy Newfie left](previews/buoy_newfie-left.png) |
| Right | Top | Bottom |
| ![Buoy Newfie right](previews/buoy_newfie-right.png) | ![Buoy Newfie top](previews/buoy_newfie-top.png) | ![Buoy Newfie bottom](previews/buoy_newfie-bottom.png) |

## Artwork

| Editor texture | [32 px icon](buoy_newfie.png) |
| --- | --- |
| ![Buoy Newfie texture](previews/buoy_newfie-texture.png) | ![Buoy Newfie icon](previews/buoy_newfie-icon.png) |

[Geometry](RP/models/entity/buoy_newfie.geo.json) · [Animation](RP/animations/buoy_newfie.animation.json) · [Emissive texture](RP/textures/entity/buoy_newfie.png) · [Behavior](BP/entities/buoy_newfie.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
