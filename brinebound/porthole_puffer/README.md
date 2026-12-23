# Porthole Puffer

A round pufferfish keeps watch through a pair of brass portholes with a short chain on one rim. When something startles it, it gulps itself into a ball and all its spines stand up.

![Porthole Puffer 3d](previews/porthole_puffer-3d.png)

[Brinebound](../README.md) · [Standalone add-on](porthole_puffer.mcaddon) · [Blockbench project](porthole_puffer.bbmodel) · [PNG icon](porthole_puffer.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:porthole_puffer ~ ~ ~
/event entity @e[type=modelling:porthole_puffer,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 0.9 blocks across and 1.4 blocks high. The `puff` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip lets the air out in two sputters, rolls the puffer belly up and lets it sink onto its back with the spines folded flat. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.1 s

![porthole_puffer full animation reel](previews/porthole_puffer-all.gif)

idle → walk ×3 → puff → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/porthole_puffer-idle.gif) · 4 s · loop | [Walk](previews/porthole_puffer-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![porthole_puffer idle](previews/porthole_puffer-idle.gif) | ![porthole_puffer walk](previews/porthole_puffer-walk.gif) |

| [Puff](previews/porthole_puffer-puff.gif) · 2.4 s · hold | [Hit](previews/porthole_puffer-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![porthole_puffer puff](previews/porthole_puffer-puff.gif) | ![porthole_puffer hit](previews/porthole_puffer-hit.gif) |

[Death](previews/porthole_puffer-death.gif) · 2.4 s · hold

![porthole_puffer death](previews/porthole_puffer-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Porthole Puffer front](previews/porthole_puffer-front.png) | ![Porthole Puffer back](previews/porthole_puffer-back.png) | ![Porthole Puffer left](previews/porthole_puffer-left.png) |
| Right | Top | Bottom |
| ![Porthole Puffer right](previews/porthole_puffer-right.png) | ![Porthole Puffer top](previews/porthole_puffer-top.png) | ![Porthole Puffer bottom](previews/porthole_puffer-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 80 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Porthole Puffer texture](previews/porthole_puffer-texture.png) | ![Porthole Puffer icon](previews/porthole_puffer-icon.png) |

The editable project contains 92 cubes. Inspect the [geometry](RP/models/entity/porthole_puffer.geo.json), [texture](RP/textures/entity/porthole_puffer.png), [clips](RP/animations/porthole_puffer.animation.json), [controller](RP/animation_controllers/porthole_puffer.json) and [behavior](BP/entities/porthole_puffer.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
