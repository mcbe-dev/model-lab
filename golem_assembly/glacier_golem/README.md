# Glacier Golem

The expedition carved it out of the glacier to carry the lantern ahead. The ice still remembers the northern lights and glows with them.

![Glacier Golem 3d](previews/glacier_golem-3d.png)

[Golem Assembly](../README.md) · [Aurora Caravan](../../aurora_caravan/) · [Standalone add-on](glacier_golem.mcaddon) · [Blockbench project](glacier_golem.bbmodel) · [PNG icon](glacier_golem.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:glacier_golem ~ ~ ~
/event entity @e[type=modelling:glacier_golem,c=1] modelling:rest
/event entity @e[type=modelling:glacier_golem,c=1] modelling:wake
/event entity @e[type=modelling:glacier_golem,c=1] modelling:death
```

It hovers five units over the ground. The arms swing against each other in the walk and stream behind it in the run. The lantern on its head sways with every turn, a beat behind the body.

It has 40 health and attacks monsters within 12 blocks. The collision box measures 1.1 blocks across and 1.3 blocks high. It spreads its arms, winds up and spins once around with both fists out. The delayed attack deals 6 damage 46 percent of the way through the clip.

Interact with it to power it down and again to wake it up. It sinks to the ground, tucks in its arms and drops the shutters one after the other. It shakes itself, opens the shutters, lifts off and lets the arms swing out. The light fades through 3 textures in one second, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by command.

It shudders, the light goes out and it falls to the ground. Both arms drop off and the topper rolls away in front of it. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 22.45 s

![glacier_golem full animation reel](previews/glacier_golem-all.gif)

idle → walk ×2 → run ×3 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/glacier_golem-idle.gif) · 4 s · loop | [Walk](previews/glacier_golem-walk.gif) · 1.6 s · loop |
|:---:|:---:|
| ![glacier_golem idle](previews/glacier_golem-idle.gif) | ![glacier_golem walk](previews/glacier_golem-walk.gif) |

| [Run](previews/glacier_golem-run.gif) · 0.9 s · loop | [Attack](previews/glacier_golem-attack.gif) · 1.4 s · hold |
|:---:|:---:|
| ![glacier_golem run](previews/glacier_golem-run.gif) | ![glacier_golem attack](previews/glacier_golem-attack.gif) |

| [Settle](previews/glacier_golem-settle.gif) · 1.4 s · hold | [Sleep](previews/glacier_golem-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![glacier_golem settle](previews/glacier_golem-settle.gif) | ![glacier_golem sleep](previews/glacier_golem-sleep.gif) |

| [Wake](previews/glacier_golem-wake.gif) · 1.4 s · hold | [Hit](previews/glacier_golem-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![glacier_golem wake](previews/glacier_golem-wake.gif) | ![glacier_golem hit](previews/glacier_golem-hit.gif) |

[Death](previews/glacier_golem-death.gif) · 2.4 s · hold

![glacier_golem death](previews/glacier_golem-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Glacier Golem front](previews/glacier_golem-front.png) | ![Glacier Golem back](previews/glacier_golem-back.png) | ![Glacier Golem left](previews/glacier_golem-left.png) |
| Right | Top | Bottom |
| ![Glacier Golem right](previews/glacier_golem-right.png) | ![Glacier Golem top](previews/glacier_golem-top.png) | ![Glacier Golem bottom](previews/glacier_golem-bottom.png) |

## Surface and silhouette

| Box UV · 64 × 88 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Glacier Golem texture](previews/glacier_golem-texture.png) | ![Glacier Golem icon](previews/glacier_golem-icon.png) |

The editable project contains 17 cubes. Inspect the [geometry](RP/models/entity/glacier_golem.geo.json), [lit texture](RP/textures/entity/glacier_golem.png), [fading texture](RP/textures/entity/glacier_golem_dim1.png), [dark texture](RP/textures/entity/glacier_golem_dim2.png), [clips](RP/animations/glacier_golem.animation.json), [controller](RP/animation_controllers/glacier_golem.json), [behavior](BP/entities/glacier_golem.json) and [loot](BP/loot_tables/entities/glacier_golem.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Eyes, lamps, crystals and fire use emissive alpha. They do not illuminate nearby blocks. Minecraft import, targeting, powering down by hand and movement still need a live world test.
