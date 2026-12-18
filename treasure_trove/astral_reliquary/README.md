# Astral Reliquary

A brass reliquary from the celestial archive. An orrery turns above the lid and blue starlight rises from the vault when the clock face unlocks. Styled after [Meridian Vault](../../meridian_vault/).

![Astral Reliquary 3d](previews/astral_reliquary-3d.png)

[Treasure Trove](../README.md) · [Standalone add-on](astral_reliquary.mcaddon) · [Blockbench project](astral_reliquary.bbmodel) · [PNG icon](astral_reliquary.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:astral_reliquary ~ ~ ~
```

The collision box measures 1 block across and 1 block high. The chest does not move or despawn. Interact with a closed chest to open it. The behavior pack sets the synced `modelling:open` property and starts an eight-second timer. The client controller plays `shake`, `open` and the looping `opened` pose, then `close` when the timer clears the property. Interaction is ignored while the chest is open. Damage plays `hit` from the closed idle state. The chests drop nothing. Add a loot table or script to the `modelling:open` event to grant a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 9 s

![astral_reliquary full animation reel](previews/astral_reliquary-all.gif)

idle → shake → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/astral_reliquary-idle.gif) · 2.4 s · loop | [Shake](previews/astral_reliquary-shake.gif) · 0.8 s · hold |
|:---:|:---:|
| ![astral_reliquary idle](previews/astral_reliquary-idle.gif) | ![astral_reliquary shake](previews/astral_reliquary-shake.gif) |

| [Open](previews/astral_reliquary-open.gif) · 1.4 s · hold | [Opened](previews/astral_reliquary-opened.gif) · 2 s · loop |
|:---:|:---:|
| ![astral_reliquary open](previews/astral_reliquary-open.gif) | ![astral_reliquary opened](previews/astral_reliquary-opened.gif) |

| [Close](previews/astral_reliquary-close.gif) · 0.9 s · hold | [Hit](previews/astral_reliquary-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![astral_reliquary close](previews/astral_reliquary-close.gif) | ![astral_reliquary hit](previews/astral_reliquary-hit.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Astral Reliquary front](previews/astral_reliquary-front.png) | ![Astral Reliquary back](previews/astral_reliquary-back.png) | ![Astral Reliquary left](previews/astral_reliquary-left.png) |
| Right | Top | Bottom |
| ![Astral Reliquary right](previews/astral_reliquary-right.png) | ![Astral Reliquary top](previews/astral_reliquary-top.png) | ![Astral Reliquary bottom](previews/astral_reliquary-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 128 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Astral Reliquary texture](previews/astral_reliquary-texture.png) | ![Astral Reliquary icon](previews/astral_reliquary-icon.png) |

The editable project contains 76 cubes. Inspect the [geometry](RP/models/entity/astral_reliquary.geo.json), [texture](RP/textures/entity/astral_reliquary.png), [clips](RP/animations/astral_reliquary.animation.json), [controller](RP/animation_controllers/astral_reliquary.json) and [behavior](BP/entities/astral_reliquary.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. Glowing gems and seams use emissive alpha. They do not light nearby blocks. Minecraft import, the interaction, the property sync and controller timing still need a live world test.
