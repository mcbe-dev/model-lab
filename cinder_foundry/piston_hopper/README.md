# Piston Hopper

A stove that lost its legs and grew one piston. It gets about by hopping and lets off a puff of smoke whenever it lands well.

![Piston Hopper 3d](previews/piston_hopper-3d.png)

[Standalone add-on](piston_hopper.mcaddon) · [Blockbench project](piston_hopper.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:piston_hopper ~ ~ ~`. This creature rig has 11 bones and 84 cubes. The entity has 24 health. It plays `vent` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.7 s

![piston_hopper full animation reel](previews/piston_hopper-all.gif)

idle → hop ×3 → vent → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/piston_hopper-idle.gif) · 2.4 s · loop | [Hop](previews/piston_hopper-hop.gif) · 0.8 s · loop |
|:---:|:---:|
| ![piston_hopper idle](previews/piston_hopper-idle.gif) | ![piston_hopper hop](previews/piston_hopper-hop.gif) |

| [Vent](previews/piston_hopper-vent.gif) · 2.6 s · hold | [Hit](previews/piston_hopper-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![piston_hopper vent](previews/piston_hopper-vent.gif) | ![piston_hopper hit](previews/piston_hopper-hit.gif) |

[Death](previews/piston_hopper-death.gif) · 2 s · hold

![piston_hopper death](previews/piston_hopper-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Piston Hopper front](previews/piston_hopper-front.png) | ![Piston Hopper back](previews/piston_hopper-back.png) | ![Piston Hopper left](previews/piston_hopper-left.png) |
| Right | Top | Bottom |
| ![Piston Hopper right](previews/piston_hopper-right.png) | ![Piston Hopper top](previews/piston_hopper-top.png) | ![Piston Hopper bottom](previews/piston_hopper-bottom.png) |

## Artwork

| Editor texture | [32 px icon](piston_hopper.png) |
| --- | --- |
| ![Piston Hopper texture](previews/piston_hopper-texture.png) | ![Piston Hopper icon](previews/piston_hopper-icon.png) |

[Geometry](RP/models/entity/piston_hopper.geo.json) · [Animation](RP/animations/piston_hopper.animation.json) · [Emissive texture](RP/textures/entity/piston_hopper.png) · [Behavior](BP/entities/piston_hopper.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
