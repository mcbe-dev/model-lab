# Orrery Golem

A clerk of the celestial archive in an ivory case. The ring over its head follows the only star it has ever been allowed to keep.

![Orrery Golem 3d](previews/orrery_golem-3d.png)

[Golem Assembly](../README.md) · [Meridian Vault](../../meridian_vault/) · [Standalone add-on](orrery_golem.mcaddon) · [Blockbench project](orrery_golem.bbmodel) · [PNG icon](orrery_golem.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:orrery_golem ~ ~ ~
/event entity @e[type=modelling:orrery_golem,c=1] modelling:rest
/event entity @e[type=modelling:orrery_golem,c=1] modelling:wake
/event entity @e[type=modelling:orrery_golem,c=1] modelling:death
```

It hovers five units over the ground. The arms swing against each other in the walk and stream behind it in the run. The gold ring turns around the star at all times and slows down only when the golem sleeps.

It has 40 health and attacks monsters within 12 blocks. The collision box measures 1.1 blocks across and 1.3 blocks high. It spreads its arms, winds up and spins once around with both fists out. The delayed attack deals 6 damage 46 percent of the way through the clip.

Interact with it to power it down and again to wake it up. It sinks to the ground, tucks in its arms and drops the shutters one after the other. It shakes itself, opens the shutters, lifts off and lets the arms swing out. The light fades through 3 textures in one second, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by command.

It shudders, the light goes out and it falls to the ground. Both arms drop off and the topper rolls away in front of it. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 22.45 s

![orrery_golem full animation reel](previews/orrery_golem-all.gif)

idle → walk ×2 → run ×3 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/orrery_golem-idle.gif) · 4 s · loop | [Walk](previews/orrery_golem-walk.gif) · 1.6 s · loop |
|:---:|:---:|
| ![orrery_golem idle](previews/orrery_golem-idle.gif) | ![orrery_golem walk](previews/orrery_golem-walk.gif) |

| [Run](previews/orrery_golem-run.gif) · 0.9 s · loop | [Attack](previews/orrery_golem-attack.gif) · 1.4 s · hold |
|:---:|:---:|
| ![orrery_golem run](previews/orrery_golem-run.gif) | ![orrery_golem attack](previews/orrery_golem-attack.gif) |

| [Settle](previews/orrery_golem-settle.gif) · 1.4 s · hold | [Sleep](previews/orrery_golem-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![orrery_golem settle](previews/orrery_golem-settle.gif) | ![orrery_golem sleep](previews/orrery_golem-sleep.gif) |

| [Wake](previews/orrery_golem-wake.gif) · 1.4 s · hold | [Hit](previews/orrery_golem-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![orrery_golem wake](previews/orrery_golem-wake.gif) | ![orrery_golem hit](previews/orrery_golem-hit.gif) |

[Death](previews/orrery_golem-death.gif) · 2.4 s · hold

![orrery_golem death](previews/orrery_golem-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Orrery Golem front](previews/orrery_golem-front.png) | ![Orrery Golem back](previews/orrery_golem-back.png) | ![Orrery Golem left](previews/orrery_golem-left.png) |
| Right | Top | Bottom |
| ![Orrery Golem right](previews/orrery_golem-right.png) | ![Orrery Golem top](previews/orrery_golem-top.png) | ![Orrery Golem bottom](previews/orrery_golem-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 32 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Orrery Golem texture](previews/orrery_golem-texture.png) | ![Orrery Golem icon](previews/orrery_golem-icon.png) |

The editable project contains 18 cubes. Inspect the [geometry](RP/models/entity/orrery_golem.geo.json), [lit texture](RP/textures/entity/orrery_golem.png), [fading texture](RP/textures/entity/orrery_golem_dim1.png), [dark texture](RP/textures/entity/orrery_golem_dim2.png), [clips](RP/animations/orrery_golem.animation.json), [controller](RP/animation_controllers/orrery_golem.json), [behavior](BP/entities/orrery_golem.json) and [loot](BP/loot_tables/entities/orrery_golem.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Eyes, lamps, crystals and fire use emissive alpha. They do not illuminate nearby blocks. Minecraft import, targeting, powering down by hand and movement still need a live world test.
