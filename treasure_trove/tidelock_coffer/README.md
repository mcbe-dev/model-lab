# Tidelock Coffer

Salvagers sank it on purpose and marked the spot on the chart inside its lid. The scallop on top keeps the watch. Its colors and motifs come from [Brinebound](../../brinebound/).

| Shut | Open |
|:---:|:---:|
| ![Tidelock Coffer 3d](previews/tidelock_coffer-3d.png) | ![Tidelock Coffer open](previews/tidelock_coffer-reward.png) |

[Standalone add-on](tidelock_coffer.mcaddon) · [Blockbench project](tidelock_coffer.bbmodel) · [Key project](tidelock_coffer_key.bbmodel) · [Treasure Trove](../README.md)

| Part | Content |
| --- | --- |
| Loot | a great conch, a golden goblet, a string of pearls and a sea king's trident |
| Topper | a coral scallop that opens around a glowing pearl |
| Key | Tidelock Key |
| Rig | 147 boxes, 17 bones |
| Collision box | 1 × 1 blocks |

## In the world

Import the add-on, enable the behavior pack and the resource pack together, and turn on cheats for the commands. The packs target Bedrock 1.21.90 or later. Install either the collection or the standalone copies, because both use the same identifiers.

```text
/summon modelling:tidelock_coffer ~ ~ ~
/give @s modelling:tidelock_coffer_key
```

Hold the matching key and use it on the shut chest. The chest takes one key, sets the synced property `modelling:open` and starts an eight-second timer. The key flies into the lock, turns a quarter and clicks. The lid swings back, the topper clears the way and the loot rises out of the hoard. The key stays in the lock until the timer clears the property. Then the loot drops, the key leaves and the lid slams shut with one small rebound. Other items do nothing, and an open chest takes no second key. A hit rattles the chest while it is shut.

The chest stays where it is placed and does not despawn. The chests drop no items. Add a loot table or a script to the `modelling:open` event to hand out a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 12.35 s

![tidelock_coffer full animation reel](previews/tidelock_coffer-all.gif)

idle → unlock → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/tidelock_coffer-idle.gif) · 3.2 s · loop | [Unlock](previews/tidelock_coffer-unlock.gif) · 1.6 s · hold |
|:---:|:---:|
| ![tidelock_coffer idle](previews/tidelock_coffer-idle.gif) | ![tidelock_coffer unlock](previews/tidelock_coffer-unlock.gif) |

| [Open](previews/tidelock_coffer-open.gif) · 1.6 s · hold | [Opened](previews/tidelock_coffer-opened.gif) · 3.2 s · loop |
|:---:|:---:|
| ![tidelock_coffer open](previews/tidelock_coffer-open.gif) | ![tidelock_coffer opened](previews/tidelock_coffer-opened.gif) |

| [Close](previews/tidelock_coffer-close.gif) · 1.2 s · hold | [Hit](previews/tidelock_coffer-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![tidelock_coffer close](previews/tidelock_coffer-close.gif) | ![tidelock_coffer hit](previews/tidelock_coffer-hit.gif) |

<!-- clips:end -->

## Tidelock Key

A copper anchor with a bead of deep water in its crown.

| Inventory icon · 16 × 16 | Model |
|:---:|:---:|
| ![Tidelock Key icon](previews/tidelock_coffer_key-icon.png) | ![Tidelock Key model](previews/tidelock_coffer_key-3d.png) |

| First person | Third person |
|:---:|:---:|
| ![Tidelock Key in first person](previews/tidelock_coffer_key-hold-first.png) | ![Tidelock Key in third person](previews/tidelock_coffer_key-hold-third.png) |

The key opens only the Tidelock Coffer, and each opening uses up one key. It stacks to 16. The model has 14 boxes and measures 11 × 16 × 3 units. An attachable binds its `grip_root` bone to the hand and plays one `hold` pose with a branch for each camera. The previews show that pose against a stand-in forearm, before the game adds its own arm transform. The key in the lock is a copy of the same model.

| Key texture · 64 × 16 |
|:---:|
| ![Tidelock Key texture](previews/tidelock_coffer_key-texture.png) |

[Item](BP/items/tidelock_coffer_key.json) · [Icon](RP/textures/items/tidelock_coffer_key.png) · [Attachable](RP/attachables/tidelock_coffer_key.json) · [Geometry](RP/models/entity/tidelock_coffer_key.geo.json) · [Texture](RP/textures/entity/tidelock_coffer_key.png) · [Hold pose](RP/animations/items/tidelock_coffer_key.animation.json)

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Tidelock Coffer front](previews/tidelock_coffer-front.png) | ![Tidelock Coffer back](previews/tidelock_coffer-back.png) | ![Tidelock Coffer left](previews/tidelock_coffer-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Tidelock Coffer right](previews/tidelock_coffer-right.png) | ![Tidelock Coffer top](previews/tidelock_coffer-top.png) | ![Tidelock Coffer bottom](previews/tidelock_coffer-bottom.png) |

## Texture and icon

| Box UV texture · 128 × 80 | Gallery icon · 32 × 32 |
|:---:|:---:|
| ![Tidelock Coffer texture](previews/tidelock_coffer-texture.png) | ![Tidelock Coffer icon](previews/tidelock_coffer-icon.png) |

[Geometry](RP/models/entity/tidelock_coffer.geo.json) · [Texture](RP/textures/entity/tidelock_coffer.png) · [Clips](RP/animations/tidelock_coffer.animation.json) · [Controller](RP/animation_controllers/tidelock_coffer.json) · [Client entity](RP/entity/tidelock_coffer.entity.json) · [Behavior](BP/entities/tidelock_coffer.json) · [Source module](../chests/tidelock_coffer.mjs)

The icon is a gallery picture. The game shows a spawn egg in two colors.

The previews are offline renders of the exported geometry, textures and clips. The glow is emissive alpha and does not light nearby blocks. The import, the interaction, the held key and the particles still need a test in a live world.
