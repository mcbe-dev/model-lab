# Steamer Drone

Two bamboo rotors and a charcoal stove between them. It flies steamer baskets from the kitchen to the far tables and lowers them on a cord so the buns never cool on the way.

![Steamer Drone 3d](previews/steamer_drone-3d.png)

[Standalone add-on](steamer_drone.mcaddon) · [Blockbench project](steamer_drone.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:steamer_drone ~ ~ ~`. This creature rig has 16 bones and 76 cubes. The entity has 30 health. It plays `deliver` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.15 s

![steamer_drone full animation reel](previews/steamer_drone-all.gif)

idle → fly ×3 → deliver → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/steamer_drone-idle.gif) · 2 s · loop | [Fly](previews/steamer_drone-fly.gif) · 1 s · loop |
|:---:|:---:|
| ![steamer_drone idle](previews/steamer_drone-idle.gif) | ![steamer_drone fly](previews/steamer_drone-fly.gif) |

| [Deliver](previews/steamer_drone-deliver.gif) · 3.4 s · hold | [Hit](previews/steamer_drone-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![steamer_drone deliver](previews/steamer_drone-deliver.gif) | ![steamer_drone hit](previews/steamer_drone-hit.gif) |

[Death](previews/steamer_drone-death.gif) · 2.4 s · hold

![steamer_drone death](previews/steamer_drone-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Steamer Drone front](previews/steamer_drone-front.png) | ![Steamer Drone back](previews/steamer_drone-back.png) | ![Steamer Drone left](previews/steamer_drone-left.png) |
| Right | Top | Bottom |
| ![Steamer Drone right](previews/steamer_drone-right.png) | ![Steamer Drone top](previews/steamer_drone-top.png) | ![Steamer Drone bottom](previews/steamer_drone-bottom.png) |

## Artwork

| Editor texture | [32 px icon](steamer_drone.png) |
| --- | --- |
| ![Steamer Drone texture](previews/steamer_drone-texture.png) | ![Steamer Drone icon](previews/steamer_drone-icon.png) |

[Geometry](RP/models/entity/steamer_drone.geo.json) · [Animation](RP/animations/steamer_drone.animation.json) · [Emissive texture](RP/textures/entity/steamer_drone.png) · [Behavior](BP/entities/steamer_drone.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
