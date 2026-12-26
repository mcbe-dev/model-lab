# Blister Toad

It sits in lava up to the nostrils and soaks up the heat until its back blisters. The blisters keep it warm for days. They do not hurt it, and it is not interested in how much they hurt you.

![Blister Toad 3d](previews/blister_toad-3d.png)

[Netherglow Wilds](../README.md) · [Standalone add-on](blister_toad.mcaddon) · [Blockbench project](blister_toad.bbmodel) · [PNG icon](blister_toad.png)



## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:blister_toad ~ ~ ~
/event entity @e[type=modelling:blister_toad,c=1] modelling:rest
/event entity @e[type=modelling:blister_toad,c=1] modelling:wake
/event entity @e[type=modelling:blister_toad,c=1] modelling:death
```

It hunts players within 16 blocks and has 24 health. The collision box measures 1.1 blocks across and 0.85 blocks high. Fire and lava do not hurt it, and it may path through lava. It crouches, opens the wide mouth and a burning tongue shoots out and back. The tongue lash deals 5 damage 46 percent of the way through the clip, and 3 fire damage follow 0.6 seconds later.

When nothing is around it looks for `minecraft:magma` within 10 blocks and naps there for 24 seconds. It wriggles down until the belly lies flat and pulls the eyes in while the blisters cool. A flat stone with dark lumps. The throat goes in and out. A player who comes too close ends the nap. One eye opens, then the other. It pushes itself up and the blisters swell and glow. The blisters and the throat fade through 3 textures over 1.2 seconds, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by hand.

It jumps once, lands on its back with a slap and the legs fall open. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 20.7 s

![blister_toad full animation reel](previews/blister_toad-all.gif)

idle → walk ×2 → run ×3 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/blister_toad-idle.gif) · 4 s · loop | [Walk](previews/blister_toad-walk.gif) · 1.2 s · loop |
|:---:|:---:|
| ![blister_toad idle](previews/blister_toad-idle.gif) | ![blister_toad walk](previews/blister_toad-walk.gif) |

| [Run](previews/blister_toad-run.gif) · 0.75 s · loop | [Attack](previews/blister_toad-attack.gif) · 1.2 s · hold |
|:---:|:---:|
| ![blister_toad run](previews/blister_toad-run.gif) | ![blister_toad attack](previews/blister_toad-attack.gif) |

| [Settle](previews/blister_toad-settle.gif) · 1.3 s · hold | [Sleep](previews/blister_toad-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![blister_toad settle](previews/blister_toad-settle.gif) | ![blister_toad sleep](previews/blister_toad-sleep.gif) |

| [Wake](previews/blister_toad-wake.gif) · 1.4 s · hold | [Hit](previews/blister_toad-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![blister_toad wake](previews/blister_toad-wake.gif) | ![blister_toad hit](previews/blister_toad-hit.gif) |

[Death](previews/blister_toad-death.gif) · 2.2 s · hold

![blister_toad death](previews/blister_toad-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Blister Toad front](previews/blister_toad-front.png) | ![Blister Toad back](previews/blister_toad-back.png) | ![Blister Toad left](previews/blister_toad-left.png) |
| Right | Top | Bottom |
| ![Blister Toad right](previews/blister_toad-right.png) | ![Blister Toad top](previews/blister_toad-top.png) | ![Blister Toad bottom](previews/blister_toad-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 52 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Blister Toad texture](previews/blister_toad-texture.png) | ![Blister Toad icon](previews/blister_toad-icon.png) |

The editable project contains 23 cubes. Inspect the [geometry](RP/models/entity/blister_toad.geo.json), [burning texture](RP/textures/entity/blister_toad.png), [glowing texture](RP/textures/entity/blister_toad_dim1.png), [ash texture](RP/textures/entity/blister_toad_dim2.png), [clips](RP/animations/blister_toad.animation.json), [controller](RP/animation_controllers/blister_toad.json), [behavior](BP/entities/blister_toad.json) and [loot](BP/loot_tables/entities/blister_toad.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Glowstone, eyes, claws, embers and flames use emissive alpha. They do not illuminate nearby blocks. The small flames in the GIFs are drawn stand-ins for the vanilla particle. Minecraft import, targeting, the nap on magma, the burn and lava movement still need a live world test.
