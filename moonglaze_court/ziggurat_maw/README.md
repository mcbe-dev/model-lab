# Ziggurat Maw

A crocodile carries the court temple on its back. The great lotus opens above four lantern towers whenever the moon reaches the pool.

![Ziggurat Maw 3d](previews/ziggurat_maw-3d.png)

[Standalone add-on](ziggurat_maw.mcaddon) · [Blockbench project](ziggurat_maw.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:ziggurat_maw ~ ~ ~`. This boss rig has 54 bones and 240 cubes. The entity has 400 health. It plays `bloom` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:ziggurat_maw,c=1] modelling:bite
/event entity @e[type=modelling:ziggurat_maw,c=1] modelling:sweep
```

<!-- clips:start -->

## Animation gallery · 7 clips

### All animations · 18.9 s

![ziggurat_maw full animation reel](previews/ziggurat_maw-all.gif)

idle → walk ×2 → bite → sweep → bloom → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/ziggurat_maw-idle.gif) · 4 s · loop | [Walk](previews/ziggurat_maw-walk.gif) · 1.5 s · loop |
|:---:|:---:|
| ![ziggurat_maw idle](previews/ziggurat_maw-idle.gif) | ![ziggurat_maw walk](previews/ziggurat_maw-walk.gif) |

| [Bite](previews/ziggurat_maw-bite.gif) · 1.6 s · hold | [Sweep](previews/ziggurat_maw-sweep.gif) · 2.2 s · hold |
|:---:|:---:|
| ![ziggurat_maw bite](previews/ziggurat_maw-bite.gif) | ![ziggurat_maw sweep](previews/ziggurat_maw-sweep.gif) |

| [Bloom](previews/ziggurat_maw-bloom.gif) · 3.6 s · hold | [Hit](previews/ziggurat_maw-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![ziggurat_maw bloom](previews/ziggurat_maw-bloom.gif) | ![ziggurat_maw hit](previews/ziggurat_maw-hit.gif) |

[Death](previews/ziggurat_maw-death.gif) · 2.9 s · hold

![ziggurat_maw death](previews/ziggurat_maw-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Ziggurat Maw front](previews/ziggurat_maw-front.png) | ![Ziggurat Maw back](previews/ziggurat_maw-back.png) | ![Ziggurat Maw left](previews/ziggurat_maw-left.png) |
| Right | Top | Bottom |
| ![Ziggurat Maw right](previews/ziggurat_maw-right.png) | ![Ziggurat Maw top](previews/ziggurat_maw-top.png) | ![Ziggurat Maw bottom](previews/ziggurat_maw-bottom.png) |

## Artwork

| Editor texture | [32 px icon](ziggurat_maw.png) |
| --- | --- |
| ![Ziggurat Maw texture](previews/ziggurat_maw-texture.png) | ![Ziggurat Maw icon](previews/ziggurat_maw-icon.png) |

[Geometry](RP/models/entity/ziggurat_maw.geo.json) · [Animation](RP/animations/ziggurat_maw.animation.json) · [Emissive texture](RP/textures/entity/ziggurat_maw.png) · [Behavior](BP/entities/ziggurat_maw.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
