# Airmail Golem

A pillar box from the landing above the clouds. It got tired of waiting for the courier and now brings the mail in person.

![Airmail Golem 3d](previews/airmail_golem-3d.png)

[Golem Assembly](../README.md) · [Stormpost Quay](../../stormpost_quay/) · [Standalone add-on](airmail_golem.mcaddon) · [Blockbench project](airmail_golem.bbmodel) · [PNG icon](airmail_golem.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:airmail_golem ~ ~ ~
/event entity @e[type=modelling:airmail_golem,c=1] modelling:rest
/event entity @e[type=modelling:airmail_golem,c=1] modelling:wake
/event entity @e[type=modelling:airmail_golem,c=1] modelling:death
```

It hovers five units over the ground. The arms swing against each other in the walk and stream behind it in the run. The rotor carries it, so it speeds up with every push and winds down when the golem lands.

It has 40 health and attacks monsters within 12 blocks. The collision box measures 1.1 blocks across and 1.3 blocks high. It spreads its arms, winds up and spins once around with both fists out. The delayed attack deals 6 damage 46 percent of the way through the clip.

Interact with it to power it down and again to wake it up. It sinks to the ground, tucks in its arms and drops the shutters one after the other. It shakes itself, opens the shutters, lifts off and lets the arms swing out. The light fades through 3 textures in one second, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by command.

It shudders, the light goes out and it falls to the ground. Both arms drop off and the topper rolls away in front of it. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 22.45 s

![airmail_golem full animation reel](previews/airmail_golem-all.gif)

idle → walk ×2 → run ×3 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/airmail_golem-idle.gif) · 4 s · loop | [Walk](previews/airmail_golem-walk.gif) · 1.6 s · loop |
|:---:|:---:|
| ![airmail_golem idle](previews/airmail_golem-idle.gif) | ![airmail_golem walk](previews/airmail_golem-walk.gif) |

| [Run](previews/airmail_golem-run.gif) · 0.9 s · loop | [Attack](previews/airmail_golem-attack.gif) · 1.4 s · hold |
|:---:|:---:|
| ![airmail_golem run](previews/airmail_golem-run.gif) | ![airmail_golem attack](previews/airmail_golem-attack.gif) |

| [Settle](previews/airmail_golem-settle.gif) · 1.4 s · hold | [Sleep](previews/airmail_golem-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![airmail_golem settle](previews/airmail_golem-settle.gif) | ![airmail_golem sleep](previews/airmail_golem-sleep.gif) |

| [Wake](previews/airmail_golem-wake.gif) · 1.4 s · hold | [Hit](previews/airmail_golem-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![airmail_golem wake](previews/airmail_golem-wake.gif) | ![airmail_golem hit](previews/airmail_golem-hit.gif) |

[Death](previews/airmail_golem-death.gif) · 2.4 s · hold

![airmail_golem death](previews/airmail_golem-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Airmail Golem front](previews/airmail_golem-front.png) | ![Airmail Golem back](previews/airmail_golem-back.png) | ![Airmail Golem left](previews/airmail_golem-left.png) |
| Right | Top | Bottom |
| ![Airmail Golem right](previews/airmail_golem-right.png) | ![Airmail Golem top](previews/airmail_golem-top.png) | ![Airmail Golem bottom](previews/airmail_golem-bottom.png) |

## Surface and silhouette

| Box UV · 96 × 68 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Airmail Golem texture](previews/airmail_golem-texture.png) | ![Airmail Golem icon](previews/airmail_golem-icon.png) |

The editable project contains 14 cubes. Inspect the [geometry](RP/models/entity/airmail_golem.geo.json), [lit texture](RP/textures/entity/airmail_golem.png), [fading texture](RP/textures/entity/airmail_golem_dim1.png), [dark texture](RP/textures/entity/airmail_golem_dim2.png), [clips](RP/animations/airmail_golem.animation.json), [controller](RP/animation_controllers/airmail_golem.json), [behavior](BP/entities/airmail_golem.json) and [loot](BP/loot_tables/entities/airmail_golem.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Eyes, lamps, crystals and fire use emissive alpha. They do not illuminate nearby blocks. Minecraft import, targeting, powering down by hand and movement still need a live world test.
