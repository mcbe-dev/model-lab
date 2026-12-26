# Kiln Beetle

It eats charcoal and never quite finishes digesting it. When it gets too hot inside, it opens the wing cases and lets the heat out. Piglins roast mushrooms over it and leave before it closes them again.

![Kiln Beetle 3d](previews/kiln_beetle-3d.png)

[Netherglow Wilds](../README.md) · [Standalone add-on](kiln_beetle.mcaddon) · [Blockbench project](kiln_beetle.bbmodel) · [PNG icon](kiln_beetle.png)



## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:kiln_beetle ~ ~ ~
/event entity @e[type=modelling:kiln_beetle,c=1] modelling:rest
/event entity @e[type=modelling:kiln_beetle,c=1] modelling:wake
/event entity @e[type=modelling:kiln_beetle,c=1] modelling:death
```

It hunts players within 16 blocks and has 28 health. The collision box measures 1.2 blocks across and 1 blocks high. Fire and lava do not hurt it, and it may path through lava. It ducks, runs the horn under its target and throws it up while the wing cases spring open. The horn toss deals 6 damage 46 percent of the way through the clip, and 2 fire damage follow 0.6 seconds later.

When nothing is around it looks for `minecraft:magma` within 10 blocks and naps there for 24 seconds. It draws in the legs, lowers the horn and shuts the wing cases tight. A smooth black stone. The wing cases part a little with every breath. A player who comes too close ends the nap. The cases open wide and let a wave of heat out. Then the legs lift it off the ground. The embers under the wing cases fade through 3 textures over 1.2 seconds, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by hand.

It flips onto its back, the legs paddle, slow down and fold. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 22.4 s

![kiln_beetle full animation reel](previews/kiln_beetle-all.gif)

idle → walk ×3 → run ×5 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/kiln_beetle-idle.gif) · 4.4 s · loop | [Walk](previews/kiln_beetle-walk.gif) · 0.9 s · loop |
|:---:|:---:|
| ![kiln_beetle idle](previews/kiln_beetle-idle.gif) | ![kiln_beetle walk](previews/kiln_beetle-walk.gif) |

| [Run](previews/kiln_beetle-run.gif) · 0.55 s · loop | [Attack](previews/kiln_beetle-attack.gif) · 1.2 s · hold |
|:---:|:---:|
| ![kiln_beetle run](previews/kiln_beetle-run.gif) | ![kiln_beetle attack](previews/kiln_beetle-attack.gif) |

| [Settle](previews/kiln_beetle-settle.gif) · 1.4 s · hold | [Sleep](previews/kiln_beetle-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![kiln_beetle settle](previews/kiln_beetle-settle.gif) | ![kiln_beetle sleep](previews/kiln_beetle-sleep.gif) |

| [Wake](previews/kiln_beetle-wake.gif) · 1.6 s · hold | [Hit](previews/kiln_beetle-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![kiln_beetle wake](previews/kiln_beetle-wake.gif) | ![kiln_beetle hit](previews/kiln_beetle-hit.gif) |

[Death](previews/kiln_beetle-death.gif) · 2.4 s · hold

![kiln_beetle death](previews/kiln_beetle-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Kiln Beetle front](previews/kiln_beetle-front.png) | ![Kiln Beetle back](previews/kiln_beetle-back.png) | ![Kiln Beetle left](previews/kiln_beetle-left.png) |
| Right | Top | Bottom |
| ![Kiln Beetle right](previews/kiln_beetle-right.png) | ![Kiln Beetle top](previews/kiln_beetle-top.png) | ![Kiln Beetle bottom](previews/kiln_beetle-bottom.png) |

## Surface and silhouette

| Box UV · 96 × 72 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Kiln Beetle texture](previews/kiln_beetle-texture.png) | ![Kiln Beetle icon](previews/kiln_beetle-icon.png) |

The editable project contains 28 cubes. Inspect the [geometry](RP/models/entity/kiln_beetle.geo.json), [burning texture](RP/textures/entity/kiln_beetle.png), [glowing texture](RP/textures/entity/kiln_beetle_dim1.png), [ash texture](RP/textures/entity/kiln_beetle_dim2.png), [clips](RP/animations/kiln_beetle.animation.json), [controller](RP/animation_controllers/kiln_beetle.json), [behavior](BP/entities/kiln_beetle.json) and [loot](BP/loot_tables/entities/kiln_beetle.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Glowstone, eyes, claws, embers and flames use emissive alpha. They do not illuminate nearby blocks. The small flames in the GIFs are drawn stand-ins for the vanilla particle. Minecraft import, targeting, the nap on magma, the burn and lava movement still need a live world test.
