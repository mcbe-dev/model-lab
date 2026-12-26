# Glowcore Golem

A heap of netherrack and blackstone that a lump of glowstone learned to carry around. Nothing holds the pieces together but the pull of the core below its chest. When it rests, the slabs lean in, the crest burns down and it passes for a pile of rubble.

![Glowcore Golem 3d](previews/glowcore_golem-3d.png)

[Netherglow Wilds](../README.md) · [Standalone add-on](glowcore_golem.mcaddon) · [Blockbench project](glowcore_golem.bbmodel) · [PNG icon](glowcore_golem.png)



## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:glowcore_golem ~ ~ ~
/event entity @e[type=modelling:glowcore_golem,c=1] modelling:rest
/event entity @e[type=modelling:glowcore_golem,c=1] modelling:wake
/event entity @e[type=modelling:glowcore_golem,c=1] modelling:death
```

It hunts players within 16 blocks and has 60 health. The collision box measures 1.6 blocks across and 2 blocks high. Fire and lava do not hurt it, and it may path through lava. It rears up on the hind slabs while the core winds up and drops both front slabs on the ground. The slam deals 9 damage 50 percent of the way through the clip, and 2 fire damage follow 0.6 seconds later.

When nothing is around it looks for `minecraft:magma` within 10 blocks and naps there for 24 seconds. The slabs shuffle inward, the head sinks and the core comes to rest on the ground. It stands like a pile of rubble with a dark crest. Only a slow breath moves the head. A player who comes too close ends the nap. The core lifts off and picks up its spin, the slabs step back out and the crest flares. The fire of the crest and the embers in its core fade through 3 textures over 1.2 seconds, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by hand.

The core drops dead and rolls away. The slabs topple outward and the head falls on its back between them. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 24 s

![glowcore_golem full animation reel](previews/glowcore_golem-all.gif)

idle → walk ×2 → run ×3 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/glowcore_golem-idle.gif) · 4 s · loop | [Walk](previews/glowcore_golem-walk.gif) · 1.6 s · loop |
|:---:|:---:|
| ![glowcore_golem idle](previews/glowcore_golem-idle.gif) | ![glowcore_golem walk](previews/glowcore_golem-walk.gif) |

| [Run](previews/glowcore_golem-run.gif) · 1 s · loop | [Attack](previews/glowcore_golem-attack.gif) · 1.6 s · hold |
|:---:|:---:|
| ![glowcore_golem run](previews/glowcore_golem-run.gif) | ![glowcore_golem attack](previews/glowcore_golem-attack.gif) |

| [Settle](previews/glowcore_golem-settle.gif) · 1.8 s · hold | [Sleep](previews/glowcore_golem-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![glowcore_golem settle](previews/glowcore_golem-settle.gif) | ![glowcore_golem sleep](previews/glowcore_golem-sleep.gif) |

| [Wake](previews/glowcore_golem-wake.gif) · 1.6 s · hold | [Hit](previews/glowcore_golem-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![glowcore_golem wake](previews/glowcore_golem-wake.gif) | ![glowcore_golem hit](previews/glowcore_golem-hit.gif) |

[Death](previews/glowcore_golem-death.gif) · 2.8 s · hold

![glowcore_golem death](previews/glowcore_golem-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Glowcore Golem front](previews/glowcore_golem-front.png) | ![Glowcore Golem back](previews/glowcore_golem-back.png) | ![Glowcore Golem left](previews/glowcore_golem-left.png) |
| Right | Top | Bottom |
| ![Glowcore Golem right](previews/glowcore_golem-right.png) | ![Glowcore Golem top](previews/glowcore_golem-top.png) | ![Glowcore Golem bottom](previews/glowcore_golem-bottom.png) |

## Surface and silhouette

| Box UV · 48 × 60 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Glowcore Golem texture](previews/glowcore_golem-texture.png) | ![Glowcore Golem icon](previews/glowcore_golem-icon.png) |

The editable project contains 17 cubes. Inspect the [geometry](RP/models/entity/glowcore_golem.geo.json), [burning texture](RP/textures/entity/glowcore_golem.png), [glowing texture](RP/textures/entity/glowcore_golem_dim1.png), [ash texture](RP/textures/entity/glowcore_golem_dim2.png), [clips](RP/animations/glowcore_golem.animation.json), [controller](RP/animation_controllers/glowcore_golem.json), [behavior](BP/entities/glowcore_golem.json) and [loot](BP/loot_tables/entities/glowcore_golem.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Glowstone, eyes, claws, embers and flames use emissive alpha. They do not illuminate nearby blocks. The small flames in the GIFs are drawn stand-ins for the vanilla particle. Minecraft import, targeting, the nap on magma, the burn and lava movement still need a live world test.
