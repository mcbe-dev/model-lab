# Glacier Chest

A pine supply chest from the glacier camp. Frost-steel bands hold a snow cap, an aurora star spins overhead and ice crystals rise around a green aurora gem. Styled after [Aurora Caravan](../../aurora_caravan/).

![Glacier Chest 3d](previews/glacier_chest-3d.png)

[Treasure Trove](../README.md) · [Standalone add-on](glacier_chest.mcaddon) · [Blockbench project](glacier_chest.bbmodel) · [PNG icon](glacier_chest.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:glacier_chest ~ ~ ~
/give @s modelling:glacier_chest_key
```

The collision box measures 1 block across and 1 block high. The chest does not move or despawn. Hold the matching key and interact with a closed chest. The interaction uses up one key, sets the synced `modelling:open` property and starts an eight-second timer. The client controller plays `unlock`, where the key slides into the lock, turns a quarter and clicks. It then plays `open` and the looping `opened` pose with the key still in the lock, and `close` when the timer clears the property. Other items and a second key do nothing while the chest is open. Damage plays `hit` from the closed idle state. The chests drop nothing. Add a loot table or script to the `modelling:open` event to grant a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 9.7 s

![glacier_chest full animation reel](previews/glacier_chest-all.gif)

idle → unlock → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/glacier_chest-idle.gif) · 2.4 s · loop | [Unlock](previews/glacier_chest-unlock.gif) · 1.5 s · hold |
|:---:|:---:|
| ![glacier_chest idle](previews/glacier_chest-idle.gif) | ![glacier_chest unlock](previews/glacier_chest-unlock.gif) |

| [Open](previews/glacier_chest-open.gif) · 1.4 s · hold | [Opened](previews/glacier_chest-opened.gif) · 2 s · loop |
|:---:|:---:|
| ![glacier_chest open](previews/glacier_chest-open.gif) | ![glacier_chest opened](previews/glacier_chest-opened.gif) |

| [Close](previews/glacier_chest-close.gif) · 0.9 s · hold | [Hit](previews/glacier_chest-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![glacier_chest close](previews/glacier_chest-close.gif) | ![glacier_chest hit](previews/glacier_chest-hit.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Glacier Chest front](previews/glacier_chest-front.png) | ![Glacier Chest back](previews/glacier_chest-back.png) | ![Glacier Chest left](previews/glacier_chest-left.png) |
| Right | Top | Bottom |
| ![Glacier Chest right](previews/glacier_chest-right.png) | ![Glacier Chest top](previews/glacier_chest-top.png) | ![Glacier Chest bottom](previews/glacier_chest-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 128 | Preview icon · 32 × 32 | Glacier Key · 16 × 16 |
|:---:|:---:|:---:|
| ![Glacier Chest texture](previews/glacier_chest-texture.png) | ![Glacier Chest icon](previews/glacier_chest-icon.png) | ![Glacier Chest key](previews/glacier_chest-key.png) |

The editable project contains 61 cubes. The key item uses the [sprite](RP/textures/items/glacier_chest_key.png) and [definition](BP/items/glacier_chest_key.json). Its 3D copy is the hidden `key` bone in the chest. Inspect the [geometry](RP/models/entity/glacier_chest.geo.json), [texture](RP/textures/entity/glacier_chest.png), [clips](RP/animations/glacier_chest.animation.json), [controller](RP/animation_controllers/glacier_chest.json) and [behavior](BP/entities/glacier_chest.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. Glowing gems and seams use emissive alpha. They do not light nearby blocks. Minecraft import, the interaction, the property sync and controller timing still need a live world test.
