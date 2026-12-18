# Airmail Strongbox

A postal strongbox for sky couriers. Airmail stripes run around the lid, feathered wings beat at its sides, a propeller beacon spins up and letters fly out around a bottled bolt. Styled after [Stormpost Quay](../../stormpost_quay/).

![Airmail Strongbox 3d](previews/airmail_strongbox-3d.png)

[Treasure Trove](../README.md) · [Standalone add-on](airmail_strongbox.mcaddon) · [Blockbench project](airmail_strongbox.bbmodel) · [PNG icon](airmail_strongbox.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:airmail_strongbox ~ ~ ~
```

The collision box measures 1 block across and 1 block high. The chest does not move or despawn. Interact with a closed chest to open it. The behavior pack sets the synced `modelling:open` property and starts an eight-second timer. The client controller plays `shake`, `open` and the looping `opened` pose, then `close` when the timer clears the property. Interaction is ignored while the chest is open. Damage plays `hit` from the closed idle state. The chests drop nothing. Add a loot table or script to the `modelling:open` event to grant a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 9 s

![airmail_strongbox full animation reel](previews/airmail_strongbox-all.gif)

idle → shake → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/airmail_strongbox-idle.gif) · 2.4 s · loop | [Shake](previews/airmail_strongbox-shake.gif) · 0.8 s · hold |
|:---:|:---:|
| ![airmail_strongbox idle](previews/airmail_strongbox-idle.gif) | ![airmail_strongbox shake](previews/airmail_strongbox-shake.gif) |

| [Open](previews/airmail_strongbox-open.gif) · 1.4 s · hold | [Opened](previews/airmail_strongbox-opened.gif) · 2 s · loop |
|:---:|:---:|
| ![airmail_strongbox open](previews/airmail_strongbox-open.gif) | ![airmail_strongbox opened](previews/airmail_strongbox-opened.gif) |

| [Close](previews/airmail_strongbox-close.gif) · 0.9 s · hold | [Hit](previews/airmail_strongbox-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![airmail_strongbox close](previews/airmail_strongbox-close.gif) | ![airmail_strongbox hit](previews/airmail_strongbox-hit.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Airmail Strongbox front](previews/airmail_strongbox-front.png) | ![Airmail Strongbox back](previews/airmail_strongbox-back.png) | ![Airmail Strongbox left](previews/airmail_strongbox-left.png) |
| Right | Top | Bottom |
| ![Airmail Strongbox right](previews/airmail_strongbox-right.png) | ![Airmail Strongbox top](previews/airmail_strongbox-top.png) | ![Airmail Strongbox bottom](previews/airmail_strongbox-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 128 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Airmail Strongbox texture](previews/airmail_strongbox-texture.png) | ![Airmail Strongbox icon](previews/airmail_strongbox-icon.png) |

The editable project contains 59 cubes. Inspect the [geometry](RP/models/entity/airmail_strongbox.geo.json), [texture](RP/textures/entity/airmail_strongbox.png), [clips](RP/animations/airmail_strongbox.animation.json), [controller](RP/animation_controllers/airmail_strongbox.json) and [behavior](BP/entities/airmail_strongbox.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. Glowing gems and seams use emissive alpha. They do not light nearby blocks. Minecraft import, the interaction, the property sync and controller timing still need a live world test.
