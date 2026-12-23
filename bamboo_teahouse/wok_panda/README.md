# Wok Panda

The head chef of the teahouse keeps one paw on the hip and one under the wok. Nobody has ever seen a carrot hit the floor.

![Wok Panda 3d](previews/wok_panda-3d.png)

[Standalone add-on](wok_panda.mcaddon) · [Blockbench project](wok_panda.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:wok_panda ~ ~ ~`. This boss rig has 37 bones and 177 cubes. The entity has 320 health. It plays `toss` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:wok_panda,c=1] modelling:slam
/event entity @e[type=modelling:wok_panda,c=1] modelling:fling
```

<!-- clips:start -->

## Animation gallery · 7 clips

### All animations · 18 s

![wok_panda full animation reel](previews/wok_panda-all.gif)

idle → walk ×2 → slam → fling → toss → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/wok_panda-idle.gif) · 4 s · loop | [Walk](previews/wok_panda-walk.gif) · 1.4 s · loop |
|:---:|:---:|
| ![wok_panda idle](previews/wok_panda-idle.gif) | ![wok_panda walk](previews/wok_panda-walk.gif) |

| [Slam](previews/wok_panda-slam.gif) · 1.8 s · hold | [Fling](previews/wok_panda-fling.gif) · 2.4 s · hold |
|:---:|:---:|
| ![wok_panda slam](previews/wok_panda-slam.gif) | ![wok_panda fling](previews/wok_panda-fling.gif) |

| [Toss](previews/wok_panda-toss.gif) · 2.6 s · hold | [Hit](previews/wok_panda-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![wok_panda toss](previews/wok_panda-toss.gif) | ![wok_panda hit](previews/wok_panda-hit.gif) |

[Death](previews/wok_panda-death.gif) · 2.8 s · hold

![wok_panda death](previews/wok_panda-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Wok Panda front](previews/wok_panda-front.png) | ![Wok Panda back](previews/wok_panda-back.png) | ![Wok Panda left](previews/wok_panda-left.png) |
| Right | Top | Bottom |
| ![Wok Panda right](previews/wok_panda-right.png) | ![Wok Panda top](previews/wok_panda-top.png) | ![Wok Panda bottom](previews/wok_panda-bottom.png) |

## Artwork

| Editor texture | [32 px icon](wok_panda.png) |
| --- | --- |
| ![Wok Panda texture](previews/wok_panda-texture.png) | ![Wok Panda icon](previews/wok_panda-icon.png) |

[Geometry](RP/models/entity/wok_panda.geo.json) · [Animation](RP/animations/wok_panda.animation.json) · [Emissive texture](RP/textures/entity/wok_panda.png) · [Behavior](BP/entities/wok_panda.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
