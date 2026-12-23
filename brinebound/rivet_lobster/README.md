# Rivet Lobster

A lobster in riveted brass plate inspects the hull welds. It tests every seam with a heavy crusher claw and a slim cutter, and snips at the ones that fail.

![Rivet Lobster 3d](previews/rivet_lobster-3d.png)

[Brinebound](../README.md) · [Standalone add-on](rivet_lobster.mcaddon) · [Blockbench project](rivet_lobster.bbmodel) · [PNG icon](rivet_lobster.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:rivet_lobster ~ ~ ~
/event entity @e[type=modelling:rivet_lobster,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 1.5 blocks across and 1.3 blocks high. The `snip` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip gives one last tail flick, lets the legs slide apart, drops both claws open on the planks and unrolls the abdomen flat behind it. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.5 s

![rivet_lobster full animation reel](previews/rivet_lobster-all.gif)

idle → walk ×3 → snip → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/rivet_lobster-idle.gif) · 4 s · loop | [Walk](previews/rivet_lobster-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![rivet_lobster idle](previews/rivet_lobster-idle.gif) | ![rivet_lobster walk](previews/rivet_lobster-walk.gif) |

| [Snip](previews/rivet_lobster-snip.gif) · 2.4 s · hold | [Hit](previews/rivet_lobster-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![rivet_lobster snip](previews/rivet_lobster-snip.gif) | ![rivet_lobster hit](previews/rivet_lobster-hit.gif) |

[Death](previews/rivet_lobster-death.gif) · 2.4 s · hold

![rivet_lobster death](previews/rivet_lobster-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Rivet Lobster front](previews/rivet_lobster-front.png) | ![Rivet Lobster back](previews/rivet_lobster-back.png) | ![Rivet Lobster left](previews/rivet_lobster-left.png) |
| Right | Top | Bottom |
| ![Rivet Lobster right](previews/rivet_lobster-right.png) | ![Rivet Lobster top](previews/rivet_lobster-top.png) | ![Rivet Lobster bottom](previews/rivet_lobster-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 128 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Rivet Lobster texture](previews/rivet_lobster-texture.png) | ![Rivet Lobster icon](previews/rivet_lobster-icon.png) |

The editable project contains 86 cubes. Inspect the [geometry](RP/models/entity/rivet_lobster.geo.json), [texture](RP/textures/entity/rivet_lobster.png), [clips](RP/animations/rivet_lobster.animation.json), [controller](RP/animation_controllers/rivet_lobster.json) and [behavior](BP/entities/rivet_lobster.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
