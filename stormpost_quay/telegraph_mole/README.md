# Telegraph Mole

A mole listens to the telegraph wires through brass earphones and taps the replies on a key strapped to its back. It has never seen who it talks to.

![Telegraph Mole 3d](previews/telegraph_mole-3d.png)

[Standalone add-on](telegraph_mole.mcaddon) · [Blockbench project](telegraph_mole.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:telegraph_mole ~ ~ ~`. This creature rig has 25 bones and 90 cubes. The entity has 12 health. It plays `telegraph` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.35 s

![telegraph_mole full animation reel](previews/telegraph_mole-all.gif)

idle → scurry ×5 → telegraph → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/telegraph_mole-idle.gif) · 4 s · loop | [Scurry](previews/telegraph_mole-scurry.gif) · 0.45 s · loop |
|:---:|:---:|
| ![telegraph_mole idle](previews/telegraph_mole-idle.gif) | ![telegraph_mole scurry](previews/telegraph_mole-scurry.gif) |

| [Telegraph](previews/telegraph_mole-telegraph.gif) · 4 s · hold | [Hit](previews/telegraph_mole-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![telegraph_mole telegraph](previews/telegraph_mole-telegraph.gif) | ![telegraph_mole hit](previews/telegraph_mole-hit.gif) |

[Death](previews/telegraph_mole-death.gif) · 1.8 s · hold

![telegraph_mole death](previews/telegraph_mole-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Telegraph Mole front](previews/telegraph_mole-front.png) | ![Telegraph Mole back](previews/telegraph_mole-back.png) | ![Telegraph Mole left](previews/telegraph_mole-left.png) |
| Right | Top | Bottom |
| ![Telegraph Mole right](previews/telegraph_mole-right.png) | ![Telegraph Mole top](previews/telegraph_mole-top.png) | ![Telegraph Mole bottom](previews/telegraph_mole-bottom.png) |

## Artwork

| Editor texture | [32 px icon](telegraph_mole.png) |
| --- | --- |
| ![Telegraph Mole texture](previews/telegraph_mole-texture.png) | ![Telegraph Mole icon](previews/telegraph_mole-icon.png) |

[Geometry](RP/models/entity/telegraph_mole.geo.json) · [Animation](RP/animations/telegraph_mole.animation.json) · [Emissive texture](RP/textures/entity/telegraph_mole.png) · [Behavior](BP/entities/telegraph_mole.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
