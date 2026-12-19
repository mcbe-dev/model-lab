# Ammit Devourer

Ammit waits beside the scales of judgement. Hearts heavier than the feather are hers to eat. The colossus lets her loose on thieves who come for the gold.

![Ammit Devourer 3d](previews/ammit_devourer-3d.png)

[Gilded Pyramid](../README.md) · [Standalone add-on](ammit_devourer.mcaddon) · [Blockbench project](ammit_devourer.bbmodel) · [PNG icon](ammit_devourer.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:ammit_devourer ~ ~ ~
/event entity @e[type=modelling:ammit_devourer,c=1] modelling:death
```

The colossus summons this creature. It also spawns from its own egg. It is hostile to players and has 46 health. The collision box measures 1.4 blocks across and 1.5 blocks high. The attack rears the crocodile head, opens the jaw to its widest and snaps it shut on the spot ahead. The delayed attack deals 7 damage 47 percent of the way through the clip. The death clip gapes the jaw, sags the hindquarters and rolls the devourer onto its side. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.75 s

![ammit_devourer full animation reel](previews/ammit_devourer-all.gif)

idle → walk ×3 → attack → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/ammit_devourer-idle.gif) · 2.6 s · loop | [Walk](previews/ammit_devourer-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![ammit_devourer idle](previews/ammit_devourer-idle.gif) | ![ammit_devourer walk](previews/ammit_devourer-walk.gif) |

| [Attack](previews/ammit_devourer-attack.gif) · 1.6 s · hold | [Hit](previews/ammit_devourer-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![ammit_devourer attack](previews/ammit_devourer-attack.gif) | ![ammit_devourer hit](previews/ammit_devourer-hit.gif) |

[Death](previews/ammit_devourer-death.gif) · 2.2 s · hold

![ammit_devourer death](previews/ammit_devourer-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Ammit Devourer front](previews/ammit_devourer-front.png) | ![Ammit Devourer back](previews/ammit_devourer-back.png) | ![Ammit Devourer left](previews/ammit_devourer-left.png) |
| Right | Top | Bottom |
| ![Ammit Devourer right](previews/ammit_devourer-right.png) | ![Ammit Devourer top](previews/ammit_devourer-top.png) | ![Ammit Devourer bottom](previews/ammit_devourer-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 128 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Ammit Devourer texture](previews/ammit_devourer-texture.png) | ![Ammit Devourer icon](previews/ammit_devourer-icon.png) |

The editable project contains 49 cubes. Inspect the [geometry](RP/models/entity/ammit_devourer.geo.json), [texture](RP/textures/entity/ammit_devourer.png), [clips](RP/animations/ammit_devourer.animation.json), [controller](RP/animation_controllers/ammit_devourer.json) and [behavior](BP/entities/ammit_devourer.json) and [loot](BP/loot_tables/entities/ammit_devourer.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The turquoise eyes and red-orange suns use emissive alpha. They do not illuminate nearby blocks. Minecraft import, targeting, attack timing, summoning, loot and material response still need a live world test.
