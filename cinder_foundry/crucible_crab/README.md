# Crucible Crab

It found a cracked crucible by the pouring floor and wore it home. The metal inside never sets, and it tips a little out whenever the molds run dry.

![Crucible Crab 3d](previews/crucible_crab-3d.png)

[Standalone add-on](crucible_crab.mcaddon) · [Blockbench project](crucible_crab.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:crucible_crab ~ ~ ~`. This creature rig has 28 bones and 84 cubes. The entity has 28 health. It plays `pour` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.7 s

![crucible_crab full animation reel](previews/crucible_crab-all.gif)

idle → scuttle ×4 → pour → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/crucible_crab-idle.gif) · 3.2 s · loop | [Scuttle](previews/crucible_crab-scuttle.gif) · 0.7 s · loop |
|:---:|:---:|
| ![crucible_crab idle](previews/crucible_crab-idle.gif) | ![crucible_crab scuttle](previews/crucible_crab-scuttle.gif) |

| [Pour](previews/crucible_crab-pour.gif) · 3 s · hold | [Hit](previews/crucible_crab-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![crucible_crab pour](previews/crucible_crab-pour.gif) | ![crucible_crab hit](previews/crucible_crab-hit.gif) |

[Death](previews/crucible_crab-death.gif) · 2.4 s · hold

![crucible_crab death](previews/crucible_crab-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Crucible Crab front](previews/crucible_crab-front.png) | ![Crucible Crab back](previews/crucible_crab-back.png) | ![Crucible Crab left](previews/crucible_crab-left.png) |
| Right | Top | Bottom |
| ![Crucible Crab right](previews/crucible_crab-right.png) | ![Crucible Crab top](previews/crucible_crab-top.png) | ![Crucible Crab bottom](previews/crucible_crab-bottom.png) |

## Artwork

| Editor texture | [32 px icon](crucible_crab.png) |
| --- | --- |
| ![Crucible Crab texture](previews/crucible_crab-texture.png) | ![Crucible Crab icon](previews/crucible_crab-icon.png) |

[Geometry](RP/models/entity/crucible_crab.geo.json) · [Animation](RP/animations/crucible_crab.animation.json) · [Emissive texture](RP/textures/entity/crucible_crab.png) · [Behavior](BP/entities/crucible_crab.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
