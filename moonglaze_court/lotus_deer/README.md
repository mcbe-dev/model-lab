# Lotus Deer

A fawn whose antlers grew as lotus stems. Buds open at the tips each spring, and it lowers its head to let the moths drink.

![Lotus Deer 3d](previews/lotus_deer-3d.png)

[Standalone add-on](lotus_deer.mcaddon) · [Blockbench project](lotus_deer.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:lotus_deer ~ ~ ~`. This creature rig has 27 bones and 60 cubes. The entity has 20 health. It plays `graze` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.3 s

![lotus_deer full animation reel](previews/lotus_deer-all.gif)

idle → walk ×2 → graze → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lotus_deer-idle.gif) · 4 s · loop | [Walk](previews/lotus_deer-walk.gif) · 1.2 s · loop |
|:---:|:---:|
| ![lotus_deer idle](previews/lotus_deer-idle.gif) | ![lotus_deer walk](previews/lotus_deer-walk.gif) |

| [Graze](previews/lotus_deer-graze.gif) · 3.2 s · hold | [Hit](previews/lotus_deer-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![lotus_deer graze](previews/lotus_deer-graze.gif) | ![lotus_deer hit](previews/lotus_deer-hit.gif) |

[Death](previews/lotus_deer-death.gif) · 2.4 s · hold

![lotus_deer death](previews/lotus_deer-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Lotus Deer front](previews/lotus_deer-front.png) | ![Lotus Deer back](previews/lotus_deer-back.png) | ![Lotus Deer left](previews/lotus_deer-left.png) |
| Right | Top | Bottom |
| ![Lotus Deer right](previews/lotus_deer-right.png) | ![Lotus Deer top](previews/lotus_deer-top.png) | ![Lotus Deer bottom](previews/lotus_deer-bottom.png) |

## Artwork

| Editor texture | [32 px icon](lotus_deer.png) |
| --- | --- |
| ![Lotus Deer texture](previews/lotus_deer-texture.png) | ![Lotus Deer icon](previews/lotus_deer-icon.png) |

[Geometry](RP/models/entity/lotus_deer.geo.json) · [Animation](RP/animations/lotus_deer.animation.json) · [Emissive texture](RP/textures/entity/lotus_deer.png) · [Behavior](BP/entities/lotus_deer.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
