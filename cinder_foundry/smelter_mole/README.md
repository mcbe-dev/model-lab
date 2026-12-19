# Smelter Mole

A mole with a drill bit for a nose and a miner's lamp on its brow. It bores ore veins under the foundry floor and comes up wherever the furnace is hungry.

![Smelter Mole 3d](previews/smelter_mole-3d.png)

[Standalone add-on](smelter_mole.mcaddon) · [Blockbench project](smelter_mole.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:smelter_mole ~ ~ ~`. This creature rig has 8 bones and 21 cubes. The entity has 22 health. It plays `bore` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.3 s

![smelter_mole full animation reel](previews/smelter_mole-all.gif)

idle → walk ×4 → bore → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/smelter_mole-idle.gif) · 3 s · loop | [Walk](previews/smelter_mole-walk.gif) · 0.7 s · loop |
|:---:|:---:|
| ![smelter_mole idle](previews/smelter_mole-idle.gif) | ![smelter_mole walk](previews/smelter_mole-walk.gif) |

| [Bore](previews/smelter_mole-bore.gif) · 2.4 s · hold | [Hit](previews/smelter_mole-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![smelter_mole bore](previews/smelter_mole-bore.gif) | ![smelter_mole hit](previews/smelter_mole-hit.gif) |

[Death](previews/smelter_mole-death.gif) · 1.8 s · hold

![smelter_mole death](previews/smelter_mole-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Smelter Mole front](previews/smelter_mole-front.png) | ![Smelter Mole back](previews/smelter_mole-back.png) | ![Smelter Mole left](previews/smelter_mole-left.png) |
| Right | Top | Bottom |
| ![Smelter Mole right](previews/smelter_mole-right.png) | ![Smelter Mole top](previews/smelter_mole-top.png) | ![Smelter Mole bottom](previews/smelter_mole-bottom.png) |

## Artwork

| Editor texture | [32 px icon](smelter_mole.png) |
| --- | --- |
| ![Smelter Mole texture](previews/smelter_mole-texture.png) | ![Smelter Mole icon](previews/smelter_mole-icon.png) |

[Geometry](RP/models/entity/smelter_mole.geo.json) · [Animation](RP/animations/smelter_mole.animation.json) · [Emissive texture](RP/textures/entity/smelter_mole.png) · [Behavior](BP/entities/smelter_mole.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
