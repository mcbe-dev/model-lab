# Foxhound

A hound of the Nether with fireproof skin, flaming teeth and stones of glowstone grown into its back. Its mane flares to scare off careless adventurers and burns low when it naps on magma. The tail never goes out, not even in its sleep.

![Foxhound 3d](previews/foxhound-3d.png)

[Netherglow Wilds](../README.md) · [Standalone add-on](foxhound.mcaddon) · [Blockbench project](foxhound.bbmodel) · [PNG icon](foxhound.png)

The Foxhound follows a concept sheet by MCVinnyq. The geometry, texture and animation here are original work after that sheet. Ask the artist before publishing the pack outside this repository.

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:foxhound ~ ~ ~
/event entity @e[type=modelling:foxhound,c=1] modelling:rest
/event entity @e[type=modelling:foxhound,c=1] modelling:wake
/event entity @e[type=modelling:foxhound,c=1] modelling:death
```

It hunts players within 16 blocks and has 24 health. The collision box measures 0.9 blocks across and 1.2 blocks high. Fire and lava do not hurt it, and it may path through lava. It drops its chest, bares the flaming teeth and lunges with a snap and a shake of the head. The delayed attack deals 4 damage 42 percent of the way through the clip, and 2 fire damage follow 0.6 seconds later.

When nothing is around it looks for `minecraft:magma` within 10 blocks and naps there for 24 seconds. It looks for a comfortable spot, lowers itself onto the belly and curls the tail around while the mane burns down. It breathes slowly with closed eyes and a dark mane. The tail stays alight. A player who comes too close ends the nap. It opens its eyes, stretches its front legs, stands up and the mane flares again. The mane fades through 3 textures over 1.2 seconds, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by hand.

It staggers, falls onto its side and the mane goes out. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 20.3 s

![foxhound full animation reel](previews/foxhound-all.gif)

idle → walk ×3 → run ×5 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/foxhound-idle.gif) · 3.6 s · loop | [Walk](previews/foxhound-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![foxhound idle](previews/foxhound-idle.gif) | ![foxhound walk](previews/foxhound-walk.gif) |

| [Run](previews/foxhound-run.gif) · 0.5 s · loop | [Attack](previews/foxhound-attack.gif) · 1.1 s · hold |
|:---:|:---:|
| ![foxhound run](previews/foxhound-run.gif) | ![foxhound attack](previews/foxhound-attack.gif) |

| [Settle](previews/foxhound-settle.gif) · 1.4 s · hold | [Sleep](previews/foxhound-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![foxhound settle](previews/foxhound-settle.gif) | ![foxhound sleep](previews/foxhound-sleep.gif) |

| [Wake](previews/foxhound-wake.gif) · 1.2 s · hold | [Hit](previews/foxhound-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![foxhound wake](previews/foxhound-wake.gif) | ![foxhound hit](previews/foxhound-hit.gif) |

[Death](previews/foxhound-death.gif) · 2.2 s · hold

![foxhound death](previews/foxhound-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Foxhound front](previews/foxhound-front.png) | ![Foxhound back](previews/foxhound-back.png) | ![Foxhound left](previews/foxhound-left.png) |
| Right | Top | Bottom |
| ![Foxhound right](previews/foxhound-right.png) | ![Foxhound top](previews/foxhound-top.png) | ![Foxhound bottom](previews/foxhound-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 36 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Foxhound texture](previews/foxhound-texture.png) | ![Foxhound icon](previews/foxhound-icon.png) |

The editable project contains 31 cubes. Inspect the [geometry](RP/models/entity/foxhound.geo.json), [burning texture](RP/textures/entity/foxhound.png), [glowing texture](RP/textures/entity/foxhound_dim1.png), [ash texture](RP/textures/entity/foxhound_dim2.png), [clips](RP/animations/foxhound.animation.json), [controller](RP/animation_controllers/foxhound.json), [behavior](BP/entities/foxhound.json) and [loot](BP/loot_tables/entities/foxhound.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Glowstone, eyes, teeth, claws, tail and mane use emissive alpha. They do not illuminate nearby blocks. The tail flame in the GIFs is a drawn stand-in for the vanilla particle. Minecraft import, targeting, the nap on magma, the burn and lava movement still need a live world test.
