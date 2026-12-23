# Deckhand Puffin

A puffin deckhand in a red knit cap runs errands along the rail with three silver sprats across its striped beak. When it is proud of a delivery it whirs its stubby wings and lifts off the planks for a moment.

![Deckhand Puffin 3d](previews/deckhand_puffin-3d.png)

[Brinebound](../README.md) · [Standalone add-on](deckhand_puffin.mcaddon) · [Blockbench project](deckhand_puffin.bbmodel) · [PNG icon](deckhand_puffin.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:deckhand_puffin ~ ~ ~
/event entity @e[type=modelling:deckhand_puffin,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 0.75 blocks across and 1.5 blocks high. The `flap` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip makes the puffin reel, sit down hard and topple over backwards, which throws the three sprats out of its beak and onto the planks beside it, before its head lolls to the side and the cap slides off. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.9 s

![deckhand_puffin full animation reel](previews/deckhand_puffin-all.gif)

idle → walk ×4 → flap → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/deckhand_puffin-idle.gif) · 3.6 s · loop | [Walk](previews/deckhand_puffin-walk.gif) · 0.6 s · loop |
|:---:|:---:|
| ![deckhand_puffin idle](previews/deckhand_puffin-idle.gif) | ![deckhand_puffin walk](previews/deckhand_puffin-walk.gif) |

| [Flap](previews/deckhand_puffin-flap.gif) · 2.2 s · hold | [Hit](previews/deckhand_puffin-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![deckhand_puffin flap](previews/deckhand_puffin-flap.gif) | ![deckhand_puffin hit](previews/deckhand_puffin-hit.gif) |

[Death](previews/deckhand_puffin-death.gif) · 2.4 s · hold

![deckhand_puffin death](previews/deckhand_puffin-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Deckhand Puffin front](previews/deckhand_puffin-front.png) | ![Deckhand Puffin back](previews/deckhand_puffin-back.png) | ![Deckhand Puffin left](previews/deckhand_puffin-left.png) |
| Right | Top | Bottom |
| ![Deckhand Puffin right](previews/deckhand_puffin-right.png) | ![Deckhand Puffin top](previews/deckhand_puffin-top.png) | ![Deckhand Puffin bottom](previews/deckhand_puffin-bottom.png) |

## Surface and silhouette

| Box UV · 112 × 100 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Deckhand Puffin texture](previews/deckhand_puffin-texture.png) | ![Deckhand Puffin icon](previews/deckhand_puffin-icon.png) |

The editable project contains 66 cubes. Inspect the [geometry](RP/models/entity/deckhand_puffin.geo.json), [texture](RP/textures/entity/deckhand_puffin.png), [clips](RP/animations/deckhand_puffin.animation.json), [controller](RP/animation_controllers/deckhand_puffin.json) and [behavior](BP/entities/deckhand_puffin.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
