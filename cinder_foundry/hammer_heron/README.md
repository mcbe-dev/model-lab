# Hammer Heron

A wading bird that stands in the quench trough and strikes with a beak shaped like a set hammer. The face stays red from the last blow.

![Hammer Heron 3d](previews/hammer_heron-3d.png)

[Standalone add-on](hammer_heron.mcaddon) · [Blockbench project](hammer_heron.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:hammer_heron ~ ~ ~`. This creature rig has 10 bones and 31 cubes. The entity has 22 health. It plays `strike` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.7 s

![hammer_heron full animation reel](previews/hammer_heron-all.gif)

idle → walk ×2 → strike → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/hammer_heron-idle.gif) · 3.2 s · loop | [Walk](previews/hammer_heron-walk.gif) · 1.8 s · loop |
|:---:|:---:|
| ![hammer_heron idle](previews/hammer_heron-idle.gif) | ![hammer_heron walk](previews/hammer_heron-walk.gif) |

| [Strike](previews/hammer_heron-strike.gif) · 2.4 s · hold | [Hit](previews/hammer_heron-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![hammer_heron strike](previews/hammer_heron-strike.gif) | ![hammer_heron hit](previews/hammer_heron-hit.gif) |

[Death](previews/hammer_heron-death.gif) · 2.2 s · hold

![hammer_heron death](previews/hammer_heron-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Hammer Heron front](previews/hammer_heron-front.png) | ![Hammer Heron back](previews/hammer_heron-back.png) | ![Hammer Heron left](previews/hammer_heron-left.png) |
| Right | Top | Bottom |
| ![Hammer Heron right](previews/hammer_heron-right.png) | ![Hammer Heron top](previews/hammer_heron-top.png) | ![Hammer Heron bottom](previews/hammer_heron-bottom.png) |

## Artwork

| Editor texture | [32 px icon](hammer_heron.png) |
| --- | --- |
| ![Hammer Heron texture](previews/hammer_heron-texture.png) | ![Hammer Heron icon](previews/hammer_heron-icon.png) |

[Geometry](RP/models/entity/hammer_heron.geo.json) · [Animation](RP/animations/hammer_heron.animation.json) · [Emissive texture](RP/textures/entity/hammer_heron.png) · [Behavior](BP/entities/hammer_heron.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
