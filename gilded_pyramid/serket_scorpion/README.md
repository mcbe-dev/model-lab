# Serket Scorpion

An obsidian scorpion sworn to Serket. The gold on its plates is the gold it guards, and the green glow in its sting is the venom of the old embalmers.

![Serket Scorpion 3d](previews/serket_scorpion-3d.png)

[Gilded Pyramid](../README.md) · [Standalone add-on](serket_scorpion.mcaddon) · [Blockbench project](serket_scorpion.bbmodel) · [PNG icon](serket_scorpion.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:serket_scorpion ~ ~ ~
/event entity @e[type=modelling:serket_scorpion,c=1] modelling:death
```

The colossus summons this creature. It also spawns from its own egg. It is hostile to players and has 28 health. The collision box measures 1.4 blocks across and 1.2 blocks high. The attack raises the claws, arches the tail over the back and drives the glowing sting down in front. The delayed attack deals 5 damage 47 percent of the way through the clip. The death clip curls the legs, lowers the claws and lets the tail fall flat behind the body. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.55 s

![serket_scorpion full animation reel](previews/serket_scorpion-all.gif)

idle → walk ×3 → attack → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/serket_scorpion-idle.gif) · 2.6 s · loop | [Walk](previews/serket_scorpion-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![serket_scorpion idle](previews/serket_scorpion-idle.gif) | ![serket_scorpion walk](previews/serket_scorpion-walk.gif) |

| [Attack](previews/serket_scorpion-attack.gif) · 1.6 s · hold | [Hit](previews/serket_scorpion-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![serket_scorpion attack](previews/serket_scorpion-attack.gif) | ![serket_scorpion hit](previews/serket_scorpion-hit.gif) |

[Death](previews/serket_scorpion-death.gif) · 2 s · hold

![serket_scorpion death](previews/serket_scorpion-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Serket Scorpion front](previews/serket_scorpion-front.png) | ![Serket Scorpion back](previews/serket_scorpion-back.png) | ![Serket Scorpion left](previews/serket_scorpion-left.png) |
| Right | Top | Bottom |
| ![Serket Scorpion right](previews/serket_scorpion-right.png) | ![Serket Scorpion top](previews/serket_scorpion-top.png) | ![Serket Scorpion bottom](previews/serket_scorpion-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 64 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Serket Scorpion texture](previews/serket_scorpion-texture.png) | ![Serket Scorpion icon](previews/serket_scorpion-icon.png) |

The editable project contains 55 cubes. Inspect the [geometry](RP/models/entity/serket_scorpion.geo.json), [texture](RP/textures/entity/serket_scorpion.png), [clips](RP/animations/serket_scorpion.animation.json), [controller](RP/animation_controllers/serket_scorpion.json) and [behavior](BP/entities/serket_scorpion.json) and [loot](BP/loot_tables/entities/serket_scorpion.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The turquoise eyes and red-orange suns use emissive alpha. They do not illuminate nearby blocks. Minecraft import, targeting, attack timing, summoning, loot and material response still need a live world test.
