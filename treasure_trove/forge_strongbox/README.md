# Forge Strongbox

A riveted strongbox from the foundry that never closed. Ember seams glow along the iron and stacked gold ingots slide out beneath a caged furnace core. Styled after [Cinder Foundry](../../cinder_foundry/).

![Forge Strongbox 3d](previews/forge_strongbox-3d.png)

[Treasure Trove](../README.md) · [Standalone add-on](forge_strongbox.mcaddon) · [Blockbench project](forge_strongbox.bbmodel) · [PNG icon](forge_strongbox.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:forge_strongbox ~ ~ ~
```

The collision box measures 1 block across and 1 block high. The chest does not move or despawn. Interact with a closed chest to open it. The behavior pack sets the synced `modelling:open` property and starts an eight-second timer. The client controller plays `shake`, `open` and the looping `opened` pose, then `close` when the timer clears the property. Interaction is ignored while the chest is open. Damage plays `hit` from the closed idle state. The chests drop nothing. Add a loot table or script to the `modelling:open` event to grant a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 9 s

![forge_strongbox full animation reel](previews/forge_strongbox-all.gif)

idle → shake → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/forge_strongbox-idle.gif) · 2.4 s · loop | [Shake](previews/forge_strongbox-shake.gif) · 0.8 s · hold |
|:---:|:---:|
| ![forge_strongbox idle](previews/forge_strongbox-idle.gif) | ![forge_strongbox shake](previews/forge_strongbox-shake.gif) |

| [Open](previews/forge_strongbox-open.gif) · 1.4 s · hold | [Opened](previews/forge_strongbox-opened.gif) · 2 s · loop |
|:---:|:---:|
| ![forge_strongbox open](previews/forge_strongbox-open.gif) | ![forge_strongbox opened](previews/forge_strongbox-opened.gif) |

| [Close](previews/forge_strongbox-close.gif) · 0.9 s · hold | [Hit](previews/forge_strongbox-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![forge_strongbox close](previews/forge_strongbox-close.gif) | ![forge_strongbox hit](previews/forge_strongbox-hit.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Forge Strongbox front](previews/forge_strongbox-front.png) | ![Forge Strongbox back](previews/forge_strongbox-back.png) | ![Forge Strongbox left](previews/forge_strongbox-left.png) |
| Right | Top | Bottom |
| ![Forge Strongbox right](previews/forge_strongbox-right.png) | ![Forge Strongbox top](previews/forge_strongbox-top.png) | ![Forge Strongbox bottom](previews/forge_strongbox-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 64 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Forge Strongbox texture](previews/forge_strongbox-texture.png) | ![Forge Strongbox icon](previews/forge_strongbox-icon.png) |

The editable project contains 53 cubes. Inspect the [geometry](RP/models/entity/forge_strongbox.geo.json), [texture](RP/textures/entity/forge_strongbox.png), [clips](RP/animations/forge_strongbox.animation.json), [controller](RP/animation_controllers/forge_strongbox.json) and [behavior](BP/entities/forge_strongbox.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. Glowing gems and seams use emissive alpha. They do not light nearby blocks. Minecraft import, the interaction, the property sync and controller timing still need a live world test.
