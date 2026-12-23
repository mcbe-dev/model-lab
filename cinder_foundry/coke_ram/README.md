# Coke Ram

A ram with a fleece of coke and horns of coiled steam pipe. It guards the fuel heap and butts the barrow of anyone who takes more than their share.

![Coke Ram 3d](previews/coke_ram-3d.png)

[Standalone add-on](coke_ram.mcaddon) · [Blockbench project](coke_ram.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:coke_ram ~ ~ ~`. This creature rig has 29 bones and 68 cubes. The entity has 32 health. It plays `butt` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.25 s

![coke_ram full animation reel](previews/coke_ram-all.gif)

idle → walk ×3 → butt → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/coke_ram-idle.gif) · 4 s · loop | [Walk](previews/coke_ram-walk.gif) · 0.85 s · loop |
|:---:|:---:|
| ![coke_ram idle](previews/coke_ram-idle.gif) | ![coke_ram walk](previews/coke_ram-walk.gif) |

| [Butt](previews/coke_ram-butt.gif) · 2.8 s · hold | [Hit](previews/coke_ram-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![coke_ram butt](previews/coke_ram-butt.gif) | ![coke_ram hit](previews/coke_ram-hit.gif) |

[Death](previews/coke_ram-death.gif) · 2.6 s · hold

![coke_ram death](previews/coke_ram-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Coke Ram front](previews/coke_ram-front.png) | ![Coke Ram back](previews/coke_ram-back.png) | ![Coke Ram left](previews/coke_ram-left.png) |
| Right | Top | Bottom |
| ![Coke Ram right](previews/coke_ram-right.png) | ![Coke Ram top](previews/coke_ram-top.png) | ![Coke Ram bottom](previews/coke_ram-bottom.png) |

## Artwork

| Editor texture | [32 px icon](coke_ram.png) |
| --- | --- |
| ![Coke Ram texture](previews/coke_ram-texture.png) | ![Coke Ram icon](previews/coke_ram-icon.png) |

[Geometry](RP/models/entity/coke_ram.geo.json) · [Animation](RP/animations/coke_ram.animation.json) · [Emissive texture](RP/textures/entity/coke_ram.png) · [Behavior](BP/entities/coke_ram.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
