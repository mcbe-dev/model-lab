# Lumen Rotor

A flying starlight lantern that patrols the high stacks. It hums over a clear aisle and drops motes where a lamp has gone out.

![Lumen Rotor 3d](previews/lumen_rotor-3d.png)

[Standalone add-on](lumen_rotor.mcaddon) · [Blockbench project](lumen_rotor.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:lumen_rotor ~ ~ ~`. This rig has 8 bones and 28 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.7 s

![lumen_rotor full animation reel](previews/lumen_rotor-all.gif)

idle → walk ×3 → beacon → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lumen_rotor-idle.gif) · 2 s · loop | [Walk](previews/lumen_rotor-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![lumen_rotor idle](previews/lumen_rotor-idle.gif) | ![lumen_rotor walk](previews/lumen_rotor-walk.gif) |

| [Beacon](previews/lumen_rotor-beacon.gif) · 2.4 s · hold | [Hit](previews/lumen_rotor-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![lumen_rotor beacon](previews/lumen_rotor-beacon.gif) | ![lumen_rotor hit](previews/lumen_rotor-hit.gif) |

[Death](previews/lumen_rotor-death.gif) · 2 s · hold

![lumen_rotor death](previews/lumen_rotor-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Lumen Rotor front](previews/lumen_rotor-front.png) | ![Lumen Rotor back](previews/lumen_rotor-back.png) | ![Lumen Rotor left](previews/lumen_rotor-left.png) |
| Right | Top | Bottom |
| ![Lumen Rotor right](previews/lumen_rotor-right.png) | ![Lumen Rotor top](previews/lumen_rotor-top.png) | ![Lumen Rotor bottom](previews/lumen_rotor-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](lumen_rotor.png) |
| --- | --- |
| ![Lumen Rotor texture](previews/lumen_rotor-texture.png) | ![Lumen Rotor icon](previews/lumen_rotor-icon.png) |

[Geometry](RP/models/entity/lumen_rotor.geo.json) · [Animation](RP/animations/lumen_rotor.animation.json) · [Emissive texture](RP/textures/entity/lumen_rotor.png) · [Behavior](BP/entities/lumen_rotor.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
