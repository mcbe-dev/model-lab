# Frost Fox

An arctic fox scouts the drifts for mouse tunnels and for the caravan’s lost mittens. The brass pin on its scarf was a finder’s fee.

![Frost Fox 3d](previews/frost_fox-3d.png)

Download the [standalone add-on](frost_fox.mcaddon), open the [Blockbench project](frost_fox.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:frost_fox ~ ~ ~`. This creature rig has 32 bones and 60 cubes. The entity has 14 health. It plays `pounce` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 16 s

![frost_fox full animation reel](previews/frost_fox-all.gif)

idle → walk ×5 → pounce → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/frost_fox-idle.gif) · 4.4 s · loop | [Walk](previews/frost_fox-walk.gif) · 0.5 s · loop |
|:---:|:---:|
| ![frost_fox idle](previews/frost_fox-idle.gif) | ![frost_fox walk](previews/frost_fox-walk.gif) |

| [Pounce](previews/frost_fox-pounce.gif) · 5.4 s · hold | [Hit](previews/frost_fox-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![frost_fox pounce](previews/frost_fox-pounce.gif) | ![frost_fox hit](previews/frost_fox-hit.gif) |

[Death](previews/frost_fox-death.gif) · 2.4 s · hold

![frost_fox death](previews/frost_fox-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Frost Fox front](previews/frost_fox-front.png) | ![Frost Fox back](previews/frost_fox-back.png) | ![Frost Fox left](previews/frost_fox-left.png) |
| Right | Top | Bottom |
| ![Frost Fox right](previews/frost_fox-right.png) | ![Frost Fox top](previews/frost_fox-top.png) | ![Frost Fox bottom](previews/frost_fox-bottom.png) |

## Artwork

| Editor texture | [32 px icon](frost_fox.png) |
| --- | --- |
| ![Frost Fox texture](previews/frost_fox-texture.png) | ![Frost Fox icon](previews/frost_fox-icon.png) |

Source files: [Geometry](RP/models/entity/frost_fox.geo.json), [Animation](RP/animations/frost_fox.animation.json), [Emissive texture](RP/textures/entity/frost_fox.png), [Behavior](BP/entities/frost_fox.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
