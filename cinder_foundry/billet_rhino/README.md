# Billet Rhino

A rhinoceros that wears a hot steel billet for a horn. It paws the floor plates and snorts soot before it charges the scrap pile.

![Billet Rhino 3d](previews/billet_rhino-3d.png)

[Standalone add-on](billet_rhino.mcaddon) · [Blockbench project](billet_rhino.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:billet_rhino ~ ~ ~`. This creature rig has 37 bones and 77 cubes. The entity has 80 health. It plays `paw` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.8 s

![billet_rhino full animation reel](previews/billet_rhino-all.gif)

idle → walk ×2 → paw → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/billet_rhino-idle.gif) · 4.5 s · loop | [Walk](previews/billet_rhino-walk.gif) · 1.1 s · loop |
|:---:|:---:|
| ![billet_rhino idle](previews/billet_rhino-idle.gif) | ![billet_rhino walk](previews/billet_rhino-walk.gif) |

| [Paw](previews/billet_rhino-paw.gif) · 3.2 s · hold | [Hit](previews/billet_rhino-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![billet_rhino paw](previews/billet_rhino-paw.gif) | ![billet_rhino hit](previews/billet_rhino-hit.gif) |

[Death](previews/billet_rhino-death.gif) · 2.6 s · hold

![billet_rhino death](previews/billet_rhino-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Billet Rhino front](previews/billet_rhino-front.png) | ![Billet Rhino back](previews/billet_rhino-back.png) | ![Billet Rhino left](previews/billet_rhino-left.png) |
| Right | Top | Bottom |
| ![Billet Rhino right](previews/billet_rhino-right.png) | ![Billet Rhino top](previews/billet_rhino-top.png) | ![Billet Rhino bottom](previews/billet_rhino-bottom.png) |

## Artwork

| Editor texture | [32 px icon](billet_rhino.png) |
| --- | --- |
| ![Billet Rhino texture](previews/billet_rhino-texture.png) | ![Billet Rhino icon](previews/billet_rhino-icon.png) |

[Geometry](RP/models/entity/billet_rhino.geo.json) · [Animation](RP/animations/billet_rhino.animation.json) · [Emissive texture](RP/textures/entity/billet_rhino.png) · [Behavior](BP/entities/billet_rhino.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
