# Sandstone Golem

Four blocks were left over when the pyramid was finished. The priests stacked them, painted a face on top and told it to keep watch.

![Sandstone Golem 3d](previews/sandstone_golem-3d.png)

[Golem Assembly](../README.md) · [Gilded Pyramid](../../gilded_pyramid/) · [Standalone add-on](sandstone_golem.mcaddon) · [Blockbench project](sandstone_golem.bbmodel) · [PNG icon](sandstone_golem.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:sandstone_golem ~ ~ ~
/event entity @e[type=modelling:sandstone_golem,c=1] modelling:rest
/event entity @e[type=modelling:sandstone_golem,c=1] modelling:wake
/event entity @e[type=modelling:sandstone_golem,c=1] modelling:death
```

It stands on its base and walks like a person on crutches: the fists plant, the body swings through, lands, and the fists reach out again. The walk and the run play by the distance covered, so the fists hold the ground at any speed. The golden capstone lifts off, turns once and settles again while the golem listens.

It has 60 health and attacks monsters within 12 blocks. The collision box measures 1.1 blocks across and 1.3 blocks high. It raises both fists over its head and slams them down together. The delayed attack deals 9 damage 46 percent of the way through the clip.

Interact with it to power it down and again to wake it up. It draws the fists in, drops the shutters one after the other and goes dark. It shakes itself, opens the shutters and pushes up on both fists. The light fades through 3 textures in one second, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by command.

It shudders, the light goes out, both arms drop off and the topper rolls away in front of it. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.25 s

![sandstone_golem full animation reel](previews/sandstone_golem-all.gif)

idle → walk ×2 → run ×4 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/sandstone_golem-idle.gif) · 4 s · loop | [Walk](previews/sandstone_golem-walk.gif) · 1.1 s · loop |
|:---:|:---:|
| ![sandstone_golem idle](previews/sandstone_golem-idle.gif) | ![sandstone_golem walk](previews/sandstone_golem-walk.gif) |

| [Run](previews/sandstone_golem-run.gif) · 0.7 s · loop | [Attack](previews/sandstone_golem-attack.gif) · 1.3 s · hold |
|:---:|:---:|
| ![sandstone_golem run](previews/sandstone_golem-run.gif) | ![sandstone_golem attack](previews/sandstone_golem-attack.gif) |

| [Settle](previews/sandstone_golem-settle.gif) · 1.3 s · hold | [Sleep](previews/sandstone_golem-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![sandstone_golem settle](previews/sandstone_golem-settle.gif) | ![sandstone_golem sleep](previews/sandstone_golem-sleep.gif) |

| [Wake](previews/sandstone_golem-wake.gif) · 1.3 s · hold | [Hit](previews/sandstone_golem-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![sandstone_golem wake](previews/sandstone_golem-wake.gif) | ![sandstone_golem hit](previews/sandstone_golem-hit.gif) |

[Death](previews/sandstone_golem-death.gif) · 2.4 s · hold

![sandstone_golem death](previews/sandstone_golem-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Sandstone Golem front](previews/sandstone_golem-front.png) | ![Sandstone Golem back](previews/sandstone_golem-back.png) | ![Sandstone Golem left](previews/sandstone_golem-left.png) |
| Right | Top | Bottom |
| ![Sandstone Golem right](previews/sandstone_golem-right.png) | ![Sandstone Golem top](previews/sandstone_golem-top.png) | ![Sandstone Golem bottom](previews/sandstone_golem-bottom.png) |

## Surface and silhouette

| Box UV · 64 × 76 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Sandstone Golem texture](previews/sandstone_golem-texture.png) | ![Sandstone Golem icon](previews/sandstone_golem-icon.png) |

The editable project contains 12 cubes. Inspect the [geometry](RP/models/entity/sandstone_golem.geo.json), [lit texture](RP/textures/entity/sandstone_golem.png), [fading texture](RP/textures/entity/sandstone_golem_dim1.png), [dark texture](RP/textures/entity/sandstone_golem_dim2.png), [clips](RP/animations/sandstone_golem.animation.json), [controller](RP/animation_controllers/sandstone_golem.json), [behavior](BP/entities/sandstone_golem.json) and [loot](BP/loot_tables/entities/sandstone_golem.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Eyes, lamps, crystals and fire use emissive alpha. They do not illuminate nearby blocks. Minecraft import, targeting, powering down by hand and movement still need a live world test.
