# Slagfin Shark

The lava seas are too thick to swim in, so it swims above them, in the shimmer. Its fins are slag that never quite cools. By the time the two lights in the dark turn toward you, it has already smelled you.

![Slagfin Shark 3d](previews/slagfin_shark-3d.png)

[Netherglow Wilds](../README.md) · [Standalone add-on](slagfin_shark.mcaddon) · [Blockbench project](slagfin_shark.bbmodel) · [PNG icon](slagfin_shark.png)



## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:slagfin_shark ~ ~ ~
/event entity @e[type=modelling:slagfin_shark,c=1] modelling:rest
/event entity @e[type=modelling:slagfin_shark,c=1] modelling:wake
/event entity @e[type=modelling:slagfin_shark,c=1] modelling:death
```

It hunts players within 16 blocks and has 28 health. The collision box measures 1 blocks across and 1 blocks high. Fire and lava do not hurt it, and it may path through lava. It draws back with the tail bent, darts forward, snaps the jaws shut and tears sideways. The bite deals 7 damage 48 percent of the way through the clip, and 1 fire damage follow 0.6 seconds later.

When nothing is around it looks for `minecraft:magma` within 10 blocks and naps there for 24 seconds. It glides down onto its belly, lays the back fins together and lets the glow die. It lies on the ground like a ridge of blackstone. The tail tip stirs now and then. A player who comes too close ends the nap. The eyes light up, a beat of the tail runs forward through the body and lifts it into the air. The fin edges and the cracks in its flanks fade through 3 textures over 1.2 seconds, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by hand.

It twists, the glow goes out and it sinks and keels over onto its flank. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 22.5 s

![slagfin_shark full animation reel](previews/slagfin_shark-all.gif)

idle → walk → run ×2 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/slagfin_shark-idle.gif) · 4.5 s · loop | [Walk](previews/slagfin_shark-walk.gif) · 2.4 s · loop |
|:---:|:---:|
| ![slagfin_shark idle](previews/slagfin_shark-idle.gif) | ![slagfin_shark walk](previews/slagfin_shark-walk.gif) |

| [Run](previews/slagfin_shark-run.gif) · 1.2 s · loop | [Attack](previews/slagfin_shark-attack.gif) · 1.3 s · hold |
|:---:|:---:|
| ![slagfin_shark run](previews/slagfin_shark-run.gif) | ![slagfin_shark attack](previews/slagfin_shark-attack.gif) |

| [Settle](previews/slagfin_shark-settle.gif) · 1.8 s · hold | [Sleep](previews/slagfin_shark-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![slagfin_shark settle](previews/slagfin_shark-settle.gif) | ![slagfin_shark sleep](previews/slagfin_shark-sleep.gif) |

| [Wake](previews/slagfin_shark-wake.gif) · 1.7 s · hold | [Hit](previews/slagfin_shark-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![slagfin_shark wake](previews/slagfin_shark-wake.gif) | ![slagfin_shark hit](previews/slagfin_shark-hit.gif) |

[Death](previews/slagfin_shark-death.gif) · 2.4 s · hold

![slagfin_shark death](previews/slagfin_shark-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Slagfin Shark front](previews/slagfin_shark-front.png) | ![Slagfin Shark back](previews/slagfin_shark-back.png) | ![Slagfin Shark left](previews/slagfin_shark-left.png) |
| Right | Top | Bottom |
| ![Slagfin Shark right](previews/slagfin_shark-right.png) | ![Slagfin Shark top](previews/slagfin_shark-top.png) | ![Slagfin Shark bottom](previews/slagfin_shark-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 36 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Slagfin Shark texture](previews/slagfin_shark-texture.png) | ![Slagfin Shark icon](previews/slagfin_shark-icon.png) |

The editable project contains 28 cubes. Inspect the [geometry](RP/models/entity/slagfin_shark.geo.json), [burning texture](RP/textures/entity/slagfin_shark.png), [glowing texture](RP/textures/entity/slagfin_shark_dim1.png), [ash texture](RP/textures/entity/slagfin_shark_dim2.png), [clips](RP/animations/slagfin_shark.animation.json), [controller](RP/animation_controllers/slagfin_shark.json), [behavior](BP/entities/slagfin_shark.json) and [loot](BP/loot_tables/entities/slagfin_shark.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Glowstone, eyes, claws, embers and flames use emissive alpha. They do not illuminate nearby blocks. The small flames in the GIFs are drawn stand-ins for the vanilla particle. Minecraft import, targeting, the nap on magma, the burn and lava movement still need a live world test.
