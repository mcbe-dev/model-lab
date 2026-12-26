# Furnace Golem

A stove from the foundry that never closed. When the last shift went home it stayed on duty and kept its own fire going.

![Furnace Golem 3d](previews/furnace_golem-3d.png)

[Golem Assembly](../README.md) · [Cinder Foundry](../../cinder_foundry/) · [Standalone add-on](furnace_golem.mcaddon) · [Blockbench project](furnace_golem.bbmodel) · [PNG icon](furnace_golem.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:furnace_golem ~ ~ ~
/event entity @e[type=modelling:furnace_golem,c=1] modelling:rest
/event entity @e[type=modelling:furnace_golem,c=1] modelling:wake
/event entity @e[type=modelling:furnace_golem,c=1] modelling:death
```

It stands on its base and walks like a person on crutches: the fists plant, the body swings through, lands, and the fists reach out again. The walk and the run play by the distance covered, so the fists hold the ground at any speed. Its chimney pumps twice when it knocks on the ground, and the fire behind the grates never rests.

It has 60 health, does not burn and attacks monsters within 12 blocks. The collision box measures 1.1 blocks across and 1.3 blocks high. It raises both fists over its head and slams them down together. The delayed attack deals 9 damage 46 percent of the way through the clip.

Interact with it to power it down and again to wake it up. It draws the fists in, drops the shutters one after the other and goes dark. It shakes itself, opens the shutters and pushes up on both fists. The light fades through 3 textures in one second, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by command.

It shudders, the light goes out, both arms drop off and the topper rolls away in front of it. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.25 s

![furnace_golem full animation reel](previews/furnace_golem-all.gif)

idle → walk ×2 → run ×4 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/furnace_golem-idle.gif) · 4 s · loop | [Walk](previews/furnace_golem-walk.gif) · 1.1 s · loop |
|:---:|:---:|
| ![furnace_golem idle](previews/furnace_golem-idle.gif) | ![furnace_golem walk](previews/furnace_golem-walk.gif) |

| [Run](previews/furnace_golem-run.gif) · 0.7 s · loop | [Attack](previews/furnace_golem-attack.gif) · 1.3 s · hold |
|:---:|:---:|
| ![furnace_golem run](previews/furnace_golem-run.gif) | ![furnace_golem attack](previews/furnace_golem-attack.gif) |

| [Settle](previews/furnace_golem-settle.gif) · 1.3 s · hold | [Sleep](previews/furnace_golem-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![furnace_golem settle](previews/furnace_golem-settle.gif) | ![furnace_golem sleep](previews/furnace_golem-sleep.gif) |

| [Wake](previews/furnace_golem-wake.gif) · 1.3 s · hold | [Hit](previews/furnace_golem-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![furnace_golem wake](previews/furnace_golem-wake.gif) | ![furnace_golem hit](previews/furnace_golem-hit.gif) |

[Death](previews/furnace_golem-death.gif) · 2.4 s · hold

![furnace_golem death](previews/furnace_golem-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Furnace Golem front](previews/furnace_golem-front.png) | ![Furnace Golem back](previews/furnace_golem-back.png) | ![Furnace Golem left](previews/furnace_golem-left.png) |
| Right | Top | Bottom |
| ![Furnace Golem right](previews/furnace_golem-right.png) | ![Furnace Golem top](previews/furnace_golem-top.png) | ![Furnace Golem bottom](previews/furnace_golem-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 32 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Furnace Golem texture](previews/furnace_golem-texture.png) | ![Furnace Golem icon](previews/furnace_golem-icon.png) |

The editable project contains 11 cubes. Inspect the [geometry](RP/models/entity/furnace_golem.geo.json), [lit texture](RP/textures/entity/furnace_golem.png), [fading texture](RP/textures/entity/furnace_golem_dim1.png), [dark texture](RP/textures/entity/furnace_golem_dim2.png), [clips](RP/animations/furnace_golem.animation.json), [controller](RP/animation_controllers/furnace_golem.json), [behavior](BP/entities/furnace_golem.json) and [loot](BP/loot_tables/entities/furnace_golem.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Eyes, lamps, crystals and fire use emissive alpha. They do not illuminate nearby blocks. Minecraft import, targeting, powering down by hand and movement still need a live world test.
