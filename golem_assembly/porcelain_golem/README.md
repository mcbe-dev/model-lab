# Porcelain Golem

A ginger jar from the moonlit garden that decided to guard its own tea. It has been mended with gold and walks more carefully since.

![Porcelain Golem 3d](previews/porcelain_golem-3d.png)

[Golem Assembly](../README.md) · [Moonglaze Court](../../moonglaze_court/) · [Standalone add-on](porcelain_golem.mcaddon) · [Blockbench project](porcelain_golem.bbmodel) · [PNG icon](porcelain_golem.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:porcelain_golem ~ ~ ~
/event entity @e[type=modelling:porcelain_golem,c=1] modelling:rest
/event entity @e[type=modelling:porcelain_golem,c=1] modelling:wake
/event entity @e[type=modelling:porcelain_golem,c=1] modelling:death
```

It stands on its base and walks like a person on crutches: the fists plant, the body swings through, lands, and the fists reach out again. The walk and the run play by the distance covered, so the fists hold the ground at any speed. Its lid hops and clinks back into place whenever it knocks on the ground.

It has 45 health and attacks monsters within 12 blocks. The collision box measures 1.1 blocks across and 1.3 blocks high. It raises both fists over its head and slams them down together. The delayed attack deals 9 damage 46 percent of the way through the clip.

Interact with it to power it down and again to wake it up. It draws the fists in, drops the shutters one after the other and goes dark. It shakes itself, opens the shutters and pushes up on both fists. The light fades through 3 textures in one second, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by command.

It shudders, the light goes out, both arms drop off and the topper rolls away in front of it. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.25 s

![porcelain_golem full animation reel](previews/porcelain_golem-all.gif)

idle → walk ×2 → run ×4 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/porcelain_golem-idle.gif) · 4 s · loop | [Walk](previews/porcelain_golem-walk.gif) · 1.1 s · loop |
|:---:|:---:|
| ![porcelain_golem idle](previews/porcelain_golem-idle.gif) | ![porcelain_golem walk](previews/porcelain_golem-walk.gif) |

| [Run](previews/porcelain_golem-run.gif) · 0.7 s · loop | [Attack](previews/porcelain_golem-attack.gif) · 1.3 s · hold |
|:---:|:---:|
| ![porcelain_golem run](previews/porcelain_golem-run.gif) | ![porcelain_golem attack](previews/porcelain_golem-attack.gif) |

| [Settle](previews/porcelain_golem-settle.gif) · 1.3 s · hold | [Sleep](previews/porcelain_golem-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![porcelain_golem settle](previews/porcelain_golem-settle.gif) | ![porcelain_golem sleep](previews/porcelain_golem-sleep.gif) |

| [Wake](previews/porcelain_golem-wake.gif) · 1.3 s · hold | [Hit](previews/porcelain_golem-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![porcelain_golem wake](previews/porcelain_golem-wake.gif) | ![porcelain_golem hit](previews/porcelain_golem-hit.gif) |

[Death](previews/porcelain_golem-death.gif) · 2.4 s · hold

![porcelain_golem death](previews/porcelain_golem-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Porcelain Golem front](previews/porcelain_golem-front.png) | ![Porcelain Golem back](previews/porcelain_golem-back.png) | ![Porcelain Golem left](previews/porcelain_golem-left.png) |
| Right | Top | Bottom |
| ![Porcelain Golem right](previews/porcelain_golem-right.png) | ![Porcelain Golem top](previews/porcelain_golem-top.png) | ![Porcelain Golem bottom](previews/porcelain_golem-bottom.png) |

## Surface and silhouette

| Box UV · 64 × 76 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Porcelain Golem texture](previews/porcelain_golem-texture.png) | ![Porcelain Golem icon](previews/porcelain_golem-icon.png) |

The editable project contains 11 cubes. Inspect the [geometry](RP/models/entity/porcelain_golem.geo.json), [lit texture](RP/textures/entity/porcelain_golem.png), [fading texture](RP/textures/entity/porcelain_golem_dim1.png), [dark texture](RP/textures/entity/porcelain_golem_dim2.png), [clips](RP/animations/porcelain_golem.animation.json), [controller](RP/animation_controllers/porcelain_golem.json), [behavior](BP/entities/porcelain_golem.json) and [loot](BP/loot_tables/entities/porcelain_golem.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Eyes, lamps, crystals and fire use emissive alpha. They do not illuminate nearby blocks. Minecraft import, targeting, powering down by hand and movement still need a live world test.
