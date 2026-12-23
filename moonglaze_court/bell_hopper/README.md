# Bell Hopper

A temple bell that grew a spring where its clapper used to be. It hops along the gallery and rings itself whenever someone forgets to.

![Bell Hopper 3d](previews/bell_hopper-3d.png)

[Standalone add-on](bell_hopper.mcaddon) · [Blockbench project](bell_hopper.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:bell_hopper ~ ~ ~`. This creature rig has 11 bones and 105 cubes. The entity has 24 health. It plays `ring` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.3 s

![bell_hopper full animation reel](previews/bell_hopper-all.gif)

idle → hop ×3 → ring → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/bell_hopper-idle.gif) · 2.4 s · loop | [Hop](previews/bell_hopper-hop.gif) · 1 s · loop |
|:---:|:---:|
| ![bell_hopper idle](previews/bell_hopper-idle.gif) | ![bell_hopper hop](previews/bell_hopper-hop.gif) |

| [Ring](previews/bell_hopper-ring.gif) · 3.2 s · hold | [Hit](previews/bell_hopper-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![bell_hopper ring](previews/bell_hopper-ring.gif) | ![bell_hopper hit](previews/bell_hopper-hit.gif) |

[Death](previews/bell_hopper-death.gif) · 2.4 s · hold

![bell_hopper death](previews/bell_hopper-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Bell Hopper front](previews/bell_hopper-front.png) | ![Bell Hopper back](previews/bell_hopper-back.png) | ![Bell Hopper left](previews/bell_hopper-left.png) |
| Right | Top | Bottom |
| ![Bell Hopper right](previews/bell_hopper-right.png) | ![Bell Hopper top](previews/bell_hopper-top.png) | ![Bell Hopper bottom](previews/bell_hopper-bottom.png) |

## Artwork

| Editor texture | [32 px icon](bell_hopper.png) |
| --- | --- |
| ![Bell Hopper texture](previews/bell_hopper-texture.png) | ![Bell Hopper icon](previews/bell_hopper-icon.png) |

[Geometry](RP/models/entity/bell_hopper.geo.json) · [Animation](RP/animations/bell_hopper.animation.json) · [Emissive texture](RP/textures/entity/bell_hopper.png) · [Behavior](BP/entities/bell_hopper.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
