# Blimp Puffer

A pufferfish swallowed enough warm air to float and now tows the small parcels between the islands. When it is startled, the parcels get startled too.

![Blimp Puffer 3d](previews/blimp_puffer-3d.png)

[Standalone add-on](blimp_puffer.mcaddon) · [Blockbench project](blimp_puffer.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:blimp_puffer ~ ~ ~`. This creature rig has 9 bones and 56 cubes. The entity has 12 health. It plays `puff` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.5 s

![blimp_puffer full animation reel](previews/blimp_puffer-all.gif)

idle → cruise ×2 → puff → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/blimp_puffer-idle.gif) · 2.4 s · loop | [Cruise](previews/blimp_puffer-cruise.gif) · 1.2 s · loop |
|:---:|:---:|
| ![blimp_puffer idle](previews/blimp_puffer-idle.gif) | ![blimp_puffer cruise](previews/blimp_puffer-cruise.gif) |

| [Puff](previews/blimp_puffer-puff.gif) · 2.4 s · hold | [Hit](previews/blimp_puffer-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![blimp_puffer puff](previews/blimp_puffer-puff.gif) | ![blimp_puffer hit](previews/blimp_puffer-hit.gif) |

[Death](previews/blimp_puffer-death.gif) · 2 s · hold

![blimp_puffer death](previews/blimp_puffer-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Blimp Puffer front](previews/blimp_puffer-front.png) | ![Blimp Puffer back](previews/blimp_puffer-back.png) | ![Blimp Puffer left](previews/blimp_puffer-left.png) |
| Right | Top | Bottom |
| ![Blimp Puffer right](previews/blimp_puffer-right.png) | ![Blimp Puffer top](previews/blimp_puffer-top.png) | ![Blimp Puffer bottom](previews/blimp_puffer-bottom.png) |

## Artwork

| Editor texture | [32 px icon](blimp_puffer.png) |
| --- | --- |
| ![Blimp Puffer texture](previews/blimp_puffer-texture.png) | ![Blimp Puffer icon](previews/blimp_puffer-icon.png) |

[Geometry](RP/models/entity/blimp_puffer.geo.json) · [Animation](RP/animations/blimp_puffer.animation.json) · [Emissive texture](RP/textures/entity/blimp_puffer.png) · [Behavior](BP/entities/blimp_puffer.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
