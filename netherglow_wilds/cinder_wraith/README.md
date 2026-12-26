# Cinder Wraith

When a netherrack ridge burns through, the last block sometimes gets up and leaves. Its limbs are nothing but fire below the elbow. It pats the ground as it drifts, looking for something solid to stand on.

![Cinder Wraith 3d](previews/cinder_wraith-3d.png)

[Netherglow Wilds](../README.md) · [Standalone add-on](cinder_wraith.mcaddon) · [Blockbench project](cinder_wraith.bbmodel) · [PNG icon](cinder_wraith.png)



## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:cinder_wraith ~ ~ ~
/event entity @e[type=modelling:cinder_wraith,c=1] modelling:rest
/event entity @e[type=modelling:cinder_wraith,c=1] modelling:wake
/event entity @e[type=modelling:cinder_wraith,c=1] modelling:death
```

It hunts players within 16 blocks and has 26 health. The collision box measures 0.95 blocks across and 1.5 blocks high. Fire and lava do not hurt it, and it may path through lava. It leans back, throws both limbs over its head and slaps them together on the ground in front. The slap deals 6 damage 50 percent of the way through the clip, and 3 fire damage follow 0.6 seconds later.

When nothing is around it looks for `minecraft:magma` within 10 blocks and naps there for 24 seconds. It sinks until the cube sits on the ground, spreads the limbs to both sides and lets them burn down. It could be any block of netherrack with two scorched marks beside it. It swells a little with each breath. A player who comes too close ends the nap. The cracks light up, the limbs push the cube off the ground and it shakes off the ash. The limbs and the cracks on its crown fade through 3 textures over 1.2 seconds, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by hand.

The fire runs out of the limbs, the cube falls, rocks on an edge and comes to rest on its face. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.7 s

![cinder_wraith full animation reel](previews/cinder_wraith-all.gif)

idle → walk ×2 → run ×3 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/cinder_wraith-idle.gif) · 3.6 s · loop | [Walk](previews/cinder_wraith-walk.gif) · 1.4 s · loop |
|:---:|:---:|
| ![cinder_wraith idle](previews/cinder_wraith-idle.gif) | ![cinder_wraith walk](previews/cinder_wraith-walk.gif) |

| [Run](previews/cinder_wraith-run.gif) · 0.8 s · loop | [Attack](previews/cinder_wraith-attack.gif) · 1.4 s · hold |
|:---:|:---:|
| ![cinder_wraith run](previews/cinder_wraith-run.gif) | ![cinder_wraith attack](previews/cinder_wraith-attack.gif) |

| [Settle](previews/cinder_wraith-settle.gif) · 1.6 s · hold | [Sleep](previews/cinder_wraith-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![cinder_wraith settle](previews/cinder_wraith-settle.gif) | ![cinder_wraith sleep](previews/cinder_wraith-sleep.gif) |

| [Wake](previews/cinder_wraith-wake.gif) · 1.5 s · hold | [Hit](previews/cinder_wraith-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![cinder_wraith wake](previews/cinder_wraith-wake.gif) | ![cinder_wraith hit](previews/cinder_wraith-hit.gif) |

[Death](previews/cinder_wraith-death.gif) · 2.4 s · hold

![cinder_wraith death](previews/cinder_wraith-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Cinder Wraith front](previews/cinder_wraith-front.png) | ![Cinder Wraith back](previews/cinder_wraith-back.png) | ![Cinder Wraith left](previews/cinder_wraith-left.png) |
| Right | Top | Bottom |
| ![Cinder Wraith right](previews/cinder_wraith-right.png) | ![Cinder Wraith top](previews/cinder_wraith-top.png) | ![Cinder Wraith bottom](previews/cinder_wraith-bottom.png) |

## Surface and silhouette

| Box UV · 64 × 40 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Cinder Wraith texture](previews/cinder_wraith-texture.png) | ![Cinder Wraith icon](previews/cinder_wraith-icon.png) |

The editable project contains 15 cubes. Inspect the [geometry](RP/models/entity/cinder_wraith.geo.json), [burning texture](RP/textures/entity/cinder_wraith.png), [glowing texture](RP/textures/entity/cinder_wraith_dim1.png), [ash texture](RP/textures/entity/cinder_wraith_dim2.png), [clips](RP/animations/cinder_wraith.animation.json), [controller](RP/animation_controllers/cinder_wraith.json), [behavior](BP/entities/cinder_wraith.json) and [loot](BP/loot_tables/entities/cinder_wraith.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Glowstone, eyes, claws, embers and flames use emissive alpha. They do not illuminate nearby blocks. The small flames in the GIFs are drawn stand-ins for the vanilla particle. Minecraft import, targeting, the nap on magma, the burn and lava movement still need a live world test.
