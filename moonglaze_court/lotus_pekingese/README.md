# Lotus Pekingese

A lapdog of the old court, small enough to sleep in a tea bowl. It carries its lotus like a crown and its plumed tail like a banner.

![Lotus Pekingese 3d](previews/lotus_pekingese-3d.png)

[Standalone add-on](lotus_pekingese.mcaddon) · [Blockbench project](lotus_pekingese.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:lotus_pekingese ~ ~ ~`. This companion rig has 31 bones and 105 cubes. The entity has 12 health. It plays `beg` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.3 s

![lotus_pekingese full animation reel](previews/lotus_pekingese-all.gif)

idle → walk ×3 → beg → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lotus_pekingese-idle.gif) · 3.2 s · loop | [Walk](previews/lotus_pekingese-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![lotus_pekingese idle](previews/lotus_pekingese-idle.gif) | ![lotus_pekingese walk](previews/lotus_pekingese-walk.gif) |

| [Beg](previews/lotus_pekingese-beg.gif) · 2.4 s · hold | [Hit](previews/lotus_pekingese-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![lotus_pekingese beg](previews/lotus_pekingese-beg.gif) | ![lotus_pekingese hit](previews/lotus_pekingese-hit.gif) |

[Death](previews/lotus_pekingese-death.gif) · 2 s · hold

![lotus_pekingese death](previews/lotus_pekingese-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Lotus Pekingese front](previews/lotus_pekingese-front.png) | ![Lotus Pekingese back](previews/lotus_pekingese-back.png) | ![Lotus Pekingese left](previews/lotus_pekingese-left.png) |
| Right | Top | Bottom |
| ![Lotus Pekingese right](previews/lotus_pekingese-right.png) | ![Lotus Pekingese top](previews/lotus_pekingese-top.png) | ![Lotus Pekingese bottom](previews/lotus_pekingese-bottom.png) |

## Artwork

| Editor texture | [32 px icon](lotus_pekingese.png) |
| --- | --- |
| ![Lotus Pekingese texture](previews/lotus_pekingese-texture.png) | ![Lotus Pekingese icon](previews/lotus_pekingese-icon.png) |

[Geometry](RP/models/entity/lotus_pekingese.geo.json) · [Animation](RP/animations/lotus_pekingese.animation.json) · [Emissive texture](RP/textures/entity/lotus_pekingese.png) · [Behavior](BP/entities/lotus_pekingese.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
