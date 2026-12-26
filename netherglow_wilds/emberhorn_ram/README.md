# Emberhorn Ram

The horns grow around a vein of lava and get heavier every year. Two rams that meet on a ledge knock heads until one of them glows brighter. Travelers make a good substitute.

![Emberhorn Ram 3d](previews/emberhorn_ram-3d.png)

[Netherglow Wilds](../README.md) · [Standalone add-on](emberhorn_ram.mcaddon) · [Blockbench project](emberhorn_ram.bbmodel) · [PNG icon](emberhorn_ram.png)



## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:emberhorn_ram ~ ~ ~
/event entity @e[type=modelling:emberhorn_ram,c=1] modelling:rest
/event entity @e[type=modelling:emberhorn_ram,c=1] modelling:wake
/event entity @e[type=modelling:emberhorn_ram,c=1] modelling:death
```

It hunts players within 16 blocks and has 30 health. The collision box measures 1 blocks across and 1.35 blocks high. Fire and lava do not hurt it, and it may path through lava. It scrapes the ground with a hoof, tucks the chin in and rams forward with both horns. The headbutt deals 7 damage 52 percent of the way through the clip, and 1 fire damage follow 0.6 seconds later.

When nothing is around it looks for `minecraft:magma` within 10 blocks and naps there for 24 seconds. It kneels in front, drops the rump and rests its heavy head on the ground while the horns cool. It lies like a clump of netherrack between two dark coils. A player who comes too close ends the nap. It lifts the head first, pushes up the rump and shakes the horns until they glow. The grooves of the horns fade through 3 textures over 1.2 seconds, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by hand.

The front legs buckle, it rolls onto its side and the horns go dark. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.9 s

![emberhorn_ram full animation reel](previews/emberhorn_ram-all.gif)

idle → walk ×3 → run ×5 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/emberhorn_ram-idle.gif) · 4 s · loop | [Walk](previews/emberhorn_ram-walk.gif) · 0.95 s · loop |
|:---:|:---:|
| ![emberhorn_ram idle](previews/emberhorn_ram-idle.gif) | ![emberhorn_ram walk](previews/emberhorn_ram-walk.gif) |

| [Run](previews/emberhorn_ram-run.gif) · 0.55 s · loop | [Attack](previews/emberhorn_ram-attack.gif) · 1.25 s · hold |
|:---:|:---:|
| ![emberhorn_ram run](previews/emberhorn_ram-run.gif) | ![emberhorn_ram attack](previews/emberhorn_ram-attack.gif) |

| [Settle](previews/emberhorn_ram-settle.gif) · 1.5 s · hold | [Sleep](previews/emberhorn_ram-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![emberhorn_ram settle](previews/emberhorn_ram-settle.gif) | ![emberhorn_ram sleep](previews/emberhorn_ram-sleep.gif) |

| [Wake](previews/emberhorn_ram-wake.gif) · 1.4 s · hold | [Hit](previews/emberhorn_ram-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![emberhorn_ram wake](previews/emberhorn_ram-wake.gif) | ![emberhorn_ram hit](previews/emberhorn_ram-hit.gif) |

[Death](previews/emberhorn_ram-death.gif) · 2.2 s · hold

![emberhorn_ram death](previews/emberhorn_ram-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Emberhorn Ram front](previews/emberhorn_ram-front.png) | ![Emberhorn Ram back](previews/emberhorn_ram-back.png) | ![Emberhorn Ram left](previews/emberhorn_ram-left.png) |
| Right | Top | Bottom |
| ![Emberhorn Ram right](previews/emberhorn_ram-right.png) | ![Emberhorn Ram top](previews/emberhorn_ram-top.png) | ![Emberhorn Ram bottom](previews/emberhorn_ram-bottom.png) |

## Surface and silhouette

| Box UV · 80 × 64 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Emberhorn Ram texture](previews/emberhorn_ram-texture.png) | ![Emberhorn Ram icon](previews/emberhorn_ram-icon.png) |

The editable project contains 29 cubes. Inspect the [geometry](RP/models/entity/emberhorn_ram.geo.json), [burning texture](RP/textures/entity/emberhorn_ram.png), [glowing texture](RP/textures/entity/emberhorn_ram_dim1.png), [ash texture](RP/textures/entity/emberhorn_ram_dim2.png), [clips](RP/animations/emberhorn_ram.animation.json), [controller](RP/animation_controllers/emberhorn_ram.json), [behavior](BP/entities/emberhorn_ram.json) and [loot](BP/loot_tables/entities/emberhorn_ram.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Glowstone, eyes, claws, embers and flames use emissive alpha. They do not illuminate nearby blocks. The small flames in the GIFs are drawn stand-ins for the vanilla particle. Minecraft import, targeting, the nap on magma, the burn and lava movement still need a live world test.
