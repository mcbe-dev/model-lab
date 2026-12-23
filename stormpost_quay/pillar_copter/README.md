# Pillar Copter

A pillar box that grew a rotor so it could collect from the rooftops. Its slot glows brighter as it fills, and it hums all the way back to the sorting room.

![Pillar Copter 3d](previews/pillar_copter-3d.png)

[Standalone add-on](pillar_copter.mcaddon) · [Blockbench project](pillar_copter.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:pillar_copter ~ ~ ~`. This creature rig has 8 bones and 53 cubes. The entity has 22 health. It plays `collect` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.7 s

![pillar_copter full animation reel](previews/pillar_copter-all.gif)

idle → fly ×3 → collect → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/pillar_copter-idle.gif) · 2 s · loop | [Fly](previews/pillar_copter-fly.gif) · 1 s · loop |
|:---:|:---:|
| ![pillar_copter idle](previews/pillar_copter-idle.gif) | ![pillar_copter fly](previews/pillar_copter-fly.gif) |

| [Collect](previews/pillar_copter-collect.gif) · 2.4 s · hold | [Hit](previews/pillar_copter-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![pillar_copter collect](previews/pillar_copter-collect.gif) | ![pillar_copter hit](previews/pillar_copter-hit.gif) |

[Death](previews/pillar_copter-death.gif) · 2 s · hold

![pillar_copter death](previews/pillar_copter-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Pillar Copter front](previews/pillar_copter-front.png) | ![Pillar Copter back](previews/pillar_copter-back.png) | ![Pillar Copter left](previews/pillar_copter-left.png) |
| Right | Top | Bottom |
| ![Pillar Copter right](previews/pillar_copter-right.png) | ![Pillar Copter top](previews/pillar_copter-top.png) | ![Pillar Copter bottom](previews/pillar_copter-bottom.png) |

## Artwork

| Editor texture | [32 px icon](pillar_copter.png) |
| --- | --- |
| ![Pillar Copter texture](previews/pillar_copter-texture.png) | ![Pillar Copter icon](previews/pillar_copter-icon.png) |

[Geometry](RP/models/entity/pillar_copter.geo.json) · [Animation](RP/animations/pillar_copter.animation.json) · [Emissive texture](RP/textures/entity/pillar_copter.png) · [Behavior](BP/entities/pillar_copter.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
