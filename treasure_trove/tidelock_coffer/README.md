# Tidelock Coffer

A barnacled coffer from the drowned gate. The porthole lock flashes lemon light, the clam opens on its pearl and coral spills out with the coins. Styled after [Brinebound](../../brinebound/).

![Tidelock Coffer 3d](previews/tidelock_coffer-3d.png)

[Treasure Trove](../README.md) · [Standalone add-on](tidelock_coffer.mcaddon) · [Blockbench project](tidelock_coffer.bbmodel) · [PNG icon](tidelock_coffer.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:tidelock_coffer ~ ~ ~
```

The collision box measures 1 block across and 1 block high. The chest does not move or despawn. Interact with a closed chest to open it. The behavior pack sets the synced `modelling:open` property and starts an eight-second timer. The client controller plays `shake`, `open` and the looping `opened` pose, then `close` when the timer clears the property. Interaction is ignored while the chest is open. Damage plays `hit` from the closed idle state. The chests drop nothing. Add a loot table or script to the `modelling:open` event to grant a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 9 s

![tidelock_coffer full animation reel](previews/tidelock_coffer-all.gif)

idle → shake → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/tidelock_coffer-idle.gif) · 2.4 s · loop | [Shake](previews/tidelock_coffer-shake.gif) · 0.8 s · hold |
|:---:|:---:|
| ![tidelock_coffer idle](previews/tidelock_coffer-idle.gif) | ![tidelock_coffer shake](previews/tidelock_coffer-shake.gif) |

| [Open](previews/tidelock_coffer-open.gif) · 1.4 s · hold | [Opened](previews/tidelock_coffer-opened.gif) · 2 s · loop |
|:---:|:---:|
| ![tidelock_coffer open](previews/tidelock_coffer-open.gif) | ![tidelock_coffer opened](previews/tidelock_coffer-opened.gif) |

| [Close](previews/tidelock_coffer-close.gif) · 0.9 s · hold | [Hit](previews/tidelock_coffer-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![tidelock_coffer close](previews/tidelock_coffer-close.gif) | ![tidelock_coffer hit](previews/tidelock_coffer-hit.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Tidelock Coffer front](previews/tidelock_coffer-front.png) | ![Tidelock Coffer back](previews/tidelock_coffer-back.png) | ![Tidelock Coffer left](previews/tidelock_coffer-left.png) |
| Right | Top | Bottom |
| ![Tidelock Coffer right](previews/tidelock_coffer-right.png) | ![Tidelock Coffer top](previews/tidelock_coffer-top.png) | ![Tidelock Coffer bottom](previews/tidelock_coffer-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 128 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Tidelock Coffer texture](previews/tidelock_coffer-texture.png) | ![Tidelock Coffer icon](previews/tidelock_coffer-icon.png) |

The editable project contains 57 cubes. Inspect the [geometry](RP/models/entity/tidelock_coffer.geo.json), [texture](RP/textures/entity/tidelock_coffer.png), [clips](RP/animations/tidelock_coffer.animation.json), [controller](RP/animation_controllers/tidelock_coffer.json) and [behavior](BP/entities/tidelock_coffer.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. Glowing gems and seams use emissive alpha. They do not light nearby blocks. Minecraft import, the interaction, the property sync and controller timing still need a live world test.
