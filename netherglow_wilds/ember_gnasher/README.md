# Ember Gnasher

A block of netherrack that caught fire and never stopped being hungry. It has no eyes and no legs. It drifts after anything warm, teeth first, and leaves a trail of sparks.

![Ember Gnasher 3d](previews/ember_gnasher-3d.png)

[Netherglow Wilds](../README.md) · [Standalone add-on](ember_gnasher.mcaddon) · [Blockbench project](ember_gnasher.bbmodel) · [PNG icon](ember_gnasher.png)



## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:ember_gnasher ~ ~ ~
/event entity @e[type=modelling:ember_gnasher,c=1] modelling:rest
/event entity @e[type=modelling:ember_gnasher,c=1] modelling:wake
/event entity @e[type=modelling:ember_gnasher,c=1] modelling:death
```

It hunts players within 16 blocks and has 18 health. The collision box measures 0.9 blocks across and 0.95 blocks high. Fire and lava do not hurt it, and it may path through lava. It backs up with a widening grin, shoots forward and clamps the jaws shut with a shake. The bite deals 5 damage 46 percent of the way through the clip, and 3 fire damage follow 0.6 seconds later.

When nothing is around it looks for `minecraft:magma` within 10 blocks and naps there for 24 seconds. It sinks to the ground, lets the jaw rest and the fire burns down to embers. It lies flat like a scorched log. The jaw opens a crack with every breath. A player who comes too close ends the nap. The jaws yawn wide, the fire catches again and lifts it off the ground. The burning half fades through 3 textures over 1.2 seconds, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by hand.

It bucks, the fire goes out and the box drops, rolls onto a flank and lies with its mouth open. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 20.55 s

![ember_gnasher full animation reel](previews/ember_gnasher-all.gif)

idle → walk ×2 → run ×4 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/ember_gnasher-idle.gif) · 3.2 s · loop | [Walk](previews/ember_gnasher-walk.gif) · 1.2 s · loop |
|:---:|:---:|
| ![ember_gnasher idle](previews/ember_gnasher-idle.gif) | ![ember_gnasher walk](previews/ember_gnasher-walk.gif) |

| [Run](previews/ember_gnasher-run.gif) · 0.7 s · loop | [Attack](previews/ember_gnasher-attack.gif) · 1.2 s · hold |
|:---:|:---:|
| ![ember_gnasher run](previews/ember_gnasher-run.gif) | ![ember_gnasher attack](previews/ember_gnasher-attack.gif) |

| [Settle](previews/ember_gnasher-settle.gif) · 1.5 s · hold | [Sleep](previews/ember_gnasher-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![ember_gnasher settle](previews/ember_gnasher-settle.gif) | ![ember_gnasher sleep](previews/ember_gnasher-sleep.gif) |

| [Wake](previews/ember_gnasher-wake.gif) · 1.3 s · hold | [Hit](previews/ember_gnasher-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![ember_gnasher wake](previews/ember_gnasher-wake.gif) | ![ember_gnasher hit](previews/ember_gnasher-hit.gif) |

[Death](previews/ember_gnasher-death.gif) · 2.2 s · hold

![ember_gnasher death](previews/ember_gnasher-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Ember Gnasher front](previews/ember_gnasher-front.png) | ![Ember Gnasher back](previews/ember_gnasher-back.png) | ![Ember Gnasher left](previews/ember_gnasher-left.png) |
| Right | Top | Bottom |
| ![Ember Gnasher right](previews/ember_gnasher-right.png) | ![Ember Gnasher top](previews/ember_gnasher-top.png) | ![Ember Gnasher bottom](previews/ember_gnasher-bottom.png) |

## Surface and silhouette

| Box UV · 80 × 64 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Ember Gnasher texture](previews/ember_gnasher-texture.png) | ![Ember Gnasher icon](previews/ember_gnasher-icon.png) |

The editable project contains 14 cubes. Inspect the [geometry](RP/models/entity/ember_gnasher.geo.json), [burning texture](RP/textures/entity/ember_gnasher.png), [glowing texture](RP/textures/entity/ember_gnasher_dim1.png), [ash texture](RP/textures/entity/ember_gnasher_dim2.png), [clips](RP/animations/ember_gnasher.animation.json), [controller](RP/animation_controllers/ember_gnasher.json), [behavior](BP/entities/ember_gnasher.json) and [loot](BP/loot_tables/entities/ember_gnasher.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Glowstone, eyes, claws, embers and flames use emissive alpha. They do not illuminate nearby blocks. The small flames in the GIFs are drawn stand-ins for the vanilla particle. Minecraft import, targeting, the nap on magma, the burn and lava movement still need a live world test.
