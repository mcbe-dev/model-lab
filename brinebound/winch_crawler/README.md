# Winch Crawler

A salvage winch on four wheels with a crane arm bolted to the cab. It trundles along the wreck line, lowers its hook over the side and reels up whatever it catches.

![Winch Crawler 3d](previews/winch_crawler-3d.png)

[Brinebound](../README.md) · [Standalone add-on](winch_crawler.mcaddon) · [Blockbench project](winch_crawler.bbmodel) · [PNG icon](winch_crawler.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:winch_crawler ~ ~ ~
/event entity @e[type=modelling:winch_crawler,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 1.1 blocks across and 1.8 blocks high. The `haul` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The chassis rides on springs above four wheels, which make one turn per travel loop. The rope is five sliding segments, so it pays out at one thickness, and the drum turns with it. The death clip lets the brake slip, so the hook drops to the floor and drags the jib out over the starboard side. The crawler tips after it until the jib catches the fall, and it stays propped on two tires and the jib with the hook lying on the quay. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.5 s

![winch_crawler full animation reel](previews/winch_crawler-all.gif)

idle → walk ×3 → haul → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/winch_crawler-idle.gif) · 3 s · loop | [Walk](previews/winch_crawler-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![winch_crawler idle](previews/winch_crawler-idle.gif) | ![winch_crawler walk](previews/winch_crawler-walk.gif) |

| [Haul](previews/winch_crawler-haul.gif) · 2.9 s · hold | [Hit](previews/winch_crawler-hit.gif) · 0.7 s · hold |
|:---:|:---:|
| ![winch_crawler haul](previews/winch_crawler-haul.gif) | ![winch_crawler hit](previews/winch_crawler-hit.gif) |

[Death](previews/winch_crawler-death.gif) · 3 s · hold

![winch_crawler death](previews/winch_crawler-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Winch Crawler front](previews/winch_crawler-front.png) | ![Winch Crawler back](previews/winch_crawler-back.png) | ![Winch Crawler left](previews/winch_crawler-left.png) |
| Right | Top | Bottom |
| ![Winch Crawler right](previews/winch_crawler-right.png) | ![Winch Crawler top](previews/winch_crawler-top.png) | ![Winch Crawler bottom](previews/winch_crawler-bottom.png) |

## Surface and silhouette

| Box UV · 112 × 136 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Winch Crawler texture](previews/winch_crawler-texture.png) | ![Winch Crawler icon](previews/winch_crawler-icon.png) |

The editable project contains 87 cubes. Inspect the [geometry](RP/models/entity/winch_crawler.geo.json), [texture](RP/textures/entity/winch_crawler.png), [clips](RP/animations/winch_crawler.animation.json), [controller](RP/animation_controllers/winch_crawler.json) and [behavior](BP/entities/winch_crawler.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
