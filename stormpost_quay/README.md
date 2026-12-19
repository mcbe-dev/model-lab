# Stormpost Quay

![Eleven couriers around a wooden landing beneath an airship whale](previews/stormpost_quay.png)

| Name | Static image | Full animation GIF |
| --- | :---: | :---: |
| [Dirigible Whale](dirigible_whale/) | ![Dirigible Whale](dirigible_whale/previews/dirigible_whale-3d.png) | ![Dirigible Whale full animation](dirigible_whale/previews/dirigible_whale-all.gif) |
| [Courier Stork](courier_stork/) | ![Courier Stork](courier_stork/previews/courier_stork-3d.png) | ![Courier Stork full animation](courier_stork/previews/courier_stork-all.gif) |
| [Thunder Ram](thunder_ram/) | ![Thunder Ram](thunder_ram/previews/thunder_ram-3d.png) | ![Thunder Ram full animation](thunder_ram/previews/thunder_ram-all.gif) |
| [Copilot Corgi](copilot_corgi/) | ![Copilot Corgi](copilot_corgi/previews/copilot_corgi-3d.png) | ![Copilot Corgi full animation](copilot_corgi/previews/copilot_corgi-all.gif) |
| [Postbox Strider](postbox_strider/) | ![Postbox Strider](postbox_strider/previews/postbox_strider-3d.png) | ![Postbox Strider full animation](postbox_strider/previews/postbox_strider-all.gif) |
| [Parcel Mouse](parcel_mouse/) | ![Parcel Mouse](parcel_mouse/previews/parcel_mouse-3d.png) | ![Parcel Mouse full animation](parcel_mouse/previews/parcel_mouse-all.gif) |
| [Letter Wren](letter_wren/) | ![Letter Wren](letter_wren/previews/letter_wren-3d.png) | ![Letter Wren full animation](letter_wren/previews/letter_wren-all.gif) |
| [Tempest Ray](tempest_ray/) | ![Tempest Ray](tempest_ray/previews/tempest_ray-3d.png) | ![Tempest Ray full animation](tempest_ray/previews/tempest_ray-all.gif) |
| [Balloon Octopus](balloon_octopus/) | ![Balloon Octopus](balloon_octopus/previews/balloon_octopus-3d.png) | ![Balloon Octopus full animation](balloon_octopus/previews/balloon_octopus-all.gif) |
| [Beacon Tortoise](beacon_tortoise/) | ![Beacon Tortoise](beacon_tortoise/previews/beacon_tortoise-3d.png) | ![Beacon Tortoise full animation](beacon_tortoise/previews/beacon_tortoise-all.gif) |
| [Dynamo Beetle](dynamo_beetle/) | ![Dynamo Beetle](dynamo_beetle/previews/dynamo_beetle-3d.png) | ![Dynamo Beetle full animation](dynamo_beetle/previews/dynamo_beetle-all.gif) |
| [Storm Crate](storm_crate/) | ![Storm Crate](storm_crate/previews/storm_crate-3d.png) | ![Storm Crate](storm_crate/previews/storm_crate-3d.png) |
| [Airmail Parcel](airmail_parcel/) | ![Airmail Parcel](airmail_parcel/previews/airmail_parcel-3d.png) | ![Airmail Parcel](airmail_parcel/previews/airmail_parcel-3d.png) |
| [Letter Stack](letter_stack/) | ![Letter Stack](letter_stack/previews/letter_stack-3d.png) | ![Letter Stack](letter_stack/previews/letter_stack-3d.png) |
| [Quay Deck](quay_deck/) | ![Quay Deck](quay_deck/previews/quay_deck-3d.png) | ![Quay Deck](quay_deck/previews/quay_deck-3d.png) |
| [Quay Railing](quay_railing/) | ![Quay Railing](quay_railing/previews/quay_railing-3d.png) | ![Quay Railing](quay_railing/previews/quay_railing-3d.png) |
| [Mooring Post](mooring_post/) | ![Mooring Post](mooring_post/previews/mooring_post-3d.png) | ![Mooring Post](mooring_post/previews/mooring_post-3d.png) |
| [Storm Lantern](storm_lantern/) | ![Storm Lantern](storm_lantern/previews/storm_lantern-3d.png) | ![Storm Lantern](storm_lantern/previews/storm_lantern-3d.png) |
| [Windsock](windsock/) | ![Windsock](windsock/previews/windsock-3d.png) | ![Windsock](windsock/previews/windsock-3d.png) |

