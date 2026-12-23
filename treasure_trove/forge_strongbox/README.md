# Forge Strongbox

The foundry pays its last shift out of this safe. The wheel turns only when the fire behind it is hot. Its colors and motifs come from [Cinder Foundry](../../cinder_foundry/).

| Shut | Open |
|:---:|:---:|
| ![Forge Strongbox 3d](previews/forge_strongbox-3d.png) | ![Forge Strongbox open](previews/forge_strongbox-reward.png) |

[Standalone add-on](forge_strongbox.mcaddon) · [Blockbench project](forge_strongbox.bbmodel) · [Key project](forge_strongbox_key.bbmodel) · [Treasure Trove](../README.md)

| Part | Content |
| --- | --- |
| Loot | stacked ingots, a gear, a smith's hammer and an ember gem |
| Topper | a caged ember core inside a striped gyro ring |
| Key | Forge Strongbox Key |
| Rig | 131 boxes, 18 bones |
| Collision box | 1 × 1 blocks |

## In the world

Import the add-on, enable the behavior pack and the resource pack together, and turn on cheats for the commands. The packs target Bedrock 1.21.90 or later. Install either the collection or the standalone copies, because both use the same identifiers.

```text
/summon modelling:forge_strongbox ~ ~ ~
/give @s modelling:forge_strongbox_key
```

Hold the matching key and use it on the shut chest. The chest takes one key, sets the synced property `modelling:open` and starts an eight-second timer. The key flies into the lock, turns a quarter and clicks. The lid swings back, the topper clears the way and the loot rises out of the hoard. The key stays in the lock until the timer clears the property. Then the loot drops, the key leaves and the lid slams shut with one small rebound. Other items do nothing, and an open chest takes no second key. A hit rattles the chest while it is shut.

The chest stays where it is placed and does not despawn. The chests drop no items. Add a loot table or a script to the `modelling:open` event to hand out a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 12.35 s

![forge_strongbox full animation reel](previews/forge_strongbox-all.gif)

idle → unlock → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/forge_strongbox-idle.gif) · 3.2 s · loop | [Unlock](previews/forge_strongbox-unlock.gif) · 1.6 s · hold |
|:---:|:---:|
| ![forge_strongbox idle](previews/forge_strongbox-idle.gif) | ![forge_strongbox unlock](previews/forge_strongbox-unlock.gif) |

| [Open](previews/forge_strongbox-open.gif) · 1.6 s · hold | [Opened](previews/forge_strongbox-opened.gif) · 3.2 s · loop |
|:---:|:---:|
| ![forge_strongbox open](previews/forge_strongbox-open.gif) | ![forge_strongbox opened](previews/forge_strongbox-opened.gif) |

| [Close](previews/forge_strongbox-close.gif) · 1.2 s · hold | [Hit](previews/forge_strongbox-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![forge_strongbox close](previews/forge_strongbox-close.gif) | ![forge_strongbox hit](previews/forge_strongbox-hit.gif) |

<!-- clips:end -->

## Forge Strongbox Key

A cast gear with a live coal in its hub.

| Inventory icon · 16 × 16 | Model |
|:---:|:---:|
| ![Forge Strongbox Key icon](previews/forge_strongbox_key-icon.png) | ![Forge Strongbox Key model](previews/forge_strongbox_key-3d.png) |

| First person | Third person |
|:---:|:---:|
| ![Forge Strongbox Key in first person](previews/forge_strongbox_key-hold-first.png) | ![Forge Strongbox Key in third person](previews/forge_strongbox_key-hold-third.png) |

The key opens only the Forge Strongbox, and each opening uses up one key. It stacks to 16. The model has 17 boxes and measures 8 × 15 × 4 units. An attachable binds its `grip_root` bone to the hand and plays one `hold` pose with a branch for each camera. The previews show that pose against a stand-in forearm, before the game adds its own arm transform. The key in the lock is a copy of the same model.

| Key texture · 64 × 16 |
|:---:|
| ![Forge Strongbox Key texture](previews/forge_strongbox_key-texture.png) |

[Item](BP/items/forge_strongbox_key.json) · [Icon](RP/textures/items/forge_strongbox_key.png) · [Attachable](RP/attachables/forge_strongbox_key.json) · [Geometry](RP/models/entity/forge_strongbox_key.geo.json) · [Texture](RP/textures/entity/forge_strongbox_key.png) · [Hold pose](RP/animations/items/forge_strongbox_key.animation.json)

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Forge Strongbox front](previews/forge_strongbox-front.png) | ![Forge Strongbox back](previews/forge_strongbox-back.png) | ![Forge Strongbox left](previews/forge_strongbox-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Forge Strongbox right](previews/forge_strongbox-right.png) | ![Forge Strongbox top](previews/forge_strongbox-top.png) | ![Forge Strongbox bottom](previews/forge_strongbox-bottom.png) |

## Texture and icon

| Box UV texture · 128 × 96 | Gallery icon · 32 × 32 |
|:---:|:---:|
| ![Forge Strongbox texture](previews/forge_strongbox-texture.png) | ![Forge Strongbox icon](previews/forge_strongbox-icon.png) |

[Geometry](RP/models/entity/forge_strongbox.geo.json) · [Texture](RP/textures/entity/forge_strongbox.png) · [Clips](RP/animations/forge_strongbox.animation.json) · [Controller](RP/animation_controllers/forge_strongbox.json) · [Client entity](RP/entity/forge_strongbox.entity.json) · [Behavior](BP/entities/forge_strongbox.json) · [Source module](../chests/forge_strongbox.mjs)

The icon is a gallery picture. The game shows a spawn egg in two colors.

The previews are offline renders of the exported geometry, textures and clips. The glow is emissive alpha and does not light nearby blocks. The import, the interaction, the held key and the particles still need a test in a live world.
