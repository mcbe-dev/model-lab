# Airmail Strongbox

It flies the registered mail through every storm. Break the wax with the right key and it spreads its wings for you. Its colors and motifs come from [Stormpost Quay](../../stormpost_quay/).

| Shut | Open |
|:---:|:---:|
| ![Airmail Strongbox 3d](previews/airmail_strongbox-3d.png) | ![Airmail Strongbox open](previews/airmail_strongbox-reward.png) |

[Standalone add-on](airmail_strongbox.mcaddon) · [Blockbench project](airmail_strongbox.bbmodel) · [Key project](airmail_strongbox_key.bbmodel) · [Treasure Trove](../README.md)

| Part | Content |
| --- | --- |
| Loot | wax-sealed letters, a parcel in red twine, a brass compass and a pilot's medal |
| Topper | a caged amber beacon under a striped propeller |
| Key | Airmail Key |
| Rig | 120 boxes, 18 bones |
| Collision box | 1 × 1 blocks |

## In the world

Import the add-on, enable the behavior pack and the resource pack together, and turn on cheats for the commands. The packs target Bedrock 1.21.90 or later. Install either the collection or the standalone copies, because both use the same identifiers.

```text
/summon modelling:airmail_strongbox ~ ~ ~
/give @s modelling:airmail_strongbox_key
```

Hold the matching key and use it on the shut chest. The chest takes one key, sets the synced property `modelling:open` and starts an eight-second timer. The key flies into the lock, turns a quarter and clicks. The lid swings back, the topper clears the way and the loot rises out of the hoard. The key stays in the lock until the timer clears the property. Then the loot drops, the key leaves and the lid slams shut with one small rebound. Other items do nothing, and an open chest takes no second key. A hit rattles the chest while it is shut.

The chest stays where it is placed and does not despawn. The chests drop no items. Add a loot table or a script to the `modelling:open` event to hand out a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 12.35 s

![airmail_strongbox full animation reel](previews/airmail_strongbox-all.gif)

idle → unlock → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/airmail_strongbox-idle.gif) · 3.2 s · loop | [Unlock](previews/airmail_strongbox-unlock.gif) · 1.6 s · hold |
|:---:|:---:|
| ![airmail_strongbox idle](previews/airmail_strongbox-idle.gif) | ![airmail_strongbox unlock](previews/airmail_strongbox-unlock.gif) |

| [Open](previews/airmail_strongbox-open.gif) · 1.6 s · hold | [Opened](previews/airmail_strongbox-opened.gif) · 3.2 s · loop |
|:---:|:---:|
| ![airmail_strongbox open](previews/airmail_strongbox-open.gif) | ![airmail_strongbox opened](previews/airmail_strongbox-opened.gif) |

| [Close](previews/airmail_strongbox-close.gif) · 1.2 s · hold | [Hit](previews/airmail_strongbox-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![airmail_strongbox close](previews/airmail_strongbox-close.gif) | ![airmail_strongbox hit](previews/airmail_strongbox-hit.gif) |

<!-- clips:end -->

## Airmail Key

Brass wings around a seal of red wax.

| Inventory icon · 16 × 16 | Model |
|:---:|:---:|
| ![Airmail Key icon](previews/airmail_strongbox_key-icon.png) | ![Airmail Key model](previews/airmail_strongbox_key-3d.png) |

| First person | Third person |
|:---:|:---:|
| ![Airmail Key in first person](previews/airmail_strongbox_key-hold-first.png) | ![Airmail Key in third person](previews/airmail_strongbox_key-hold-third.png) |

The key opens only the Airmail Strongbox, and each opening uses up one key. It stacks to 16. The model has 21 boxes and measures 13 × 15 × 3 units. An attachable binds its `grip_root` bone to the hand and plays one `hold` pose with a branch for each camera. The previews show that pose against a stand-in forearm, before the game adds its own arm transform. The key in the lock is a copy of the same model.

| Key texture · 64 × 16 |
|:---:|
| ![Airmail Key texture](previews/airmail_strongbox_key-texture.png) |

[Item](BP/items/airmail_strongbox_key.json) · [Icon](RP/textures/items/airmail_strongbox_key.png) · [Attachable](RP/attachables/airmail_strongbox_key.json) · [Geometry](RP/models/entity/airmail_strongbox_key.geo.json) · [Texture](RP/textures/entity/airmail_strongbox_key.png) · [Hold pose](RP/animations/items/airmail_strongbox_key.animation.json)

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Airmail Strongbox front](previews/airmail_strongbox-front.png) | ![Airmail Strongbox back](previews/airmail_strongbox-back.png) | ![Airmail Strongbox left](previews/airmail_strongbox-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Airmail Strongbox right](previews/airmail_strongbox-right.png) | ![Airmail Strongbox top](previews/airmail_strongbox-top.png) | ![Airmail Strongbox bottom](previews/airmail_strongbox-bottom.png) |

## Texture and icon

| Box UV texture · 128 × 96 | Gallery icon · 32 × 32 |
|:---:|:---:|
| ![Airmail Strongbox texture](previews/airmail_strongbox-texture.png) | ![Airmail Strongbox icon](previews/airmail_strongbox-icon.png) |

[Geometry](RP/models/entity/airmail_strongbox.geo.json) · [Texture](RP/textures/entity/airmail_strongbox.png) · [Clips](RP/animations/airmail_strongbox.animation.json) · [Controller](RP/animation_controllers/airmail_strongbox.json) · [Client entity](RP/entity/airmail_strongbox.entity.json) · [Behavior](BP/entities/airmail_strongbox.json) · [Source module](../chests/airmail_strongbox.mjs)

The icon is a gallery picture. The game shows a spawn egg in two colors.

The previews are offline renders of the exported geometry, textures and clips. The glow is emissive alpha and does not light nearby blocks. The import, the interaction, the held key and the particles still need a test in a live world.
