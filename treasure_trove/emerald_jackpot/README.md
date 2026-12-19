# Emerald Jackpot

An emerald strongbox for the biggest prize. A four-pointed emerald star turns above it and a fountain of gold coins and emeralds pours out when the lid flips. An original Treasure Trove design.

![Emerald Jackpot 3d](previews/emerald_jackpot-3d.png)

[Treasure Trove](../README.md) · [Standalone add-on](emerald_jackpot.mcaddon) · [Blockbench project](emerald_jackpot.bbmodel) · [PNG icon](emerald_jackpot.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:emerald_jackpot ~ ~ ~
/give @s modelling:emerald_jackpot_key
```

The collision box measures 1 block across and 1 block high. The chest does not move or despawn. Hold the matching key and interact with a closed chest. The interaction uses up one key, sets the synced `modelling:open` property and starts an eight-second timer. The client controller plays `unlock`, where the key slides into the lock, turns a quarter and clicks. It then plays `open` and the looping `opened` pose with the key still in the lock, and `close` when the timer clears the property. Other items and a second key do nothing while the chest is open. Damage plays `hit` from the closed idle state. The chests drop nothing. Add a loot table or script to the `modelling:open` event to grant a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 9.7 s

![emerald_jackpot full animation reel](previews/emerald_jackpot-all.gif)

idle → unlock → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/emerald_jackpot-idle.gif) · 2.4 s · loop | [Unlock](previews/emerald_jackpot-unlock.gif) · 1.5 s · hold |
|:---:|:---:|
| ![emerald_jackpot idle](previews/emerald_jackpot-idle.gif) | ![emerald_jackpot unlock](previews/emerald_jackpot-unlock.gif) |

| [Open](previews/emerald_jackpot-open.gif) · 1.4 s · hold | [Opened](previews/emerald_jackpot-opened.gif) · 2 s · loop |
|:---:|:---:|
| ![emerald_jackpot open](previews/emerald_jackpot-open.gif) | ![emerald_jackpot opened](previews/emerald_jackpot-opened.gif) |

| [Close](previews/emerald_jackpot-close.gif) · 0.9 s · hold | [Hit](previews/emerald_jackpot-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![emerald_jackpot close](previews/emerald_jackpot-close.gif) | ![emerald_jackpot hit](previews/emerald_jackpot-hit.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Emerald Jackpot front](previews/emerald_jackpot-front.png) | ![Emerald Jackpot back](previews/emerald_jackpot-back.png) | ![Emerald Jackpot left](previews/emerald_jackpot-left.png) |
| Right | Top | Bottom |
| ![Emerald Jackpot right](previews/emerald_jackpot-right.png) | ![Emerald Jackpot top](previews/emerald_jackpot-top.png) | ![Emerald Jackpot bottom](previews/emerald_jackpot-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 64 | Preview icon · 32 × 32 | Jackpot Key · 16 × 16 |
|:---:|:---:|:---:|
| ![Emerald Jackpot texture](previews/emerald_jackpot-texture.png) | ![Emerald Jackpot icon](previews/emerald_jackpot-icon.png) | ![Emerald Jackpot key](previews/emerald_jackpot-key.png) |

The editable project contains 65 cubes. The key item uses the [sprite](RP/textures/items/emerald_jackpot_key.png) and [definition](BP/items/emerald_jackpot_key.json). Its 3D copy is the hidden `key` bone in the chest. Inspect the [geometry](RP/models/entity/emerald_jackpot.geo.json), [texture](RP/textures/entity/emerald_jackpot.png), [clips](RP/animations/emerald_jackpot.animation.json), [controller](RP/animation_controllers/emerald_jackpot.json) and [behavior](BP/entities/emerald_jackpot.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. Glowing gems and seams use emissive alpha. They do not light nearby blocks. Minecraft import, the interaction, the property sync and controller timing still need a live world test.
