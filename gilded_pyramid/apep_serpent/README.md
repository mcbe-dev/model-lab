# Apep Serpent

Apep, the serpent of chaos who swallows the sun each night, sends a long-tailed shade of itself to the tomb. It rears and strikes with a mouth that glows like a dying ember.

![Apep Serpent 3d](previews/apep_serpent-3d.png)

[Gilded Pyramid](../README.md) · [Standalone add-on](apep_serpent.mcaddon) · [Blockbench project](apep_serpent.bbmodel) · [PNG icon](apep_serpent.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:apep_serpent ~ ~ ~
/event entity @e[type=modelling:apep_serpent,c=1] modelling:death
```

The colossus summons this creature. It also spawns from its own egg. It is hostile to players and has 40 health. The collision box measures 1.6 blocks across and 2 blocks high. The attack draws the neck back into an S, spreads the hood and strikes forward with the jaw wide. The delayed attack deals 6 damage 45 percent of the way through the clip. The death clip thrashes the neck, then lets it collapse toward the trail with the jaw open. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.75 s

![apep_serpent full animation reel](previews/apep_serpent-all.gif)

idle → walk ×3 → attack → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/apep_serpent-idle.gif) · 2.6 s · loop | [Walk](previews/apep_serpent-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![apep_serpent idle](previews/apep_serpent-idle.gif) | ![apep_serpent walk](previews/apep_serpent-walk.gif) |

| [Attack](previews/apep_serpent-attack.gif) · 1.6 s · hold | [Hit](previews/apep_serpent-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![apep_serpent attack](previews/apep_serpent-attack.gif) | ![apep_serpent hit](previews/apep_serpent-hit.gif) |

[Death](previews/apep_serpent-death.gif) · 2.2 s · hold

![apep_serpent death](previews/apep_serpent-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Apep Serpent front](previews/apep_serpent-front.png) | ![Apep Serpent back](previews/apep_serpent-back.png) | ![Apep Serpent left](previews/apep_serpent-left.png) |
| Right | Top | Bottom |
| ![Apep Serpent right](previews/apep_serpent-right.png) | ![Apep Serpent top](previews/apep_serpent-top.png) | ![Apep Serpent bottom](previews/apep_serpent-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 128 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Apep Serpent texture](previews/apep_serpent-texture.png) | ![Apep Serpent icon](previews/apep_serpent-icon.png) |

The editable project contains 49 cubes. Inspect the [geometry](RP/models/entity/apep_serpent.geo.json), [texture](RP/textures/entity/apep_serpent.png), [clips](RP/animations/apep_serpent.animation.json), [controller](RP/animation_controllers/apep_serpent.json) and [behavior](BP/entities/apep_serpent.json) and [loot](BP/loot_tables/entities/apep_serpent.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The turquoise eyes and red-orange suns use emissive alpha. They do not illuminate nearby blocks. Minecraft import, targeting, attack timing, summoning, loot and material response still need a live world test.
