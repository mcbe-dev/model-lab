# Scarf Seal

A spotted seal guards the breathing hole beside the camp. Someone knitted it a scarf and it has been proud ever since.

![Scarf Seal 3d](previews/scarf_seal-3d.png)

Download the [standalone add-on](scarf_seal.mcaddon), open the [Blockbench project](scarf_seal.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:scarf_seal ~ ~ ~`. This creature rig has 23 bones and 51 cubes. The entity has 20 health. It plays `applaud` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.7 s

![scarf_seal full animation reel](previews/scarf_seal-all.gif)

idle → scoot ×2 → applaud → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/scarf_seal-idle.gif) · 3.2 s · loop | [Scoot](previews/scarf_seal-scoot.gif) · 1.2 s · loop |
|:---:|:---:|
| ![scarf_seal idle](previews/scarf_seal-idle.gif) | ![scarf_seal scoot](previews/scarf_seal-scoot.gif) |

| [Applaud](previews/scarf_seal-applaud.gif) · 2.6 s · hold | [Hit](previews/scarf_seal-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![scarf_seal applaud](previews/scarf_seal-applaud.gif) | ![scarf_seal hit](previews/scarf_seal-hit.gif) |

[Death](previews/scarf_seal-death.gif) · 2.2 s · hold

![scarf_seal death](previews/scarf_seal-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Scarf Seal front](previews/scarf_seal-front.png) | ![Scarf Seal back](previews/scarf_seal-back.png) | ![Scarf Seal left](previews/scarf_seal-left.png) |
| Right | Top | Bottom |
| ![Scarf Seal right](previews/scarf_seal-right.png) | ![Scarf Seal top](previews/scarf_seal-top.png) | ![Scarf Seal bottom](previews/scarf_seal-bottom.png) |

## Artwork

| Editor texture | [32 px icon](scarf_seal.png) |
| --- | --- |
| ![Scarf Seal texture](previews/scarf_seal-texture.png) | ![Scarf Seal icon](previews/scarf_seal-icon.png) |

Source files: [Geometry](RP/models/entity/scarf_seal.geo.json), [Animation](RP/animations/scarf_seal.animation.json), [Emissive texture](RP/textures/entity/scarf_seal.png), [Behavior](BP/entities/scarf_seal.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
