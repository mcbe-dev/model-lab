# Heartwing Chest

A rose-gold chest that flies to its winner. Small wings flutter on each side, a winged heart floats above and candy hearts burst out with sparkling gems. An original Treasure Trove design.

![Heartwing Chest 3d](previews/heartwing_chest-3d.png)

[Treasure Trove](../README.md) · [Standalone add-on](heartwing_chest.mcaddon) · [Blockbench project](heartwing_chest.bbmodel) · [PNG icon](heartwing_chest.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:heartwing_chest ~ ~ ~
/give @s modelling:heartwing_chest_key
```

The collision box measures 1 block across and 1 block high. The chest does not move or despawn. Hold the matching key and interact with a closed chest. The interaction uses up one key, sets the synced `modelling:open` property and starts an eight-second timer. The client controller plays `unlock`, where the key slides into the lock, turns a quarter and clicks. It then plays `open` and the looping `opened` pose with the key still in the lock, and `close` when the timer clears the property. Other items and a second key do nothing while the chest is open. Damage plays `hit` from the closed idle state. The chests drop nothing. Add a loot table or script to the `modelling:open` event to grant a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 9.7 s

![heartwing_chest full animation reel](previews/heartwing_chest-all.gif)

idle → unlock → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/heartwing_chest-idle.gif) · 2.4 s · loop | [Unlock](previews/heartwing_chest-unlock.gif) · 1.5 s · hold |
|:---:|:---:|
| ![heartwing_chest idle](previews/heartwing_chest-idle.gif) | ![heartwing_chest unlock](previews/heartwing_chest-unlock.gif) |

| [Open](previews/heartwing_chest-open.gif) · 1.4 s · hold | [Opened](previews/heartwing_chest-opened.gif) · 2 s · loop |
|:---:|:---:|
| ![heartwing_chest open](previews/heartwing_chest-open.gif) | ![heartwing_chest opened](previews/heartwing_chest-opened.gif) |

| [Close](previews/heartwing_chest-close.gif) · 0.9 s · hold | [Hit](previews/heartwing_chest-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![heartwing_chest close](previews/heartwing_chest-close.gif) | ![heartwing_chest hit](previews/heartwing_chest-hit.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Heartwing Chest front](previews/heartwing_chest-front.png) | ![Heartwing Chest back](previews/heartwing_chest-back.png) | ![Heartwing Chest left](previews/heartwing_chest-left.png) |
| Right | Top | Bottom |
| ![Heartwing Chest right](previews/heartwing_chest-right.png) | ![Heartwing Chest top](previews/heartwing_chest-top.png) | ![Heartwing Chest bottom](previews/heartwing_chest-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 128 | Preview icon · 32 × 32 | Heartwing Key · 16 × 16 |
|:---:|:---:|:---:|
| ![Heartwing Chest texture](previews/heartwing_chest-texture.png) | ![Heartwing Chest icon](previews/heartwing_chest-icon.png) | ![Heartwing Chest key](previews/heartwing_chest-key.png) |

The editable project contains 73 cubes. The key item uses the [sprite](RP/textures/items/heartwing_chest_key.png) and [definition](BP/items/heartwing_chest_key.json). Its 3D copy is the hidden `key` bone in the chest. Inspect the [geometry](RP/models/entity/heartwing_chest.geo.json), [texture](RP/textures/entity/heartwing_chest.png), [clips](RP/animations/heartwing_chest.animation.json), [controller](RP/animation_controllers/heartwing_chest.json) and [behavior](BP/entities/heartwing_chest.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. Glowing gems and seams use emissive alpha. They do not light nearby blocks. Minecraft import, the interaction, the property sync and controller timing still need a live world test.
