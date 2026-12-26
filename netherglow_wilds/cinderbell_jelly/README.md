# Cinderbell Jelly

It drifts over the lava seas in swarms, so slowly that nobody notices them arrive. Travelers follow the light because it looks like a window. The tentacles only want to know what followed them.

![Cinderbell Jelly 3d](previews/cinderbell_jelly-3d.png)

[Netherglow Wilds](../README.md) · [Standalone add-on](cinderbell_jelly.mcaddon) · [Blockbench project](cinderbell_jelly.bbmodel) · [PNG icon](cinderbell_jelly.png)



## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:cinderbell_jelly ~ ~ ~
/event entity @e[type=modelling:cinderbell_jelly,c=1] modelling:rest
/event entity @e[type=modelling:cinderbell_jelly,c=1] modelling:wake
/event entity @e[type=modelling:cinderbell_jelly,c=1] modelling:death
```

It hunts players within 16 blocks and has 20 health. The collision box measures 1.05 blocks across and 1.7 blocks high. Fire and lava do not hurt it, and it may path through lava. It draws itself together, darts forward and throws all four tentacles ahead of it. The sting deals 5 damage 50 percent of the way through the clip, and 2 fire damage follow 0.6 seconds later.

When nothing is around it looks for `minecraft:magma` within 10 blocks and naps there for 24 seconds. It sinks until the bell sits on the ground like a dome and the tentacles lie spread around it. The bell lies on the ground and rises and falls very slowly. The lamp stays lit. A player who comes too close ends the nap. The hem swells, the bell lifts off and pulls the tentacles together below it. The tentacles, the hem and the inside of the bell fade through 3 textures over 1.2 seconds, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by hand.

It pumps twice, runs out of heat and drops. The bell tips over and the tentacles go limp. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 23.15 s

![cinderbell_jelly full animation reel](previews/cinderbell_jelly-all.gif)

idle → walk → run ×2 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/cinderbell_jelly-idle.gif) · 4 s · loop | [Walk](previews/cinderbell_jelly-walk.gif) · 2.4 s · loop |
|:---:|:---:|
| ![cinderbell_jelly idle](previews/cinderbell_jelly-idle.gif) | ![cinderbell_jelly walk](previews/cinderbell_jelly-walk.gif) |

| [Run](previews/cinderbell_jelly-run.gif) · 1.2 s · loop | [Attack](previews/cinderbell_jelly-attack.gif) · 1.6 s · hold |
|:---:|:---:|
| ![cinderbell_jelly run](previews/cinderbell_jelly-run.gif) | ![cinderbell_jelly attack](previews/cinderbell_jelly-attack.gif) |

| [Settle](previews/cinderbell_jelly-settle.gif) · 2 s · hold | [Sleep](previews/cinderbell_jelly-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![cinderbell_jelly settle](previews/cinderbell_jelly-settle.gif) | ![cinderbell_jelly sleep](previews/cinderbell_jelly-sleep.gif) |

| [Wake](previews/cinderbell_jelly-wake.gif) · 1.9 s · hold | [Hit](previews/cinderbell_jelly-hit.gif) · 0.55 s · hold |
|:---:|:---:|
| ![cinderbell_jelly wake](previews/cinderbell_jelly-wake.gif) | ![cinderbell_jelly hit](previews/cinderbell_jelly-hit.gif) |

[Death](previews/cinderbell_jelly-death.gif) · 2.8 s · hold

![cinderbell_jelly death](previews/cinderbell_jelly-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Cinderbell Jelly front](previews/cinderbell_jelly-front.png) | ![Cinderbell Jelly back](previews/cinderbell_jelly-back.png) | ![Cinderbell Jelly left](previews/cinderbell_jelly-left.png) |
| Right | Top | Bottom |
| ![Cinderbell Jelly right](previews/cinderbell_jelly-right.png) | ![Cinderbell Jelly top](previews/cinderbell_jelly-top.png) | ![Cinderbell Jelly bottom](previews/cinderbell_jelly-bottom.png) |

## Surface and silhouette

| Box UV · 112 × 40 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Cinderbell Jelly texture](previews/cinderbell_jelly-texture.png) | ![Cinderbell Jelly icon](previews/cinderbell_jelly-icon.png) |

The editable project contains 21 cubes. Inspect the [geometry](RP/models/entity/cinderbell_jelly.geo.json), [burning texture](RP/textures/entity/cinderbell_jelly.png), [glowing texture](RP/textures/entity/cinderbell_jelly_dim1.png), [ash texture](RP/textures/entity/cinderbell_jelly_dim2.png), [clips](RP/animations/cinderbell_jelly.animation.json), [controller](RP/animation_controllers/cinderbell_jelly.json), [behavior](BP/entities/cinderbell_jelly.json) and [loot](BP/loot_tables/entities/cinderbell_jelly.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Glowstone, eyes, claws, embers and flames use emissive alpha. They do not illuminate nearby blocks. The small flames in the GIFs are drawn stand-ins for the vanilla particle. Minecraft import, targeting, the nap on magma, the burn and lava movement still need a live world test.
