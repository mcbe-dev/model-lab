# Slagclaw Crab

It scrapes slag off the lava shore and melts it down in its claw. What it does with the rest of its day is wave the claw at other crabs. The small claw does all the actual work.

![Slagclaw Crab 3d](previews/slagclaw_crab-3d.png)

[Netherglow Wilds](../README.md) · [Standalone add-on](slagclaw_crab.mcaddon) · [Blockbench project](slagclaw_crab.bbmodel) · [PNG icon](slagclaw_crab.png)



## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:slagclaw_crab ~ ~ ~
/event entity @e[type=modelling:slagclaw_crab,c=1] modelling:rest
/event entity @e[type=modelling:slagclaw_crab,c=1] modelling:wake
/event entity @e[type=modelling:slagclaw_crab,c=1] modelling:death
```

It hunts players within 16 blocks and has 40 health. The collision box measures 1.4 blocks across and 0.9 blocks high. Fire and lava do not hurt it, and it may path through lava. It lifts the huge claw over its head with the jaws wide open, then brings it down and snaps it shut. The claw slam deals 8 damage 50 percent of the way through the clip, and 2 fire damage follow 0.6 seconds later.

When nothing is around it looks for `minecraft:magma` within 10 blocks and naps there for 24 seconds. It sinks onto its belly, pulls the legs in and lays the claw in front of its face like a door. A heap of blackstone. The dark claw moves a little with each breath. A player who comes too close ends the nap. The eyes pop up over the claw, the furnace lights and the legs push it off the ground. The furnace in the claw fades through 3 textures over 1.2 seconds, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by hand.

It rears up, topples onto its back and the legs curl in while the claw goes cold. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.85 s

![slagclaw_crab full animation reel](previews/slagclaw_crab-all.gif)

idle → walk ×3 → run ×4 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/slagclaw_crab-idle.gif) · 4 s · loop | [Walk](previews/slagclaw_crab-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![slagclaw_crab idle](previews/slagclaw_crab-idle.gif) | ![slagclaw_crab walk](previews/slagclaw_crab-walk.gif) |

| [Run](previews/slagclaw_crab-run.gif) · 0.6 s · loop | [Attack](previews/slagclaw_crab-attack.gif) · 1.4 s · hold |
|:---:|:---:|
| ![slagclaw_crab run](previews/slagclaw_crab-run.gif) | ![slagclaw_crab attack](previews/slagclaw_crab-attack.gif) |

| [Settle](previews/slagclaw_crab-settle.gif) · 1.4 s · hold | [Sleep](previews/slagclaw_crab-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![slagclaw_crab settle](previews/slagclaw_crab-settle.gif) | ![slagclaw_crab sleep](previews/slagclaw_crab-sleep.gif) |

| [Wake](previews/slagclaw_crab-wake.gif) · 1.5 s · hold | [Hit](previews/slagclaw_crab-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![slagclaw_crab wake](previews/slagclaw_crab-wake.gif) | ![slagclaw_crab hit](previews/slagclaw_crab-hit.gif) |

[Death](previews/slagclaw_crab-death.gif) · 2.2 s · hold

![slagclaw_crab death](previews/slagclaw_crab-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Slagclaw Crab front](previews/slagclaw_crab-front.png) | ![Slagclaw Crab back](previews/slagclaw_crab-back.png) | ![Slagclaw Crab left](previews/slagclaw_crab-left.png) |
| Right | Top | Bottom |
| ![Slagclaw Crab right](previews/slagclaw_crab-right.png) | ![Slagclaw Crab top](previews/slagclaw_crab-top.png) | ![Slagclaw Crab bottom](previews/slagclaw_crab-bottom.png) |

## Surface and silhouette

| Box UV · 96 × 60 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Slagclaw Crab texture](previews/slagclaw_crab-texture.png) | ![Slagclaw Crab icon](previews/slagclaw_crab-icon.png) |

The editable project contains 29 cubes. Inspect the [geometry](RP/models/entity/slagclaw_crab.geo.json), [burning texture](RP/textures/entity/slagclaw_crab.png), [glowing texture](RP/textures/entity/slagclaw_crab_dim1.png), [ash texture](RP/textures/entity/slagclaw_crab_dim2.png), [clips](RP/animations/slagclaw_crab.animation.json), [controller](RP/animation_controllers/slagclaw_crab.json), [behavior](BP/entities/slagclaw_crab.json) and [loot](BP/loot_tables/entities/slagclaw_crab.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Glowstone, eyes, claws, embers and flames use emissive alpha. They do not illuminate nearby blocks. The small flames in the GIFs are drawn stand-ins for the vanilla particle. Minecraft import, targeting, the nap on magma, the burn and lava movement still need a live world test.
