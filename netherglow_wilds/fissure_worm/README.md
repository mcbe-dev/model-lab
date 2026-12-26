# Fissure Worm

Most fissures in the Nether are not cracks in the rock. They are the ones it left behind. It feels footsteps through the ground, rises beside them and opens up to see who it is.

![Fissure Worm 3d](previews/fissure_worm-3d.png)

[Netherglow Wilds](../README.md) · [Standalone add-on](fissure_worm.mcaddon) · [Blockbench project](fissure_worm.bbmodel) · [PNG icon](fissure_worm.png)



## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:fissure_worm ~ ~ ~
/event entity @e[type=modelling:fissure_worm,c=1] modelling:rest
/event entity @e[type=modelling:fissure_worm,c=1] modelling:wake
/event entity @e[type=modelling:fissure_worm,c=1] modelling:death
```

It hunts players within 16 blocks and has 44 health. The collision box measures 1 blocks across and 1.6 blocks high. Fire and lava do not hurt it, and it may path through lava. It rears up with the plates wide open, then the whole front end drops forward and snaps shut. The lunge deals 8 damage 48 percent of the way through the clip, and 2 fire damage follow 0.6 seconds later.

When nothing is around it looks for `minecraft:magma` within 10 blocks and naps there for 24 seconds. The front end sinks to the ground, the plates close tight and the tail curls around. It lies in a curve like a crack that has cooled. A swell runs through the rings now and then. A player who comes too close ends the nap. The seams light up from tail to head, it rises and opens the plates in a wide yawn. The seams and the throat fade through 3 textures over 1.2 seconds, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by hand.

It stretches up straight, sways and comes down like a felled tree. The plates fall open. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 24.45 s

![fissure_worm full animation reel](previews/fissure_worm-all.gif)

idle → walk ×2 → run ×3 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/fissure_worm-idle.gif) · 4.8 s · loop | [Walk](previews/fissure_worm-walk.gif) · 1.8 s · loop |
|:---:|:---:|
| ![fissure_worm idle](previews/fissure_worm-idle.gif) | ![fissure_worm walk](previews/fissure_worm-walk.gif) |

| [Run](previews/fissure_worm-run.gif) · 0.9 s · loop | [Attack](previews/fissure_worm-attack.gif) · 1.35 s · hold |
|:---:|:---:|
| ![fissure_worm run](previews/fissure_worm-run.gif) | ![fissure_worm attack](previews/fissure_worm-attack.gif) |

| [Settle](previews/fissure_worm-settle.gif) · 1.8 s · hold | [Sleep](previews/fissure_worm-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![fissure_worm settle](previews/fissure_worm-settle.gif) | ![fissure_worm sleep](previews/fissure_worm-sleep.gif) |

| [Wake](previews/fissure_worm-wake.gif) · 1.8 s · hold | [Hit](previews/fissure_worm-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![fissure_worm wake](previews/fissure_worm-wake.gif) | ![fissure_worm hit](previews/fissure_worm-hit.gif) |

[Death](previews/fissure_worm-death.gif) · 2.4 s · hold

![fissure_worm death](previews/fissure_worm-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Fissure Worm front](previews/fissure_worm-front.png) | ![Fissure Worm back](previews/fissure_worm-back.png) | ![Fissure Worm left](previews/fissure_worm-left.png) |
| Right | Top | Bottom |
| ![Fissure Worm right](previews/fissure_worm-right.png) | ![Fissure Worm top](previews/fissure_worm-top.png) | ![Fissure Worm bottom](previews/fissure_worm-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 64 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Fissure Worm texture](previews/fissure_worm-texture.png) | ![Fissure Worm icon](previews/fissure_worm-icon.png) |

The editable project contains 19 cubes. Inspect the [geometry](RP/models/entity/fissure_worm.geo.json), [burning texture](RP/textures/entity/fissure_worm.png), [glowing texture](RP/textures/entity/fissure_worm_dim1.png), [ash texture](RP/textures/entity/fissure_worm_dim2.png), [clips](RP/animations/fissure_worm.animation.json), [controller](RP/animation_controllers/fissure_worm.json), [behavior](BP/entities/fissure_worm.json) and [loot](BP/loot_tables/entities/fissure_worm.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Glowstone, eyes, claws, embers and flames use emissive alpha. They do not illuminate nearby blocks. The small flames in the GIFs are drawn stand-ins for the vanilla particle. Minecraft import, targeting, the nap on magma, the burn and lava movement still need a live world test.
