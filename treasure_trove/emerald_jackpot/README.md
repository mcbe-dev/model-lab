# Emerald Jackpot

An emerald strongbox for the biggest prize. A four-pointed emerald star turns above it and a fountain of gold coins and emeralds pours out when the lid flips. An original Treasure Trove design.

![Emerald Jackpot 3d](previews/emerald_jackpot-3d.png)

[Treasure Trove](../README.md) · [Standalone add-on](emerald_jackpot.mcaddon) · [Blockbench project](emerald_jackpot.bbmodel) · [PNG icon](emerald_jackpot.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:emerald_jackpot ~ ~ ~
```

The collision box measures 1 block across and 1 block high. The chest does not move or despawn. Interact with a closed chest to open it. The behavior pack sets the synced `modelling:open` property and starts an eight-second timer. The client controller plays `shake`, `open` and the looping `opened` pose, then `close` when the timer clears the property. Interaction is ignored while the chest is open. Damage plays `hit` from the closed idle state. The chests drop nothing. Add a loot table or script to the `modelling:open` event to grant a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 9 s

![emerald_jackpot full animation reel](previews/emerald_jackpot-all.gif)

idle → shake → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/emerald_jackpot-idle.gif) · 2.4 s · loop | [Shake](previews/emerald_jackpot-shake.gif) · 0.8 s · hold |
|:---:|:---:|
| ![emerald_jackpot idle](previews/emerald_jackpot-idle.gif) | ![emerald_jackpot shake](previews/emerald_jackpot-shake.gif) |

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

| Box UV · 128 × 64 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Emerald Jackpot texture](previews/emerald_jackpot-texture.png) | ![Emerald Jackpot icon](previews/emerald_jackpot-icon.png) |

The editable project contains 58 cubes. Inspect the [geometry](RP/models/entity/emerald_jackpot.geo.json), [texture](RP/textures/entity/emerald_jackpot.png), [clips](RP/animations/emerald_jackpot.animation.json), [controller](RP/animation_controllers/emerald_jackpot.json) and [behavior](BP/entities/emerald_jackpot.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. Glowing gems and seams use emissive alpha. They do not light nearby blocks. Minecraft import, the interaction, the property sync and controller timing still need a live world test.
