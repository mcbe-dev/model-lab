# Hoist Giraffe

The foundry crane grew legs and wandered off the gantry. A winch turns between its shoulders, and it lowers the hook from its chin for anyone who needs a crucible lifted.

![Hoist Giraffe 3d](previews/hoist_giraffe-3d.png)

[Standalone add-on](hoist_giraffe.mcaddon) · [Blockbench project](hoist_giraffe.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:hoist_giraffe ~ ~ ~`. This creature rig has 34 bones and 75 cubes. The entity has 44 health. It plays `lower` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.1 s

![hoist_giraffe full animation reel](previews/hoist_giraffe-all.gif)

idle → walk ×2 → lower → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/hoist_giraffe-idle.gif) · 4.4 s · loop | [Walk](previews/hoist_giraffe-walk.gif) · 1.3 s · loop |
|:---:|:---:|
| ![hoist_giraffe idle](previews/hoist_giraffe-idle.gif) | ![hoist_giraffe walk](previews/hoist_giraffe-walk.gif) |

| [Lower](previews/hoist_giraffe-lower.gif) · 3.2 s · hold | [Hit](previews/hoist_giraffe-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![hoist_giraffe lower](previews/hoist_giraffe-lower.gif) | ![hoist_giraffe hit](previews/hoist_giraffe-hit.gif) |

[Death](previews/hoist_giraffe-death.gif) · 2.6 s · hold

![hoist_giraffe death](previews/hoist_giraffe-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Hoist Giraffe front](previews/hoist_giraffe-front.png) | ![Hoist Giraffe back](previews/hoist_giraffe-back.png) | ![Hoist Giraffe left](previews/hoist_giraffe-left.png) |
| Right | Top | Bottom |
| ![Hoist Giraffe right](previews/hoist_giraffe-right.png) | ![Hoist Giraffe top](previews/hoist_giraffe-top.png) | ![Hoist Giraffe bottom](previews/hoist_giraffe-bottom.png) |

## Artwork

| Editor texture | [32 px icon](hoist_giraffe.png) |
| --- | --- |
| ![Hoist Giraffe texture](previews/hoist_giraffe-texture.png) | ![Hoist Giraffe icon](previews/hoist_giraffe-icon.png) |

[Geometry](RP/models/entity/hoist_giraffe.geo.json) · [Animation](RP/animations/hoist_giraffe.animation.json) · [Emissive texture](RP/textures/entity/hoist_giraffe.png) · [Behavior](BP/entities/hoist_giraffe.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
