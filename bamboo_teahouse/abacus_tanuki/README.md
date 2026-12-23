# Abacus Tanuki

A tanuki who keeps the teahouse accounts on an abacus strapped to its back. The beads click by themselves whenever someone forgets to pay.

![Abacus Tanuki 3d](previews/abacus_tanuki-3d.png)

[Standalone add-on](abacus_tanuki.mcaddon) · [Blockbench project](abacus_tanuki.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:abacus_tanuki ~ ~ ~`. This creature rig has 35 bones and 106 cubes. The entity has 18 health. It plays `tally` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 15.5 s

![abacus_tanuki full animation reel](previews/abacus_tanuki-all.gif)

idle → walk ×5 → tally → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/abacus_tanuki-idle.gif) · 4.4 s · loop | [Walk](previews/abacus_tanuki-walk.gif) · 0.5 s · loop |
|:---:|:---:|
| ![abacus_tanuki idle](previews/abacus_tanuki-idle.gif) | ![abacus_tanuki walk](previews/abacus_tanuki-walk.gif) |

| [Tally](previews/abacus_tanuki-tally.gif) · 4.6 s · hold | [Hit](previews/abacus_tanuki-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![abacus_tanuki tally](previews/abacus_tanuki-tally.gif) | ![abacus_tanuki hit](previews/abacus_tanuki-hit.gif) |

[Death](previews/abacus_tanuki-death.gif) · 2.6 s · hold

![abacus_tanuki death](previews/abacus_tanuki-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Abacus Tanuki front](previews/abacus_tanuki-front.png) | ![Abacus Tanuki back](previews/abacus_tanuki-back.png) | ![Abacus Tanuki left](previews/abacus_tanuki-left.png) |
| Right | Top | Bottom |
| ![Abacus Tanuki right](previews/abacus_tanuki-right.png) | ![Abacus Tanuki top](previews/abacus_tanuki-top.png) | ![Abacus Tanuki bottom](previews/abacus_tanuki-bottom.png) |

## Artwork

| Editor texture | [32 px icon](abacus_tanuki.png) |
| --- | --- |
| ![Abacus Tanuki texture](previews/abacus_tanuki-texture.png) | ![Abacus Tanuki icon](previews/abacus_tanuki-icon.png) |

[Geometry](RP/models/entity/abacus_tanuki.geo.json) · [Animation](RP/animations/abacus_tanuki.animation.json) · [Emissive texture](RP/textures/entity/abacus_tanuki.png) · [Behavior](BP/entities/abacus_tanuki.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
