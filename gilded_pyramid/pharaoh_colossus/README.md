# Pharaoh Colossus

A sandstone guardian raised to keep the pyramid of a forgotten king. A cursed sun burns in its chest, and when the tomb is opened it calls the old gods of chaos to its side.

![Pharaoh Colossus 3d](previews/pharaoh_colossus-3d.png)

[Gilded Pyramid](../README.md) · [Standalone add-on](pharaoh_colossus.mcaddon) · [Blockbench project](pharaoh_colossus.bbmodel) · [PNG icon](pharaoh_colossus.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:pharaoh_colossus ~ ~ ~
/event entity @e[type=modelling:pharaoh_colossus,c=1] modelling:death
```

This is the boss of the collection. It shows a boss bar within 48 blocks, resists knockback and ignores fire and damage from its own minions. It is hostile to players and has 320 health. The collision box measures 2.4 blocks across and 4.4 blocks high. The attack raises both fists over the nemes, holds them for a beat and brings them down together in front of the feet. The summoning spreads both arms, lifts the head and the winged sun and turns the chest disk a full circle while minions rise around the colossus. The planted body stays steady and the halo follows the lifting arms. The delayed attack deals 14 damage 50 percent of the way through the clip. The colossus can summon 3 × Sha Stalker, 2 × Serket Scorpion, 2 × Babi Baboon, 1 × Apep Serpent, 1 × Ammit Devourer, 1 × Sekhmet Lioness. Each group has its own weight and the shared cooldown is 16 seconds. The death clip staggers the colossus, lets the arms reach out and topples it face down onto the sand while the cursed sun stops turning. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 15.5 s

![pharaoh_colossus full animation reel](previews/pharaoh_colossus-all.gif)

summon → idle → walk ×2 → attack → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/pharaoh_colossus-summon.gif) · 3.2 s · hold | [Idle](previews/pharaoh_colossus-idle.gif) · 2.6 s · loop |
|:---:|:---:|
| ![pharaoh_colossus summon](previews/pharaoh_colossus-summon.gif) | ![pharaoh_colossus idle](previews/pharaoh_colossus-idle.gif) |

| [Walk](previews/pharaoh_colossus-walk.gif) · 1.5 s · loop | [Attack](previews/pharaoh_colossus-attack.gif) · 2 s · hold |
|:---:|:---:|
| ![pharaoh_colossus walk](previews/pharaoh_colossus-walk.gif) | ![pharaoh_colossus attack](previews/pharaoh_colossus-attack.gif) |

| [Hit](previews/pharaoh_colossus-hit.gif) · 0.45 s · hold | [Death](previews/pharaoh_colossus-death.gif) · 3.2 s · hold |
|:---:|:---:|
| ![pharaoh_colossus hit](previews/pharaoh_colossus-hit.gif) | ![pharaoh_colossus death](previews/pharaoh_colossus-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Pharaoh Colossus front](previews/pharaoh_colossus-front.png) | ![Pharaoh Colossus back](previews/pharaoh_colossus-back.png) | ![Pharaoh Colossus left](previews/pharaoh_colossus-left.png) |
| Right | Top | Bottom |
| ![Pharaoh Colossus right](previews/pharaoh_colossus-right.png) | ![Pharaoh Colossus top](previews/pharaoh_colossus-top.png) | ![Pharaoh Colossus bottom](previews/pharaoh_colossus-bottom.png) |

## Surface and silhouette

| Box UV · 256 × 256 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Pharaoh Colossus texture](previews/pharaoh_colossus-texture.png) | ![Pharaoh Colossus icon](previews/pharaoh_colossus-icon.png) |

The editable project contains 138 cubes. Inspect the [geometry](RP/models/entity/pharaoh_colossus.geo.json), [texture](RP/textures/entity/pharaoh_colossus.png), [clips](RP/animations/pharaoh_colossus.animation.json), [controller](RP/animation_controllers/pharaoh_colossus.json) and [behavior](BP/entities/pharaoh_colossus.json) and [loot](BP/loot_tables/entities/pharaoh_colossus.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The turquoise eyes and red-orange suns use emissive alpha. They do not illuminate nearby blocks. Minecraft import, targeting, attack timing, summoning, loot and material response still need a live world test.
