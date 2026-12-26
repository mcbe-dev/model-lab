# Caldera Tortoise

It drinks lava and carries the rest on its back. The older the animal, the higher the rim. Young striders are said to ride in the crater to keep warm, which it pretends not to notice.

![Caldera Tortoise 3d](previews/caldera_tortoise-3d.png)

[Netherglow Wilds](../README.md) · [Standalone add-on](caldera_tortoise.mcaddon) · [Blockbench project](caldera_tortoise.bbmodel) · [PNG icon](caldera_tortoise.png)



## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:caldera_tortoise ~ ~ ~
/event entity @e[type=modelling:caldera_tortoise,c=1] modelling:rest
/event entity @e[type=modelling:caldera_tortoise,c=1] modelling:wake
/event entity @e[type=modelling:caldera_tortoise,c=1] modelling:death
```

It hunts players within 16 blocks and has 50 health. The collision box measures 1.3 blocks across and 1.3 blocks high. Fire and lava do not hurt it, and it may path through lava. It rears up, drops its whole weight on the front feet and the shock throws lumps of lava out of the crater. The eruption deals 7 damage 50 percent of the way through the clip, and 3 fire damage follow 0.6 seconds later.

When nothing is around it looks for `minecraft:magma` within 10 blocks and naps there for 24 seconds. It lowers the shell onto the ground, draws in the head and the legs and the crater crusts over. It passes for a dead vent. The crust rises and falls with its breath. A player who comes too close ends the nap. The crater lights up, the head comes out first and the legs push the rock off the ground. The crater and the feet fade through 3 textures over 1.2 seconds, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by hand.

The legs give way one after the other, the shell crashes down and tips and the lava goes cold. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 23 s

![caldera_tortoise full animation reel](previews/caldera_tortoise-all.gif)

idle → walk → run ×2 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/caldera_tortoise-idle.gif) · 5 s · loop | [Walk](previews/caldera_tortoise-walk.gif) · 2 s · loop |
|:---:|:---:|
| ![caldera_tortoise idle](previews/caldera_tortoise-idle.gif) | ![caldera_tortoise walk](previews/caldera_tortoise-walk.gif) |

| [Run](previews/caldera_tortoise-run.gif) · 1.1 s · loop | [Attack](previews/caldera_tortoise-attack.gif) · 1.7 s · hold |
|:---:|:---:|
| ![caldera_tortoise run](previews/caldera_tortoise-run.gif) | ![caldera_tortoise attack](previews/caldera_tortoise-attack.gif) |

| [Settle](previews/caldera_tortoise-settle.gif) · 1.8 s · hold | [Sleep](previews/caldera_tortoise-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![caldera_tortoise settle](previews/caldera_tortoise-settle.gif) | ![caldera_tortoise sleep](previews/caldera_tortoise-sleep.gif) |

| [Wake](previews/caldera_tortoise-wake.gif) · 1.9 s · hold | [Hit](previews/caldera_tortoise-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![caldera_tortoise wake](previews/caldera_tortoise-wake.gif) | ![caldera_tortoise hit](previews/caldera_tortoise-hit.gif) |

[Death](previews/caldera_tortoise-death.gif) · 2.4 s · hold

![caldera_tortoise death](previews/caldera_tortoise-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Caldera Tortoise front](previews/caldera_tortoise-front.png) | ![Caldera Tortoise back](previews/caldera_tortoise-back.png) | ![Caldera Tortoise left](previews/caldera_tortoise-left.png) |
| Right | Top | Bottom |
| ![Caldera Tortoise right](previews/caldera_tortoise-right.png) | ![Caldera Tortoise top](previews/caldera_tortoise-top.png) | ![Caldera Tortoise bottom](previews/caldera_tortoise-bottom.png) |

## Surface and silhouette

| Box UV · 64 × 124 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Caldera Tortoise texture](previews/caldera_tortoise-texture.png) | ![Caldera Tortoise icon](previews/caldera_tortoise-icon.png) |

The editable project contains 34 cubes. Inspect the [geometry](RP/models/entity/caldera_tortoise.geo.json), [burning texture](RP/textures/entity/caldera_tortoise.png), [glowing texture](RP/textures/entity/caldera_tortoise_dim1.png), [ash texture](RP/textures/entity/caldera_tortoise_dim2.png), [clips](RP/animations/caldera_tortoise.animation.json), [controller](RP/animation_controllers/caldera_tortoise.json), [behavior](BP/entities/caldera_tortoise.json) and [loot](BP/loot_tables/entities/caldera_tortoise.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Glowstone, eyes, claws, embers and flames use emissive alpha. They do not illuminate nearby blocks. The small flames in the GIFs are drawn stand-ins for the vanilla particle. Minecraft import, targeting, the nap on magma, the burn and lava movement still need a live world test.
