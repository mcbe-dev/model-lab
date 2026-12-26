# Riftstone Golem

Rubble from the floating garden that a splinter of the fallen star pulled together. It has no idea that it was not always a golem.

![Riftstone Golem 3d](previews/riftstone_golem-3d.png)

[Golem Assembly](../README.md) · [Void Hollow](../../void_hollow/) · [Standalone add-on](riftstone_golem.mcaddon) · [Blockbench project](riftstone_golem.bbmodel) · [PNG icon](riftstone_golem.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:riftstone_golem ~ ~ ~
/event entity @e[type=modelling:riftstone_golem,c=1] modelling:rest
/event entity @e[type=modelling:riftstone_golem,c=1] modelling:wake
/event entity @e[type=modelling:riftstone_golem,c=1] modelling:death
```

It hovers five units over the ground. The arms swing against each other in the walk and stream behind it in the run. Two loose splinters circle over its head and drift apart when it looks around.

It has 40 health and attacks monsters within 12 blocks. The collision box measures 1.1 blocks across and 1.3 blocks high. It spreads its arms, winds up and spins once around with both fists out. The delayed attack deals 6 damage 46 percent of the way through the clip.

Interact with it to power it down and again to wake it up. It sinks to the ground, tucks in its arms and drops the shutters one after the other. It shakes itself, opens the shutters, lifts off and lets the arms swing out. The light fades through 3 textures in one second, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by command.

It shudders, the light goes out and it falls to the ground. Both arms drop off and the topper rolls away in front of it. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 22.45 s

![riftstone_golem full animation reel](previews/riftstone_golem-all.gif)

idle → walk ×2 → run ×3 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/riftstone_golem-idle.gif) · 4 s · loop | [Walk](previews/riftstone_golem-walk.gif) · 1.6 s · loop |
|:---:|:---:|
| ![riftstone_golem idle](previews/riftstone_golem-idle.gif) | ![riftstone_golem walk](previews/riftstone_golem-walk.gif) |

| [Run](previews/riftstone_golem-run.gif) · 0.9 s · loop | [Attack](previews/riftstone_golem-attack.gif) · 1.4 s · hold |
|:---:|:---:|
| ![riftstone_golem run](previews/riftstone_golem-run.gif) | ![riftstone_golem attack](previews/riftstone_golem-attack.gif) |

| [Settle](previews/riftstone_golem-settle.gif) · 1.4 s · hold | [Sleep](previews/riftstone_golem-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![riftstone_golem settle](previews/riftstone_golem-settle.gif) | ![riftstone_golem sleep](previews/riftstone_golem-sleep.gif) |

| [Wake](previews/riftstone_golem-wake.gif) · 1.4 s · hold | [Hit](previews/riftstone_golem-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![riftstone_golem wake](previews/riftstone_golem-wake.gif) | ![riftstone_golem hit](previews/riftstone_golem-hit.gif) |

[Death](previews/riftstone_golem-death.gif) · 2.4 s · hold

![riftstone_golem death](previews/riftstone_golem-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Riftstone Golem front](previews/riftstone_golem-front.png) | ![Riftstone Golem back](previews/riftstone_golem-back.png) | ![Riftstone Golem left](previews/riftstone_golem-left.png) |
| Right | Top | Bottom |
| ![Riftstone Golem right](previews/riftstone_golem-right.png) | ![Riftstone Golem top](previews/riftstone_golem-top.png) | ![Riftstone Golem bottom](previews/riftstone_golem-bottom.png) |

## Surface and silhouette

| Box UV · 80 × 52 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Riftstone Golem texture](previews/riftstone_golem-texture.png) | ![Riftstone Golem icon](previews/riftstone_golem-icon.png) |

The editable project contains 14 cubes. Inspect the [geometry](RP/models/entity/riftstone_golem.geo.json), [lit texture](RP/textures/entity/riftstone_golem.png), [fading texture](RP/textures/entity/riftstone_golem_dim1.png), [dark texture](RP/textures/entity/riftstone_golem_dim2.png), [clips](RP/animations/riftstone_golem.animation.json), [controller](RP/animation_controllers/riftstone_golem.json), [behavior](BP/entities/riftstone_golem.json) and [loot](BP/loot_tables/entities/riftstone_golem.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Eyes, lamps, crystals and fire use emissive alpha. They do not illuminate nearby blocks. Minecraft import, targeting, powering down by hand and movement still need a live world test.
