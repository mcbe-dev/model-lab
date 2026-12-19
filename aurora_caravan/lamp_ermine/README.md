# Lamp Ermine

An ermine carries a tiny aurora lantern in its teeth and squeezes through snow tunnels to check the path from below.

![Lamp Ermine 3d](previews/lamp_ermine-3d.png)

Download the [standalone add-on](lamp_ermine.mcaddon), open the [Blockbench project](lamp_ermine.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:lamp_ermine ~ ~ ~`. This creature rig has 10 bones and 25 cubes. The entity has 10 health. It plays `periscope` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.5 s

![lamp_ermine full animation reel](previews/lamp_ermine-all.gif)

idle → bound ×4 → periscope → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lamp_ermine-idle.gif) · 2.8 s · loop | [Bound](previews/lamp_ermine-bound.gif) · 0.6 s · loop |
|:---:|:---:|
| ![lamp_ermine idle](previews/lamp_ermine-idle.gif) | ![lamp_ermine bound](previews/lamp_ermine-bound.gif) |

| [Periscope](previews/lamp_ermine-periscope.gif) · 3.2 s · hold | [Hit](previews/lamp_ermine-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![lamp_ermine periscope](previews/lamp_ermine-periscope.gif) | ![lamp_ermine hit](previews/lamp_ermine-hit.gif) |

[Death](previews/lamp_ermine-death.gif) · 1.8 s · hold

![lamp_ermine death](previews/lamp_ermine-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Lamp Ermine front](previews/lamp_ermine-front.png) | ![Lamp Ermine back](previews/lamp_ermine-back.png) | ![Lamp Ermine left](previews/lamp_ermine-left.png) |
| Right | Top | Bottom |
| ![Lamp Ermine right](previews/lamp_ermine-right.png) | ![Lamp Ermine top](previews/lamp_ermine-top.png) | ![Lamp Ermine bottom](previews/lamp_ermine-bottom.png) |

## Artwork

| Editor texture | [32 px icon](lamp_ermine.png) |
| --- | --- |
| ![Lamp Ermine texture](previews/lamp_ermine-texture.png) | ![Lamp Ermine icon](previews/lamp_ermine-icon.png) |

Source files: [Geometry](RP/models/entity/lamp_ermine.geo.json), [Animation](RP/animations/lamp_ermine.animation.json), [Emissive texture](RP/textures/entity/lamp_ermine.png), [Behavior](BP/entities/lamp_ermine.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
