# Tandem Hauler

Two rotors and a boiler between them. It lifts crates of hot ingots from the casting floor to the racks and never sets one down crooked.

![Tandem Hauler 3d](previews/tandem_hauler-3d.png)

[Standalone add-on](tandem_hauler.mcaddon) · [Blockbench project](tandem_hauler.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:tandem_hauler ~ ~ ~`. This creature rig has 17 bones and 70 cubes. The entity has 30 health. It plays `winch` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.7 s

![tandem_hauler full animation reel](previews/tandem_hauler-all.gif)

idle → fly ×3 → winch → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/tandem_hauler-idle.gif) · 2 s · loop | [Fly](previews/tandem_hauler-fly.gif) · 1 s · loop |
|:---:|:---:|
| ![tandem_hauler idle](previews/tandem_hauler-idle.gif) | ![tandem_hauler fly](previews/tandem_hauler-fly.gif) |

| [Winch](previews/tandem_hauler-winch.gif) · 3.2 s · hold | [Hit](previews/tandem_hauler-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![tandem_hauler winch](previews/tandem_hauler-winch.gif) | ![tandem_hauler hit](previews/tandem_hauler-hit.gif) |

[Death](previews/tandem_hauler-death.gif) · 2.2 s · hold

![tandem_hauler death](previews/tandem_hauler-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Tandem Hauler front](previews/tandem_hauler-front.png) | ![Tandem Hauler back](previews/tandem_hauler-back.png) | ![Tandem Hauler left](previews/tandem_hauler-left.png) |
| Right | Top | Bottom |
| ![Tandem Hauler right](previews/tandem_hauler-right.png) | ![Tandem Hauler top](previews/tandem_hauler-top.png) | ![Tandem Hauler bottom](previews/tandem_hauler-bottom.png) |

## Artwork

| Editor texture | [32 px icon](tandem_hauler.png) |
| --- | --- |
| ![Tandem Hauler texture](previews/tandem_hauler-texture.png) | ![Tandem Hauler icon](previews/tandem_hauler-icon.png) |

[Geometry](RP/models/entity/tandem_hauler.geo.json) · [Animation](RP/animations/tandem_hauler.animation.json) · [Emissive texture](RP/textures/entity/tandem_hauler.png) · [Behavior](BP/entities/tandem_hauler.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
