# Glowdust Moth

It eats glowstone and leaves the ceiling of the Nether full of holes. The eyes on its wings are there to scare off ghasts. It works on everybody else as well, until they notice how soft it looks.

![Glowdust Moth 3d](previews/glowdust_moth-3d.png)

[Netherglow Wilds](../README.md) · [Standalone add-on](glowdust_moth.mcaddon) · [Blockbench project](glowdust_moth.bbmodel) · [PNG icon](glowdust_moth.png)



## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:glowdust_moth ~ ~ ~
/event entity @e[type=modelling:glowdust_moth,c=1] modelling:rest
/event entity @e[type=modelling:glowdust_moth,c=1] modelling:wake
/event entity @e[type=modelling:glowdust_moth,c=1] modelling:death
```

It hunts players within 16 blocks and has 16 health. The collision box measures 1 blocks across and 0.9 blocks high. Fire and lava do not hurt it, and it may path through lava. It rises, folds the wings high over its back and beats them down once. The gust is full of burning dust. The dust burst deals 4 damage 50 percent of the way through the clip, and 2 fire damage follow 0.6 seconds later.

When nothing is around it looks for `minecraft:magma` within 10 blocks and naps there for 24 seconds. It flutters down, sits on the ground and folds the wings over its back like a roof. It looks like a dead leaf. The feelers twitch. A player who comes too close ends the nap. The wings shiver to get warm, spread out and carry it up. The smoldering edges of the wings fade through 3 textures over 1.2 seconds, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by hand.

It loses the beat, spirals down and lands with spread wings. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.3 s

![glowdust_moth full animation reel](previews/glowdust_moth-all.gif)

idle → walk ×2 → run ×3 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/glowdust_moth-idle.gif) · 2.4 s · loop | [Walk](previews/glowdust_moth-walk.gif) · 1.6 s · loop |
|:---:|:---:|
| ![glowdust_moth idle](previews/glowdust_moth-idle.gif) | ![glowdust_moth walk](previews/glowdust_moth-walk.gif) |

| [Run](previews/glowdust_moth-run.gif) · 0.8 s · loop | [Attack](previews/glowdust_moth-attack.gif) · 1.4 s · hold |
|:---:|:---:|
| ![glowdust_moth run](previews/glowdust_moth-run.gif) | ![glowdust_moth attack](previews/glowdust_moth-attack.gif) |

| [Settle](previews/glowdust_moth-settle.gif) · 1.8 s · hold | [Sleep](previews/glowdust_moth-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![glowdust_moth settle](previews/glowdust_moth-settle.gif) | ![glowdust_moth sleep](previews/glowdust_moth-sleep.gif) |

| [Wake](previews/glowdust_moth-wake.gif) · 1.7 s · hold | [Hit](previews/glowdust_moth-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![glowdust_moth wake](previews/glowdust_moth-wake.gif) | ![glowdust_moth hit](previews/glowdust_moth-hit.gif) |

[Death](previews/glowdust_moth-death.gif) · 2.4 s · hold

![glowdust_moth death](previews/glowdust_moth-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Glowdust Moth front](previews/glowdust_moth-front.png) | ![Glowdust Moth back](previews/glowdust_moth-back.png) | ![Glowdust Moth left](previews/glowdust_moth-left.png) |
| Right | Top | Bottom |
| ![Glowdust Moth right](previews/glowdust_moth-right.png) | ![Glowdust Moth top](previews/glowdust_moth-top.png) | ![Glowdust Moth bottom](previews/glowdust_moth-bottom.png) |

## Surface and silhouette

| Box UV · 112 × 52 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Glowdust Moth texture](previews/glowdust_moth-texture.png) | ![Glowdust Moth icon](previews/glowdust_moth-icon.png) |

The editable project contains 29 cubes. Inspect the [geometry](RP/models/entity/glowdust_moth.geo.json), [burning texture](RP/textures/entity/glowdust_moth.png), [glowing texture](RP/textures/entity/glowdust_moth_dim1.png), [ash texture](RP/textures/entity/glowdust_moth_dim2.png), [clips](RP/animations/glowdust_moth.animation.json), [controller](RP/animation_controllers/glowdust_moth.json), [behavior](BP/entities/glowdust_moth.json) and [loot](BP/loot_tables/entities/glowdust_moth.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Glowstone, eyes, claws, embers and flames use emissive alpha. They do not illuminate nearby blocks. The small flames in the GIFs are drawn stand-ins for the vanilla particle. Minecraft import, targeting, the nap on magma, the burn and lava movement still need a live world test.
