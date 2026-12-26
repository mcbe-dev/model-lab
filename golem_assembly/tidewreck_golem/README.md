# Tidewreck Golem

A gatekeeper cast from the bronze of a drowned lock. Coral has grown over both arms, and the valve on its head still tries to hold back the tide.

![Tidewreck Golem 3d](previews/tidewreck_golem-3d.png)

[Golem Assembly](../README.md) · [Brinebound](../../brinebound/) · [Standalone add-on](tidewreck_golem.mcaddon) · [Blockbench project](tidewreck_golem.bbmodel) · [PNG icon](tidewreck_golem.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:tidewreck_golem ~ ~ ~
/event entity @e[type=modelling:tidewreck_golem,c=1] modelling:rest
/event entity @e[type=modelling:tidewreck_golem,c=1] modelling:wake
/event entity @e[type=modelling:tidewreck_golem,c=1] modelling:death
```

It stands on its base and walks like a person on crutches: the fists plant, the body swings through, lands, and the fists reach out again. The walk and the run play by the distance covered, so the fists hold the ground at any speed. Now and then it gives its valve a full turn, just to be sure.

It has 60 health and attacks monsters within 12 blocks. The collision box measures 1.1 blocks across and 1.3 blocks high. It raises both fists over its head and slams them down together. The delayed attack deals 9 damage 46 percent of the way through the clip.

Interact with it to power it down and again to wake it up. It draws the fists in, drops the shutters one after the other and goes dark. It shakes itself, opens the shutters and pushes up on both fists. The light fades through 3 textures in one second, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by command.

It shudders, the light goes out, both arms drop off and the topper rolls away in front of it. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.25 s

![tidewreck_golem full animation reel](previews/tidewreck_golem-all.gif)

idle → walk ×2 → run ×4 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/tidewreck_golem-idle.gif) · 4 s · loop | [Walk](previews/tidewreck_golem-walk.gif) · 1.1 s · loop |
|:---:|:---:|
| ![tidewreck_golem idle](previews/tidewreck_golem-idle.gif) | ![tidewreck_golem walk](previews/tidewreck_golem-walk.gif) |

| [Run](previews/tidewreck_golem-run.gif) · 0.7 s · loop | [Attack](previews/tidewreck_golem-attack.gif) · 1.3 s · hold |
|:---:|:---:|
| ![tidewreck_golem run](previews/tidewreck_golem-run.gif) | ![tidewreck_golem attack](previews/tidewreck_golem-attack.gif) |

| [Settle](previews/tidewreck_golem-settle.gif) · 1.3 s · hold | [Sleep](previews/tidewreck_golem-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![tidewreck_golem settle](previews/tidewreck_golem-settle.gif) | ![tidewreck_golem sleep](previews/tidewreck_golem-sleep.gif) |

| [Wake](previews/tidewreck_golem-wake.gif) · 1.3 s · hold | [Hit](previews/tidewreck_golem-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![tidewreck_golem wake](previews/tidewreck_golem-wake.gif) | ![tidewreck_golem hit](previews/tidewreck_golem-hit.gif) |

[Death](previews/tidewreck_golem-death.gif) · 2.4 s · hold

![tidewreck_golem death](previews/tidewreck_golem-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Tidewreck Golem front](previews/tidewreck_golem-front.png) | ![Tidewreck Golem back](previews/tidewreck_golem-back.png) | ![Tidewreck Golem left](previews/tidewreck_golem-left.png) |
| Right | Top | Bottom |
| ![Tidewreck Golem right](previews/tidewreck_golem-right.png) | ![Tidewreck Golem top](previews/tidewreck_golem-top.png) | ![Tidewreck Golem bottom](previews/tidewreck_golem-bottom.png) |

## Surface and silhouette

| Box UV · 64 × 76 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Tidewreck Golem texture](previews/tidewreck_golem-texture.png) | ![Tidewreck Golem icon](previews/tidewreck_golem-icon.png) |

The editable project contains 15 cubes. Inspect the [geometry](RP/models/entity/tidewreck_golem.geo.json), [lit texture](RP/textures/entity/tidewreck_golem.png), [fading texture](RP/textures/entity/tidewreck_golem_dim1.png), [dark texture](RP/textures/entity/tidewreck_golem_dim2.png), [clips](RP/animations/tidewreck_golem.animation.json), [controller](RP/animation_controllers/tidewreck_golem.json), [behavior](BP/entities/tidewreck_golem.json) and [loot](BP/loot_tables/entities/tidewreck_golem.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Eyes, lamps, crystals and fire use emissive alpha. They do not illuminate nearby blocks. Minecraft import, targeting, powering down by hand and movement still need a live world test.
