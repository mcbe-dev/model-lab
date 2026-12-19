# Lotus Jewel Box

A porcelain jewel box from the moonlit garden. Cobalt glaze bands it in gold, and the lotus on top unfolds around a moon pearl as the box opens. Styled after [Moonglaze Court](../../moonglaze_court/).

![Lotus Jewel Box 3d](previews/lotus_jewel_box-3d.png)

[Treasure Trove](../README.md) · [Standalone add-on](lotus_jewel_box.mcaddon) · [Blockbench project](lotus_jewel_box.bbmodel) · [PNG icon](lotus_jewel_box.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:lotus_jewel_box ~ ~ ~
/give @s modelling:lotus_jewel_box_key
```

The collision box measures 1 block across and 1 block high. The chest does not move or despawn. Hold the matching key and interact with a closed chest. The interaction uses up one key, sets the synced `modelling:open` property and starts an eight-second timer. The client controller plays `unlock`, where the key slides into the lock, turns a quarter and clicks. It then plays `open` and the looping `opened` pose with the key still in the lock, and `close` when the timer clears the property. Other items and a second key do nothing while the chest is open. Damage plays `hit` from the closed idle state. The chests drop nothing. Add a loot table or script to the `modelling:open` event to grant a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 9.7 s

![lotus_jewel_box full animation reel](previews/lotus_jewel_box-all.gif)

idle → unlock → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lotus_jewel_box-idle.gif) · 2.4 s · loop | [Unlock](previews/lotus_jewel_box-unlock.gif) · 1.5 s · hold |
|:---:|:---:|
| ![lotus_jewel_box idle](previews/lotus_jewel_box-idle.gif) | ![lotus_jewel_box unlock](previews/lotus_jewel_box-unlock.gif) |

| [Open](previews/lotus_jewel_box-open.gif) · 1.4 s · hold | [Opened](previews/lotus_jewel_box-opened.gif) · 2 s · loop |
|:---:|:---:|
| ![lotus_jewel_box open](previews/lotus_jewel_box-open.gif) | ![lotus_jewel_box opened](previews/lotus_jewel_box-opened.gif) |

| [Close](previews/lotus_jewel_box-close.gif) · 0.9 s · hold | [Hit](previews/lotus_jewel_box-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![lotus_jewel_box close](previews/lotus_jewel_box-close.gif) | ![lotus_jewel_box hit](previews/lotus_jewel_box-hit.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Lotus Jewel Box front](previews/lotus_jewel_box-front.png) | ![Lotus Jewel Box back](previews/lotus_jewel_box-back.png) | ![Lotus Jewel Box left](previews/lotus_jewel_box-left.png) |
| Right | Top | Bottom |
| ![Lotus Jewel Box right](previews/lotus_jewel_box-right.png) | ![Lotus Jewel Box top](previews/lotus_jewel_box-top.png) | ![Lotus Jewel Box bottom](previews/lotus_jewel_box-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 128 | Preview icon · 32 × 32 | Lotus Key · 16 × 16 |
|:---:|:---:|:---:|
| ![Lotus Jewel Box texture](previews/lotus_jewel_box-texture.png) | ![Lotus Jewel Box icon](previews/lotus_jewel_box-icon.png) | ![Lotus Jewel Box key](previews/lotus_jewel_box-key.png) |

The editable project contains 69 cubes. The key item uses the [sprite](RP/textures/items/lotus_jewel_box_key.png) and [definition](BP/items/lotus_jewel_box_key.json). Its 3D copy is the hidden `key` bone in the chest. Inspect the [geometry](RP/models/entity/lotus_jewel_box.geo.json), [texture](RP/textures/entity/lotus_jewel_box.png), [clips](RP/animations/lotus_jewel_box.animation.json), [controller](RP/animation_controllers/lotus_jewel_box.json) and [behavior](BP/entities/lotus_jewel_box.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. Glowing gems and seams use emissive alpha. They do not light nearby blocks. Minecraft import, the interaction, the property sync and controller timing still need a live world test.
