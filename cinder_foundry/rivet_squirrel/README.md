# Rivet Squirrel

It hoards dropped rivets in the rafters and sits up on the beam to polish the best one. The tip of its tail glows like a rivet fresh from the forge.

![Rivet Squirrel 3d](previews/rivet_squirrel-3d.png)

[Standalone add-on](rivet_squirrel.mcaddon) · [Blockbench project](rivet_squirrel.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:rivet_squirrel ~ ~ ~`. This creature rig has 28 bones and 71 cubes. The entity has 8 health. It plays `polish` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.8 s

![rivet_squirrel full animation reel](previews/rivet_squirrel-all.gif)

idle → hop ×4 → polish → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/rivet_squirrel-idle.gif) · 4 s · loop | [Hop](previews/rivet_squirrel-hop.gif) · 0.7 s · loop |
|:---:|:---:|
| ![rivet_squirrel idle](previews/rivet_squirrel-idle.gif) | ![rivet_squirrel hop](previews/rivet_squirrel-hop.gif) |

| [Polish](previews/rivet_squirrel-polish.gif) · 3.2 s · hold | [Hit](previews/rivet_squirrel-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![rivet_squirrel polish](previews/rivet_squirrel-polish.gif) | ![rivet_squirrel hit](previews/rivet_squirrel-hit.gif) |

[Death](previews/rivet_squirrel-death.gif) · 2.5 s · hold

![rivet_squirrel death](previews/rivet_squirrel-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Rivet Squirrel front](previews/rivet_squirrel-front.png) | ![Rivet Squirrel back](previews/rivet_squirrel-back.png) | ![Rivet Squirrel left](previews/rivet_squirrel-left.png) |
| Right | Top | Bottom |
| ![Rivet Squirrel right](previews/rivet_squirrel-right.png) | ![Rivet Squirrel top](previews/rivet_squirrel-top.png) | ![Rivet Squirrel bottom](previews/rivet_squirrel-bottom.png) |

## Artwork

| Editor texture | [32 px icon](rivet_squirrel.png) |
| --- | --- |
| ![Rivet Squirrel texture](previews/rivet_squirrel-texture.png) | ![Rivet Squirrel icon](previews/rivet_squirrel-icon.png) |

[Geometry](RP/models/entity/rivet_squirrel.geo.json) · [Animation](RP/animations/rivet_squirrel.animation.json) · [Emissive texture](RP/textures/entity/rivet_squirrel.png) · [Behavior](BP/entities/rivet_squirrel.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
