# Glowcap Shambler

It grows in one place for years, decides that the place is wrong and leaves. The glowstone under its cap is ripe when it falls off. Picking it early is what makes it angry.

![Glowcap Shambler 3d](previews/glowcap_shambler-3d.png)

[Netherglow Wilds](../README.md) · [Standalone add-on](glowcap_shambler.mcaddon) · [Blockbench project](glowcap_shambler.bbmodel) · [PNG icon](glowcap_shambler.png)



## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:glowcap_shambler ~ ~ ~
/event entity @e[type=modelling:glowcap_shambler,c=1] modelling:rest
/event entity @e[type=modelling:glowcap_shambler,c=1] modelling:wake
/event entity @e[type=modelling:glowcap_shambler,c=1] modelling:death
```

It hunts players within 16 blocks and has 32 health. The collision box measures 1 blocks across and 1.5 blocks high. Fire and lava do not hurt it, and it may path through lava. It leans far back, bows and slams the rim of the cap onto the ground. A cloud of glowing spores flies up. The cap slam deals 6 damage 50 percent of the way through the clip, and 1 fire damage follow 0.6 seconds later.

When nothing is around it looks for `minecraft:magma` within 10 blocks and naps there for 24 seconds. It pulls in its feet and the cap sinks down over the stem like a hat over the eyes. Just a mushroom. The cap rises and falls a little. A player who comes too close ends the nap. The cap lifts at one side and an eye looks out. Then it stands up and shakes the dust off. The fire between the gills fades through 3 textures over 1.2 seconds, driven by the `modelling:resting` property. The `modelling:rest` and `modelling:wake` events switch it by hand.

It wobbles, the stem bends and it falls on its side. The cap slides off and comes to rest beside it. The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 22.8 s

![glowcap_shambler full animation reel](previews/glowcap_shambler-all.gif)

idle → walk ×2 → run ×3 → attack → settle → sleep → wake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/glowcap_shambler-idle.gif) · 4.6 s · loop | [Walk](previews/glowcap_shambler-walk.gif) · 1.3 s · loop |
|:---:|:---:|
| ![glowcap_shambler idle](previews/glowcap_shambler-idle.gif) | ![glowcap_shambler walk](previews/glowcap_shambler-walk.gif) |

| [Run](previews/glowcap_shambler-run.gif) · 0.8 s · loop | [Attack](previews/glowcap_shambler-attack.gif) · 1.5 s · hold |
|:---:|:---:|
| ![glowcap_shambler run](previews/glowcap_shambler-run.gif) | ![glowcap_shambler attack](previews/glowcap_shambler-attack.gif) |

| [Settle](previews/glowcap_shambler-settle.gif) · 1.6 s · hold | [Sleep](previews/glowcap_shambler-sleep.gif) · 4 s · loop |
|:---:|:---:|
| ![glowcap_shambler settle](previews/glowcap_shambler-settle.gif) | ![glowcap_shambler sleep](previews/glowcap_shambler-sleep.gif) |

| [Wake](previews/glowcap_shambler-wake.gif) · 1.7 s · hold | [Hit](previews/glowcap_shambler-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![glowcap_shambler wake](previews/glowcap_shambler-wake.gif) | ![glowcap_shambler hit](previews/glowcap_shambler-hit.gif) |

[Death](previews/glowcap_shambler-death.gif) · 2.4 s · hold

![glowcap_shambler death](previews/glowcap_shambler-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Glowcap Shambler front](previews/glowcap_shambler-front.png) | ![Glowcap Shambler back](previews/glowcap_shambler-back.png) | ![Glowcap Shambler left](previews/glowcap_shambler-left.png) |
| Right | Top | Bottom |
| ![Glowcap Shambler right](previews/glowcap_shambler-right.png) | ![Glowcap Shambler top](previews/glowcap_shambler-top.png) | ![Glowcap Shambler bottom](previews/glowcap_shambler-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 44 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Glowcap Shambler texture](previews/glowcap_shambler-texture.png) | ![Glowcap Shambler icon](previews/glowcap_shambler-icon.png) |

The editable project contains 28 cubes. Inspect the [geometry](RP/models/entity/glowcap_shambler.geo.json), [burning texture](RP/textures/entity/glowcap_shambler.png), [glowing texture](RP/textures/entity/glowcap_shambler_dim1.png), [ash texture](RP/textures/entity/glowcap_shambler_dim2.png), [clips](RP/animations/glowcap_shambler.animation.json), [controller](RP/animation_controllers/glowcap_shambler.json), [behavior](BP/entities/glowcap_shambler.json) and [loot](BP/loot_tables/entities/glowcap_shambler.json). The separate icon is for the gallery. The spawn egg uses two colors.

Offline previews use the exported rig and textures. Glowstone, eyes, claws, embers and flames use emissive alpha. They do not illuminate nearby blocks. The small flames in the GIFs are drawn stand-ins for the vanilla particle. Minecraft import, targeting, the nap on magma, the burn and lava movement still need a live world test.
