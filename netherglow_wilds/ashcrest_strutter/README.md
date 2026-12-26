# Ashcrest Strutter

It cannot fly, but it has never admitted that. It walks its ridge from end to end every day and spreads its tail at anything that looks impressed. Anything that does not look impressed gets pecked.

![Ashcrest Strutter 3d](previews/ashcrest_strutter-3d.png)

[Netherglow Wilds](../README.md) · [Standalone add-on](ashcrest_strutter.mcaddon) · [Blockbench project](ashcrest_strutter.bbmodel) · [PNG icon](ashcrest_strutter.png)



## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:ashcrest_strutter ~ ~ ~
/event entity @e[type=modelling:ashcrest_strutter,c=1] modelling:rest
/event entity @e[type=modelling:ashcrest_strutter,c=1] modelling:wake
/event entity @e[type=modelling:ashcrest_strutter,c=1] modelling:death
```

It hunts players within 16 blocks and has 18 health. The collision box measures 0.8 blocks across and 1.7 blocks high. Fire and lava do not hurt it, and it may path through lava. It spreads the tail, draws the neck back like a spring and hammers the beak down. The peck deals 4 damage 44 percent of the way through the clip, and 1 fire damage follow 0.6 seconds later.

When nothing is around it looks for `minecraft:magma` within 10 blocks and naps there for 24 seconds. It folds the legs, sits down on them, closes the fan and tucks the head back over the wing. It sits like a hen on a nest. The plumes are dark. A player who comes too close ends the nap. The head comes up, it stands, shakes and the fan flares open. The comb and the tail plumes fade through 3 textures over 1.2 seconds, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by hand.

It staggers with a stretched neck, tips over onto its side and the plumes sink. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.3 s

![ashcrest_strutter full animation reel](previews/ashcrest_strutter-all.gif)

idle → walk ×2 → run ×4 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/ashcrest_strutter-idle.gif) · 4.4 s · loop | [Walk](previews/ashcrest_strutter-walk.gif) · 1.05 s · loop |
|:---:|:---:|
| ![ashcrest_strutter idle](previews/ashcrest_strutter-idle.gif) | ![ashcrest_strutter walk](previews/ashcrest_strutter-walk.gif) |

| [Run](previews/ashcrest_strutter-run.gif) · 0.6 s · loop | [Attack](previews/ashcrest_strutter-attack.gif) · 1.15 s · hold |
|:---:|:---:|
| ![ashcrest_strutter run](previews/ashcrest_strutter-run.gif) | ![ashcrest_strutter attack](previews/ashcrest_strutter-attack.gif) |

| [Settle](previews/ashcrest_strutter-settle.gif) · 1.5 s · hold | [Sleep](previews/ashcrest_strutter-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![ashcrest_strutter settle](previews/ashcrest_strutter-settle.gif) | ![ashcrest_strutter sleep](previews/ashcrest_strutter-sleep.gif) |

| [Wake](previews/ashcrest_strutter-wake.gif) · 1.5 s · hold | [Hit](previews/ashcrest_strutter-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![ashcrest_strutter wake](previews/ashcrest_strutter-wake.gif) | ![ashcrest_strutter hit](previews/ashcrest_strutter-hit.gif) |

[Death](previews/ashcrest_strutter-death.gif) · 2.3 s · hold

![ashcrest_strutter death](previews/ashcrest_strutter-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Ashcrest Strutter front](previews/ashcrest_strutter-front.png) | ![Ashcrest Strutter back](previews/ashcrest_strutter-back.png) | ![Ashcrest Strutter left](previews/ashcrest_strutter-left.png) |
| Right | Top | Bottom |
| ![Ashcrest Strutter right](previews/ashcrest_strutter-right.png) | ![Ashcrest Strutter top](previews/ashcrest_strutter-top.png) | ![Ashcrest Strutter bottom](previews/ashcrest_strutter-bottom.png) |

## Surface and silhouette

| Box UV · 48 × 84 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Ashcrest Strutter texture](previews/ashcrest_strutter-texture.png) | ![Ashcrest Strutter icon](previews/ashcrest_strutter-icon.png) |

The editable project contains 26 cubes. Inspect the [geometry](RP/models/entity/ashcrest_strutter.geo.json), [burning texture](RP/textures/entity/ashcrest_strutter.png), [glowing texture](RP/textures/entity/ashcrest_strutter_dim1.png), [ash texture](RP/textures/entity/ashcrest_strutter_dim2.png), [clips](RP/animations/ashcrest_strutter.animation.json), [controller](RP/animation_controllers/ashcrest_strutter.json), [behavior](BP/entities/ashcrest_strutter.json) and [loot](BP/loot_tables/entities/ashcrest_strutter.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Glowstone, eyes, claws, embers and flames use emissive alpha. They do not illuminate nearby blocks. The small flames in the GIFs are drawn stand-ins for the vanilla particle. Minecraft import, targeting, the nap on magma, the burn and lava movement still need a live world test.
