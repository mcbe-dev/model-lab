# Steamer Golem

The oldest steamer of the mountain teahouse got up one morning and refused to be stacked again. It guards the last bun with its life.

![Steamer Golem 3d](previews/steamer_golem-3d.png)

[Golem Assembly](../README.md) · [Bamboo Teahouse](../../bamboo_teahouse/) · [Standalone add-on](steamer_golem.mcaddon) · [Blockbench project](steamer_golem.bbmodel) · [PNG icon](steamer_golem.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:steamer_golem ~ ~ ~
/event entity @e[type=modelling:steamer_golem,c=1] modelling:rest
/event entity @e[type=modelling:steamer_golem,c=1] modelling:wake
/event entity @e[type=modelling:steamer_golem,c=1] modelling:death
```

It stands on its base and walks like a person on crutches: the fists plant, the body swings through, lands, and the fists reach out again. The walk and the run play by the distance covered, so the fists hold the ground at any speed. The bun on its lid wobbles with every step and hops when the golem knocks on the ground.

It has 50 health and attacks monsters within 12 blocks. The collision box measures 1.1 blocks across and 1.3 blocks high. It raises both fists over its head and slams them down together. The delayed attack deals 8 damage 46 percent of the way through the clip.

Interact with it to power it down and again to wake it up. It draws the fists in, drops the shutters one after the other and goes dark. It shakes itself, opens the shutters and pushes up on both fists. The light fades through 3 textures in one second, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by command.

It shudders, the light goes out, both arms drop off and the topper rolls away in front of it. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.25 s

![steamer_golem full animation reel](previews/steamer_golem-all.gif)

idle → walk ×2 → run ×4 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/steamer_golem-idle.gif) · 4 s · loop | [Walk](previews/steamer_golem-walk.gif) · 1.1 s · loop |
|:---:|:---:|
| ![steamer_golem idle](previews/steamer_golem-idle.gif) | ![steamer_golem walk](previews/steamer_golem-walk.gif) |

| [Run](previews/steamer_golem-run.gif) · 0.7 s · loop | [Attack](previews/steamer_golem-attack.gif) · 1.3 s · hold |
|:---:|:---:|
| ![steamer_golem run](previews/steamer_golem-run.gif) | ![steamer_golem attack](previews/steamer_golem-attack.gif) |

| [Settle](previews/steamer_golem-settle.gif) · 1.3 s · hold | [Sleep](previews/steamer_golem-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![steamer_golem settle](previews/steamer_golem-settle.gif) | ![steamer_golem sleep](previews/steamer_golem-sleep.gif) |

| [Wake](previews/steamer_golem-wake.gif) · 1.3 s · hold | [Hit](previews/steamer_golem-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![steamer_golem wake](previews/steamer_golem-wake.gif) | ![steamer_golem hit](previews/steamer_golem-hit.gif) |

[Death](previews/steamer_golem-death.gif) · 2.4 s · hold

![steamer_golem death](previews/steamer_golem-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Steamer Golem front](previews/steamer_golem-front.png) | ![Steamer Golem back](previews/steamer_golem-back.png) | ![Steamer Golem left](previews/steamer_golem-left.png) |
| Right | Top | Bottom |
| ![Steamer Golem right](previews/steamer_golem-right.png) | ![Steamer Golem top](previews/steamer_golem-top.png) | ![Steamer Golem bottom](previews/steamer_golem-bottom.png) |

## Surface and silhouette

| Box UV · 96 × 56 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Steamer Golem texture](previews/steamer_golem-texture.png) | ![Steamer Golem icon](previews/steamer_golem-icon.png) |

The editable project contains 13 cubes. Inspect the [geometry](RP/models/entity/steamer_golem.geo.json), [lit texture](RP/textures/entity/steamer_golem.png), [fading texture](RP/textures/entity/steamer_golem_dim1.png), [dark texture](RP/textures/entity/steamer_golem_dim2.png), [clips](RP/animations/steamer_golem.animation.json), [controller](RP/animation_controllers/steamer_golem.json), [behavior](BP/entities/steamer_golem.json) and [loot](BP/loot_tables/entities/steamer_golem.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Eyes, lamps, crystals and fire use emissive alpha. They do not illuminate nearby blocks. Minecraft import, targeting, powering down by hand and movement still need a live world test.
