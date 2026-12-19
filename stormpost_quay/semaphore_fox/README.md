# Semaphore Fox

A fox signals the incoming airships with two flags on its harness. It also signals the cook when lunch is late.

![Semaphore Fox 3d](previews/semaphore_fox-3d.png)

[Standalone add-on](semaphore_fox.mcaddon) · [Blockbench project](semaphore_fox.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:semaphore_fox ~ ~ ~`. This creature rig has 12 bones and 38 cubes. The entity has 16 health. It plays `signal` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.9 s

![semaphore_fox full animation reel](previews/semaphore_fox-all.gif)

idle → trot ×4 → signal → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/semaphore_fox-idle.gif) · 2.8 s · loop | [Trot](previews/semaphore_fox-trot.gif) · 0.6 s · loop |
|:---:|:---:|
| ![semaphore_fox idle](previews/semaphore_fox-idle.gif) | ![semaphore_fox trot](previews/semaphore_fox-trot.gif) |

| [Signal](previews/semaphore_fox-signal.gif) · 3.6 s · hold | [Hit](previews/semaphore_fox-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![semaphore_fox signal](previews/semaphore_fox-signal.gif) | ![semaphore_fox hit](previews/semaphore_fox-hit.gif) |

[Death](previews/semaphore_fox-death.gif) · 1.8 s · hold

![semaphore_fox death](previews/semaphore_fox-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Semaphore Fox front](previews/semaphore_fox-front.png) | ![Semaphore Fox back](previews/semaphore_fox-back.png) | ![Semaphore Fox left](previews/semaphore_fox-left.png) |
| Right | Top | Bottom |
| ![Semaphore Fox right](previews/semaphore_fox-right.png) | ![Semaphore Fox top](previews/semaphore_fox-top.png) | ![Semaphore Fox bottom](previews/semaphore_fox-bottom.png) |

## Artwork

| Editor texture | [32 px icon](semaphore_fox.png) |
| --- | --- |
| ![Semaphore Fox texture](previews/semaphore_fox-texture.png) | ![Semaphore Fox icon](previews/semaphore_fox-icon.png) |

[Geometry](RP/models/entity/semaphore_fox.geo.json) · [Animation](RP/animations/semaphore_fox.animation.json) · [Emissive texture](RP/textures/entity/semaphore_fox.png) · [Behavior](BP/entities/semaphore_fox.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
