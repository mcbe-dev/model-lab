# Buoy Seal

A seal balances the harbour buoy on its head while the airships moor. When the buoy is needed in the water, the seal goes with it.

![Buoy Seal 3d](previews/buoy_seal-3d.png)

[Standalone add-on](buoy_seal.mcaddon) · [Blockbench project](buoy_seal.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:buoy_seal ~ ~ ~`. This creature rig has 6 bones and 24 cubes. The entity has 16 health. It plays `balance` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.5 s

![buoy_seal full animation reel](previews/buoy_seal-all.gif)

idle → scoot ×3 → balance → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/buoy_seal-idle.gif) · 3.2 s · loop | [Scoot](previews/buoy_seal-scoot.gif) · 1 s · loop |
|:---:|:---:|
| ![buoy_seal idle](previews/buoy_seal-idle.gif) | ![buoy_seal scoot](previews/buoy_seal-scoot.gif) |

| [Balance](previews/buoy_seal-balance.gif) · 3.2 s · hold | [Hit](previews/buoy_seal-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![buoy_seal balance](previews/buoy_seal-balance.gif) | ![buoy_seal hit](previews/buoy_seal-hit.gif) |

[Death](previews/buoy_seal-death.gif) · 1.8 s · hold

![buoy_seal death](previews/buoy_seal-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Buoy Seal front](previews/buoy_seal-front.png) | ![Buoy Seal back](previews/buoy_seal-back.png) | ![Buoy Seal left](previews/buoy_seal-left.png) |
| Right | Top | Bottom |
| ![Buoy Seal right](previews/buoy_seal-right.png) | ![Buoy Seal top](previews/buoy_seal-top.png) | ![Buoy Seal bottom](previews/buoy_seal-bottom.png) |

## Artwork

| Editor texture | [32 px icon](buoy_seal.png) |
| --- | --- |
| ![Buoy Seal texture](previews/buoy_seal-texture.png) | ![Buoy Seal icon](previews/buoy_seal-icon.png) |

[Geometry](RP/models/entity/buoy_seal.geo.json) · [Animation](RP/animations/buoy_seal.animation.json) · [Emissive texture](RP/textures/entity/buoy_seal.png) · [Behavior](BP/entities/buoy_seal.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
