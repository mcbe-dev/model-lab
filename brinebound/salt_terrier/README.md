# Salt Terrier

A scruffy harbor terrier keeps watch in a yellow sou'wester and a life-ring collar. After a dive it shakes the sea out of its coat from ears to tail.

![Salt Terrier 3d](previews/salt_terrier-3d.png)

[Brinebound](../README.md) · [Standalone add-on](salt_terrier.mcaddon) · [Blockbench project](salt_terrier.bbmodel) · [PNG icon](salt_terrier.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:salt_terrier ~ ~ ~
/event entity @e[type=modelling:salt_terrier,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 0.8 blocks across and 1.3 blocks high. The `shake` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip gives one last weak shake, slides the forelegs apart and lays the terrier down on its belly with its chin on the planks and the hat over its eyes. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.75 s

![salt_terrier full animation reel](previews/salt_terrier-all.gif)

idle → walk ×5 → shake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/salt_terrier-idle.gif) · 4 s · loop | [Walk](previews/salt_terrier-walk.gif) · 0.5 s · loop |
|:---:|:---:|
| ![salt_terrier idle](previews/salt_terrier-idle.gif) | ![salt_terrier walk](previews/salt_terrier-walk.gif) |

| [Shake](previews/salt_terrier-shake.gif) · 1.8 s · hold | [Hit](previews/salt_terrier-hit.gif) · 0.35 s · hold |
|:---:|:---:|
| ![salt_terrier shake](previews/salt_terrier-shake.gif) | ![salt_terrier hit](previews/salt_terrier-hit.gif) |

[Death](previews/salt_terrier-death.gif) · 2.2 s · hold

![salt_terrier death](previews/salt_terrier-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Salt Terrier front](previews/salt_terrier-front.png) | ![Salt Terrier back](previews/salt_terrier-back.png) | ![Salt Terrier left](previews/salt_terrier-left.png) |
| Right | Top | Bottom |
| ![Salt Terrier right](previews/salt_terrier-right.png) | ![Salt Terrier top](previews/salt_terrier-top.png) | ![Salt Terrier bottom](previews/salt_terrier-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 100 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Salt Terrier texture](previews/salt_terrier-texture.png) | ![Salt Terrier icon](previews/salt_terrier-icon.png) |

The editable project contains 64 cubes. Inspect the [geometry](RP/models/entity/salt_terrier.geo.json), [texture](RP/textures/entity/salt_terrier.png), [clips](RP/animations/salt_terrier.animation.json), [controller](RP/animation_controllers/salt_terrier.json) and [behavior](BP/entities/salt_terrier.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
