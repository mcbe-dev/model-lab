# Kiln Imp

It keeps the fires going in places nobody asked it to. If you feed the grate in its belly it follows you around for a while. If you do not, it feeds the grate itself.

![Kiln Imp 3d](previews/kiln_imp-3d.png)

[Netherglow Wilds](../README.md) · [Standalone add-on](kiln_imp.mcaddon) · [Blockbench project](kiln_imp.bbmodel) · [PNG icon](kiln_imp.png)



## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:kiln_imp ~ ~ ~
/event entity @e[type=modelling:kiln_imp,c=1] modelling:rest
/event entity @e[type=modelling:kiln_imp,c=1] modelling:wake
/event entity @e[type=modelling:kiln_imp,c=1] modelling:death
```

It hunts players within 16 blocks and has 26 health. The collision box measures 0.8 blocks across and 1.55 blocks high. Fire and lava do not hurt it, and it may path through lava. It jumps up with both fists over its head and brings them down together. The fist slam deals 6 damage 50 percent of the way through the clip, and 3 fire damage follow 0.6 seconds later.

When nothing is around it looks for `minecraft:magma` within 10 blocks and naps there for 24 seconds. It looks around, drops onto its bottom and lets the big head sink forward. It sits with its legs stretched out and nods. The furnace is down to embers. A player who comes too close ends the nap. The head jerks up, it pushes itself off the ground and stamps until the furnace catches. The furnace, the fists and the flame on its head fade through 3 textures over 1.2 seconds, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by hand.

It spins half around, falls flat on its back and the furnace goes out. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.8 s

![kiln_imp full animation reel](previews/kiln_imp-all.gif)

idle → walk ×3 → run ×4 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/kiln_imp-idle.gif) · 4 s · loop | [Walk](previews/kiln_imp-walk.gif) · 0.95 s · loop |
|:---:|:---:|
| ![kiln_imp idle](previews/kiln_imp-idle.gif) | ![kiln_imp walk](previews/kiln_imp-walk.gif) |

| [Run](previews/kiln_imp-run.gif) · 0.6 s · loop | [Attack](previews/kiln_imp-attack.gif) · 1.3 s · hold |
|:---:|:---:|
| ![kiln_imp run](previews/kiln_imp-run.gif) | ![kiln_imp attack](previews/kiln_imp-attack.gif) |

| [Settle](previews/kiln_imp-settle.gif) · 1.5 s · hold | [Sleep](previews/kiln_imp-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![kiln_imp settle](previews/kiln_imp-settle.gif) | ![kiln_imp sleep](previews/kiln_imp-sleep.gif) |

| [Wake](previews/kiln_imp-wake.gif) · 1.5 s · hold | [Hit](previews/kiln_imp-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![kiln_imp wake](previews/kiln_imp-wake.gif) | ![kiln_imp hit](previews/kiln_imp-hit.gif) |

[Death](previews/kiln_imp-death.gif) · 2.3 s · hold

![kiln_imp death](previews/kiln_imp-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Kiln Imp front](previews/kiln_imp-front.png) | ![Kiln Imp back](previews/kiln_imp-back.png) | ![Kiln Imp left](previews/kiln_imp-left.png) |
| Right | Top | Bottom |
| ![Kiln Imp right](previews/kiln_imp-right.png) | ![Kiln Imp top](previews/kiln_imp-top.png) | ![Kiln Imp bottom](previews/kiln_imp-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 28 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Kiln Imp texture](previews/kiln_imp-texture.png) | ![Kiln Imp icon](previews/kiln_imp-icon.png) |

The editable project contains 28 cubes. Inspect the [geometry](RP/models/entity/kiln_imp.geo.json), [burning texture](RP/textures/entity/kiln_imp.png), [glowing texture](RP/textures/entity/kiln_imp_dim1.png), [ash texture](RP/textures/entity/kiln_imp_dim2.png), [clips](RP/animations/kiln_imp.animation.json), [controller](RP/animation_controllers/kiln_imp.json), [behavior](BP/entities/kiln_imp.json) and [loot](BP/loot_tables/entities/kiln_imp.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Glowstone, eyes, claws, embers and flames use emissive alpha. They do not illuminate nearby blocks. The small flames in the GIFs are drawn stand-ins for the vanilla particle. Minecraft import, targeting, the nap on magma, the burn and lava movement still need a live world test.
