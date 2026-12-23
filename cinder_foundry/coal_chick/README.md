# Coal Chick

It hatched in the coal bin and the red comb came in by morning. Every spark on the floor is worth a peck.

![Coal Chick 3d](previews/coal_chick-3d.png)

[Standalone add-on](coal_chick.mcaddon) · [Blockbench project](coal_chick.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:coal_chick ~ ~ ~`. This juvenile rig has 25 bones and 59 cubes. The entity has 6 health. It plays `peck` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.4 s

![coal_chick full animation reel](previews/coal_chick-all.gif)

idle → walk ×4 → peck → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/coal_chick-idle.gif) · 4 s · loop | [Walk](previews/coal_chick-walk.gif) · 0.6 s · loop |
|:---:|:---:|
| ![coal_chick idle](previews/coal_chick-idle.gif) | ![coal_chick walk](previews/coal_chick-walk.gif) |

| [Peck](previews/coal_chick-peck.gif) · 2.8 s · hold | [Hit](previews/coal_chick-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![coal_chick peck](previews/coal_chick-peck.gif) | ![coal_chick hit](previews/coal_chick-hit.gif) |

[Death](previews/coal_chick-death.gif) · 1.9 s · hold

![coal_chick death](previews/coal_chick-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Coal Chick front](previews/coal_chick-front.png) | ![Coal Chick back](previews/coal_chick-back.png) | ![Coal Chick left](previews/coal_chick-left.png) |
| Right | Top | Bottom |
| ![Coal Chick right](previews/coal_chick-right.png) | ![Coal Chick top](previews/coal_chick-top.png) | ![Coal Chick bottom](previews/coal_chick-bottom.png) |

## Artwork

| Editor texture | [32 px icon](coal_chick.png) |
| --- | --- |
| ![Coal Chick texture](previews/coal_chick-texture.png) | ![Coal Chick icon](previews/coal_chick-icon.png) |

[Geometry](RP/models/entity/coal_chick.geo.json) · [Animation](RP/animations/coal_chick.animation.json) · [Emissive texture](RP/textures/entity/coal_chick.png) · [Behavior](BP/entities/coal_chick.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
