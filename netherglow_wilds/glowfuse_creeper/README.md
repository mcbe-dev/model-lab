# Glowfuse Creeper

It hovers up to strangers without a sound, the way creepers do. Then the quills light up, one row after the other. Unlike its cousins it survives the bang and comes back for another.

![Glowfuse Creeper 3d](previews/glowfuse_creeper-3d.png)

[Netherglow Wilds](../README.md) · [Standalone add-on](glowfuse_creeper.mcaddon) · [Blockbench project](glowfuse_creeper.bbmodel) · [PNG icon](glowfuse_creeper.png)



## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:glowfuse_creeper ~ ~ ~
/event entity @e[type=modelling:glowfuse_creeper,c=1] modelling:rest
/event entity @e[type=modelling:glowfuse_creeper,c=1] modelling:wake
/event entity @e[type=modelling:glowfuse_creeper,c=1] modelling:death
```

It hunts players within 16 blocks and has 22 health. The collision box measures 0.9 blocks across and 1.5 blocks high. Fire and lava do not hurt it, and it may path through lava. It freezes, trembles and swells while the quills rise, then bursts in a flash of heat and shrinks back. The burst deals 6 damage 58 percent of the way through the clip, and 1 fire damage follow 0.6 seconds later.

When nothing is around it looks for `minecraft:magma` within 10 blocks and naps there for 24 seconds. It sinks to the ground, folds the flukes under the head and lays the quills flat. It rests on its beard. The quills lift a little with each breath. A player who comes too close ends the nap. The quills bristle row by row, the fins catch fire and lift it off the ground. The fins and flukes fade through 3 textures over 1.2 seconds, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by hand.

It flickers, drops and rolls onto its cheek and the last quills sag. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 22.8 s

![glowfuse_creeper full animation reel](previews/glowfuse_creeper-all.gif)

idle → walk → run ×2 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/glowfuse_creeper-idle.gif) · 4.5 s · loop | [Walk](previews/glowfuse_creeper-walk.gif) · 2.4 s · loop |
|:---:|:---:|
| ![glowfuse_creeper idle](previews/glowfuse_creeper-idle.gif) | ![glowfuse_creeper walk](previews/glowfuse_creeper-walk.gif) |

| [Run](previews/glowfuse_creeper-run.gif) · 1.3 s · loop | [Attack](previews/glowfuse_creeper-attack.gif) · 1.7 s · hold |
|:---:|:---:|
| ![glowfuse_creeper run](previews/glowfuse_creeper-run.gif) | ![glowfuse_creeper attack](previews/glowfuse_creeper-attack.gif) |

| [Settle](previews/glowfuse_creeper-settle.gif) · 1.7 s · hold | [Sleep](previews/glowfuse_creeper-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![glowfuse_creeper settle](previews/glowfuse_creeper-settle.gif) | ![glowfuse_creeper sleep](previews/glowfuse_creeper-sleep.gif) |

| [Wake](previews/glowfuse_creeper-wake.gif) · 1.6 s · hold | [Hit](previews/glowfuse_creeper-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![glowfuse_creeper wake](previews/glowfuse_creeper-wake.gif) | ![glowfuse_creeper hit](previews/glowfuse_creeper-hit.gif) |

[Death](previews/glowfuse_creeper-death.gif) · 2.3 s · hold

![glowfuse_creeper death](previews/glowfuse_creeper-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Glowfuse Creeper front](previews/glowfuse_creeper-front.png) | ![Glowfuse Creeper back](previews/glowfuse_creeper-back.png) | ![Glowfuse Creeper left](previews/glowfuse_creeper-left.png) |
| Right | Top | Bottom |
| ![Glowfuse Creeper right](previews/glowfuse_creeper-right.png) | ![Glowfuse Creeper top](previews/glowfuse_creeper-top.png) | ![Glowfuse Creeper bottom](previews/glowfuse_creeper-bottom.png) |

## Surface and silhouette

| Box UV · 64 × 40 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Glowfuse Creeper texture](previews/glowfuse_creeper-texture.png) | ![Glowfuse Creeper icon](previews/glowfuse_creeper-icon.png) |

The editable project contains 40 cubes. Inspect the [geometry](RP/models/entity/glowfuse_creeper.geo.json), [burning texture](RP/textures/entity/glowfuse_creeper.png), [glowing texture](RP/textures/entity/glowfuse_creeper_dim1.png), [ash texture](RP/textures/entity/glowfuse_creeper_dim2.png), [clips](RP/animations/glowfuse_creeper.animation.json), [controller](RP/animation_controllers/glowfuse_creeper.json), [behavior](BP/entities/glowfuse_creeper.json) and [loot](BP/loot_tables/entities/glowfuse_creeper.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Glowstone, eyes, claws, embers and flames use emissive alpha. They do not illuminate nearby blocks. The small flames in the GIFs are drawn stand-ins for the vanilla particle. Minecraft import, targeting, the nap on magma, the burn and lava movement still need a live world test.
