# Glowstone Golem

A lump of netherrack that caught fire and enjoyed it. Glowstone settles wherever it naps, so it gets a little brighter every year.

![Glowstone Golem 3d](previews/glowstone_golem-3d.png)

[Golem Assembly](../README.md) · [Netherglow Wilds](../../netherglow_wilds/) · [Standalone add-on](glowstone_golem.mcaddon) · [Blockbench project](glowstone_golem.bbmodel) · [PNG icon](glowstone_golem.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:glowstone_golem ~ ~ ~
/event entity @e[type=modelling:glowstone_golem,c=1] modelling:rest
/event entity @e[type=modelling:glowstone_golem,c=1] modelling:wake
/event entity @e[type=modelling:glowstone_golem,c=1] modelling:death
```

It hovers five units over the ground. The arms swing against each other in the walk and stream behind it in the run. The flame on its crown leans against every movement and burns down to ash in its sleep.

It has 40 health, does not burn and attacks monsters within 12 blocks. The collision box measures 1.1 blocks across and 1.3 blocks high. It spreads its arms, winds up and spins once around with both fists out. The delayed attack deals 6 damage 46 percent of the way through the clip.

Interact with it to power it down and again to wake it up. It sinks to the ground, tucks in its arms and drops the shutters one after the other. It shakes itself, opens the shutters, lifts off and lets the arms swing out. The light fades through 3 textures in one second, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by command.

It shudders, the light goes out and it falls to the ground. Both arms drop off and the topper rolls away in front of it. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 22.45 s

![glowstone_golem full animation reel](previews/glowstone_golem-all.gif)

idle → walk ×2 → run ×3 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/glowstone_golem-idle.gif) · 4 s · loop | [Walk](previews/glowstone_golem-walk.gif) · 1.6 s · loop |
|:---:|:---:|
| ![glowstone_golem idle](previews/glowstone_golem-idle.gif) | ![glowstone_golem walk](previews/glowstone_golem-walk.gif) |

| [Run](previews/glowstone_golem-run.gif) · 0.9 s · loop | [Attack](previews/glowstone_golem-attack.gif) · 1.4 s · hold |
|:---:|:---:|
| ![glowstone_golem run](previews/glowstone_golem-run.gif) | ![glowstone_golem attack](previews/glowstone_golem-attack.gif) |

| [Settle](previews/glowstone_golem-settle.gif) · 1.4 s · hold | [Sleep](previews/glowstone_golem-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![glowstone_golem settle](previews/glowstone_golem-settle.gif) | ![glowstone_golem sleep](previews/glowstone_golem-sleep.gif) |

| [Wake](previews/glowstone_golem-wake.gif) · 1.4 s · hold | [Hit](previews/glowstone_golem-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![glowstone_golem wake](previews/glowstone_golem-wake.gif) | ![glowstone_golem hit](previews/glowstone_golem-hit.gif) |

[Death](previews/glowstone_golem-death.gif) · 2.4 s · hold

![glowstone_golem death](previews/glowstone_golem-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Glowstone Golem front](previews/glowstone_golem-front.png) | ![Glowstone Golem back](previews/glowstone_golem-back.png) | ![Glowstone Golem left](previews/glowstone_golem-left.png) |
| Right | Top | Bottom |
| ![Glowstone Golem right](previews/glowstone_golem-right.png) | ![Glowstone Golem top](previews/glowstone_golem-top.png) | ![Glowstone Golem bottom](previews/glowstone_golem-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 32 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Glowstone Golem texture](previews/glowstone_golem-texture.png) | ![Glowstone Golem icon](previews/glowstone_golem-icon.png) |

The editable project contains 13 cubes. Inspect the [geometry](RP/models/entity/glowstone_golem.geo.json), [lit texture](RP/textures/entity/glowstone_golem.png), [fading texture](RP/textures/entity/glowstone_golem_dim1.png), [dark texture](RP/textures/entity/glowstone_golem_dim2.png), [clips](RP/animations/glowstone_golem.animation.json), [controller](RP/animation_controllers/glowstone_golem.json), [behavior](BP/entities/glowstone_golem.json) and [loot](BP/loot_tables/entities/glowstone_golem.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Eyes, lamps, crystals and fire use emissive alpha. They do not illuminate nearby blocks. Minecraft import, targeting, powering down by hand and movement still need a live world test.
