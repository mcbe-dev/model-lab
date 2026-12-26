# Coil Hermit

It hollows out a block of chiseled blackstone, moves in and never leaves again. It creeps along like a snail, until something is worth hurrying for. Then it ducks inside and the whole block comes rolling. An ember coil in the walls keeps the shell warm. Poke it and all that remains is a dark hole in a stone.

![Coil Hermit 3d](previews/coil_hermit-3d.png)

[Netherglow Wilds](../README.md) · [Standalone add-on](coil_hermit.mcaddon) · [Blockbench project](coil_hermit.bbmodel) · [PNG icon](coil_hermit.png)



## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:coil_hermit ~ ~ ~
/event entity @e[type=modelling:coil_hermit,c=1] modelling:rest
/event entity @e[type=modelling:coil_hermit,c=1] modelling:wake
/event entity @e[type=modelling:coil_hermit,c=1] modelling:death
```

It hunts players within 16 blocks and has 20 health. The collision box measures 0.95 blocks across and 0.95 blocks high. Fire and lava do not hurt it, and it may path through lava. It ducks into the shell, tips the whole block back and slams the front edge down. The shell slam deals 5 damage 50 percent of the way through the clip, and 1 fire damage follow 0.6 seconds later.

When nothing is around it looks for `minecraft:magma` within 10 blocks and naps there for 24 seconds. The eyes duck and the soft body slides back into the shell while the coil burns down. Only the shell is left, with a dark opening. It rocks a little with each breath. A player who comes too close ends the nap. Two eyes come out first and look around. The rest follows and the coil lights up again. The coil fades through 3 textures over 1.2 seconds, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by hand.

The shell drops with a thud, the body slumps out across the ground and the eyes sink and close. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.65 s

![coil_hermit full animation reel](previews/coil_hermit-all.gif)

idle → walk → run ×2 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/coil_hermit-idle.gif) · 4.5 s · loop | [Walk](previews/coil_hermit-walk.gif) · 2 s · loop |
|:---:|:---:|
| ![coil_hermit idle](previews/coil_hermit-idle.gif) | ![coil_hermit walk](previews/coil_hermit-walk.gif) |

| [Run](previews/coil_hermit-run.gif) · 1.2 s · loop | [Attack](previews/coil_hermit-attack.gif) · 1.3 s · hold |
|:---:|:---:|
| ![coil_hermit run](previews/coil_hermit-run.gif) | ![coil_hermit attack](previews/coil_hermit-attack.gif) |

| [Settle](previews/coil_hermit-settle.gif) · 1.2 s · hold | [Sleep](previews/coil_hermit-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![coil_hermit settle](previews/coil_hermit-settle.gif) | ![coil_hermit sleep](previews/coil_hermit-sleep.gif) |

| [Wake](previews/coil_hermit-wake.gif) · 1.8 s · hold | [Hit](previews/coil_hermit-hit.gif) · 0.75 s · hold |
|:---:|:---:|
| ![coil_hermit wake](previews/coil_hermit-wake.gif) | ![coil_hermit hit](previews/coil_hermit-hit.gif) |

[Death](previews/coil_hermit-death.gif) · 2.2 s · hold

![coil_hermit death](previews/coil_hermit-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Coil Hermit front](previews/coil_hermit-front.png) | ![Coil Hermit back](previews/coil_hermit-back.png) | ![Coil Hermit left](previews/coil_hermit-left.png) |
| Right | Top | Bottom |
| ![Coil Hermit right](previews/coil_hermit-right.png) | ![Coil Hermit top](previews/coil_hermit-top.png) | ![Coil Hermit bottom](previews/coil_hermit-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 40 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Coil Hermit texture](previews/coil_hermit-texture.png) | ![Coil Hermit icon](previews/coil_hermit-icon.png) |

The editable project contains 18 cubes. Inspect the [geometry](RP/models/entity/coil_hermit.geo.json), [burning texture](RP/textures/entity/coil_hermit.png), [glowing texture](RP/textures/entity/coil_hermit_dim1.png), [ash texture](RP/textures/entity/coil_hermit_dim2.png), [clips](RP/animations/coil_hermit.animation.json), [controller](RP/animation_controllers/coil_hermit.json), [behavior](BP/entities/coil_hermit.json) and [loot](BP/loot_tables/entities/coil_hermit.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Glowstone, eyes, claws, embers and flames use emissive alpha. They do not illuminate nearby blocks. The small flames in the GIFs are drawn stand-ins for the vanilla particle. Minecraft import, targeting, the nap on magma, the burn and lava movement still need a live world test.