[Download all nineteen members](stormpost_quay.mcaddon) · [Art guide](GUIDE.md) · [All collections](../README.md)

The quay is a wooden landing above the clouds where the sky mail changes hands. A whale with two propellers brings the heavy cargo at dawn. A stork takes the doorsteps, a mouse takes the mouse holes, and a wren made from an express letter crosses to the far islands. A ray brings the overnight bags in ahead of the weather, and an octopus under a striped balloon sorts them with all eight arms.

The lamps run on lightning. A ram brings it down in its fleece, and a beetle with a dynamo under its shell keeps the current steady. On foggy nights a tortoise walks the lighthouse to the edge of the landing. The corgi has a pilot's licence. Nobody has asked to see it.

## Playing in Bedrock

Import the combined add-on and enable its behavior and resource packs together. Each member also has a standalone download. Choose one installation per member to avoid duplicate identifiers. The manifests target Bedrock 1.21.90 or later. Use the commands below in a world with cheats enabled.

```text
/summon modelling:dirigible_whale ~ ~ ~
/summon modelling:courier_stork ~ ~ ~
/summon modelling:thunder_ram ~ ~ ~
/summon modelling:copilot_corgi ~ ~ ~
/summon modelling:postbox_strider ~ ~ ~
/summon modelling:parcel_mouse ~ ~ ~
/summon modelling:letter_wren ~ ~ ~
/summon modelling:tempest_ray ~ ~ ~
/summon modelling:balloon_octopus ~ ~ ~
/summon modelling:beacon_tortoise ~ ~ ~
/summon modelling:dynamo_beetle ~ ~ ~
/give @s modelling:storm_crate
/give @s modelling:airmail_parcel
/give @s modelling:letter_stack
/give @s modelling:quay_deck
/give @s modelling:quay_railing
/give @s modelling:mooring_post
/give @s modelling:storm_lantern
/give @s modelling:windsock
```

All eleven creatures are passive. The floating creatures move with ground navigation. Each one performs its signature gesture every twelve seconds while it rests. The attack clips of Dirigible Whale, Thunder Ram, Tempest Ray, Balloon Octopus, Beacon Tortoise and Dynamo Beetle are animation studies. They run on command and deal no damage.

```text
/event entity @e[type=modelling:dirigible_whale,c=1] modelling:ram
/event entity @e[type=modelling:dirigible_whale,c=1] modelling:slap
/event entity @e[type=modelling:thunder_ram,c=1] modelling:charge
/event entity @e[type=modelling:tempest_ray,c=1] modelling:dive
/event entity @e[type=modelling:balloon_octopus,c=1] modelling:whirl
/event entity @e[type=modelling:beacon_tortoise,c=1] modelling:stomp
/event entity @e[type=modelling:dynamo_beetle,c=1] modelling:gore
/event entity @e[type=modelling:courier_stork,c=1] modelling:death
```

Every creature accepts the `modelling:death` event, which plays the full death clip and then removes the entity. A fatal hit raises the same event instead of killing the creature, so a natural kill also plays the full clip, ending at rest on the floor, without the vanilla sideways tip and red flash. While dying the creature ignores further damage, stops wandering and keeps its facing.

## Building with the blocks

Lay [Quay Deck](quay_deck/) for the landing and line its edge with [Quay Railing](quay_railing/). Stack [Mooring Posts](mooring_post/) and finish them with a [Windsock](windsock/). Pile [Storm Crates](storm_crate/), [Airmail Parcels](airmail_parcel/) and [Letter Stacks](letter_stack/) between the couriers and mark the corners with [Storm Lanterns](storm_lantern/). The railing, the windsock and the cargo turn with the direction the player faces when placing them. The clouds in the concept scene are preview scenery.

## Source and checks

Run `npm ci` at the repository root. Run `npm run build` and `npm test` here with Node 24. The build replaces generated projects, exports and previews. Save manual edits separately. Run `node check-textures.mjs`, `node _motion/reels.mjs --check` and `node check-docs.mjs` from the repository root.

The tests compare every export with its archive, check UV islands and emission, and sample each clip at 20 fps for ground contact and visible bounds. They also check that moving parts stay clear of each other and that the lights go out on death. Live gameplay, material brightness and collision behavior remain unverified.
