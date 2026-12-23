# Lotus Swan

A swan that nests in the largest lotus of the pool and carries a bloom between its wings wherever it walks. It bows its long neck to the moon before it sleeps.

![Lotus Swan 3d](previews/lotus_swan-3d.png)

[Standalone add-on](lotus_swan.mcaddon) · [Blockbench project](lotus_swan.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:lotus_swan ~ ~ ~`. This creature rig has 33 bones and 58 cubes. The entity has 18 health. It plays `spread` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.1 s

![lotus_swan full animation reel](previews/lotus_swan-all.gif)

idle → walk ×2 → spread → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lotus_swan-idle.gif) · 4 s · loop | [Walk](previews/lotus_swan-walk.gif) · 1.2 s · loop |
|:---:|:---:|
| ![lotus_swan idle](previews/lotus_swan-idle.gif) | ![lotus_swan walk](previews/lotus_swan-walk.gif) |

| [Spread](previews/lotus_swan-spread.gif) · 3 s · hold | [Hit](previews/lotus_swan-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![lotus_swan spread](previews/lotus_swan-spread.gif) | ![lotus_swan hit](previews/lotus_swan-hit.gif) |

[Death](previews/lotus_swan-death.gif) · 2.4 s · hold

![lotus_swan death](previews/lotus_swan-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Lotus Swan front](previews/lotus_swan-front.png) | ![Lotus Swan back](previews/lotus_swan-back.png) | ![Lotus Swan left](previews/lotus_swan-left.png) |
| Right | Top | Bottom |
| ![Lotus Swan right](previews/lotus_swan-right.png) | ![Lotus Swan top](previews/lotus_swan-top.png) | ![Lotus Swan bottom](previews/lotus_swan-bottom.png) |

## Artwork

| Editor texture | [32 px icon](lotus_swan.png) |
| --- | --- |
| ![Lotus Swan texture](previews/lotus_swan-texture.png) | ![Lotus Swan icon](previews/lotus_swan-icon.png) |

[Geometry](RP/models/entity/lotus_swan.geo.json) · [Animation](RP/animations/lotus_swan.animation.json) · [Emissive texture](RP/textures/entity/lotus_swan.png) · [Behavior](BP/entities/lotus_swan.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
