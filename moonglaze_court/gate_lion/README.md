# Gate Lion

Two lions once flanked the court gate. One still stands, and it guards every doorway it finds with a lotus on its brow.

![Gate Lion 3d](previews/gate_lion-3d.png)

[Standalone add-on](gate_lion.mcaddon) · [Blockbench project](gate_lion.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:gate_lion ~ ~ ~`. This creature rig has 30 bones and 171 cubes. The entity has 40 health. It plays `rear` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:gate_lion,c=1] modelling:pounce
```

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 14.15 s

![gate_lion full animation reel](previews/gate_lion-all.gif)

idle → walk ×2 → rear → pounce → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/gate_lion-idle.gif) · 3.2 s · loop | [Walk](previews/gate_lion-walk.gif) · 1.05 s · loop |
|:---:|:---:|
| ![gate_lion idle](previews/gate_lion-idle.gif) | ![gate_lion walk](previews/gate_lion-walk.gif) |

| [Rear](previews/gate_lion-rear.gif) · 2.8 s · hold | [Pounce](previews/gate_lion-pounce.gif) · 2 s · hold |
|:---:|:---:|
| ![gate_lion rear](previews/gate_lion-rear.gif) | ![gate_lion pounce](previews/gate_lion-pounce.gif) |

| [Hit](previews/gate_lion-hit.gif) · 0.4 s · hold | [Death](previews/gate_lion-death.gif) · 2.6 s · hold |
|:---:|:---:|
| ![gate_lion hit](previews/gate_lion-hit.gif) | ![gate_lion death](previews/gate_lion-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Gate Lion front](previews/gate_lion-front.png) | ![Gate Lion back](previews/gate_lion-back.png) | ![Gate Lion left](previews/gate_lion-left.png) |
| Right | Top | Bottom |
| ![Gate Lion right](previews/gate_lion-right.png) | ![Gate Lion top](previews/gate_lion-top.png) | ![Gate Lion bottom](previews/gate_lion-bottom.png) |

## Artwork

| Editor texture | [32 px icon](gate_lion.png) |
| --- | --- |
| ![Gate Lion texture](previews/gate_lion-texture.png) | ![Gate Lion icon](previews/gate_lion-icon.png) |

[Geometry](RP/models/entity/gate_lion.geo.json) · [Animation](RP/animations/gate_lion.animation.json) · [Emissive texture](RP/textures/entity/gate_lion.png) · [Behavior](BP/entities/gate_lion.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
