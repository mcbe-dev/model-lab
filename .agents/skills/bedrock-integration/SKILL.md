---
name: bedrock-integration
description: Wire Bedrock behavior and resource packs for custom blocks, items, attachables, armor, display entities and render variants.
---

# Pack integration

Choose a rendering path for each view. One product can require several paths.

| Goal | Connection | First test |
| --- | --- | --- |
| Inventory sprite | BP item icon key → RP textures/item_texture.json → PNG | Give the item and inspect the hotbar. |
| Held object | Item ID → RP attachable → bound geometry and pose | Compare both hands and camera perspectives. |
| Wearable | Equippable slot → attachable → matching body bones | Look up, crouch and swing to check clipping. |
| World display | BP entity ID → RP client entity → render controller | Summon and walk around the model. |
| Placed block | BP block geometry and materials → RP block model and terrain atlas | Place isolated and adjacent copies. |
| Block-shaped inventory item | Block item → block geometry display transforms | Inspect GUI, ground, frame and both hands independently. |

## Start with a resolvable pack

Use separate manifests. Give each header and module a unique UUID. Use data for the BP module and resources for the RP module. If the BP depends on the RP, copy the RP header UUID and version into the BP dependency. Select a minimum engine version that supports the chosen components and record experimental toggles. Keep namespace IDs stable. Use lower-case paths relative to RP without PNG extensions in texture references.

For an entity, put the server definition in BP/entities and the client definition in RP/entity. Match their identifiers exactly. Enable summoning on a test entity. Start with a single default texture, material and geometry. Use a solid diagnostic color before testing alpha, lighting or variants.

## Bind a held object

Match the item and attachable IDs. Start with a single top-level bone using geometry format 1.16.0 or later. Put the prop bones beneath it. This fragment belongs in the bones array.

```json
{"name":"grip_root","pivot":[0,0,0],"binding":"q.item_slot_to_bone_name(c.item_slot)"}
```

Register the pose animation in the attachable’s animations dictionary and call the alias from scripts.animate. Start with no displacement. Add one translation axis at a time, then rotation, then scale. Branch on c.is_first_person for the camera-specific offsets. Check default and enchanted materials when using controller.render.item_default. For armor that bends with limbs, map moving sections to the corresponding body bones and test pivots separately.

## Place a custom block

Export block geometry to RP/models/blocks. Use a terrain atlas key, such as studio_panel, pointing to textures/blocks/panel. These are example BP block components.

```json
{
  "minecraft:geometry": "geometry.studio.panel",
  "minecraft:material_instances": {
    "*": {"texture":"studio_panel","render_method":"opaque"}
  }
}
```

Check face-specific material names against the geometry. Use a cutout material for holes and test translucency from both sides. Test selection and collision boxes separately. If a face disappears only beside another block, inspect neighbor culling before changing UVs.

To replace a block item, give the custom item and block the same identifier. In the item's components, set `"minecraft:block_placer": {"block":"studio:panel","replace_block_item":true}`. Omit the flat icon for this test. Placing the block is part of this design. Keep a regular item when that behavior would be inappropriate.

For block-shaped items, put this fragment alongside description and bones in the geometry entry. Adjust one context at a time. The example uses a smaller GUI scale to expose clipping.

```json
{"item_display_transforms":{"gui":{"rotation":[30,45,0],"translation":[0,0,0],"scale":[0.5,0.5,0.5],"fit_to_frame":false}}}
```

The wiki recorded working transforms on Windows 1.26.65. Test the intended build and toggles. Do not infer GUI support from an attachable preview or assume that missing contexts inherit the GUI values.

## Switch visual variants

Define material, geometry and texture aliases in the client description. Register the controller ID in render_controllers. This example assumes an entity with variant values 0 and 1, texture aliases dry and wet and default aliases for material and geometry.

```json
{
  "format_version":"1.8.0",
  "render_controllers":{
    "controller.render.studio.panel":{
      "arrays":{"textures":{"Array.skins":["Texture.dry","Texture.wet"]}},
      "geometry":"Geometry.default",
      "materials":[{"*":"Material.default"}],
      "textures":["Array.skins[math.clamp(q.variant, 0, 1)]"]
    }
  }
}
```

Force each index separately before enabling the query. If both work but switching fails, inspect the entity's variant source and client visibility. For missing textures, compare atlas key, alias and path character by character. For a missing model, work back from the controller ID through the geometry alias to the exported identifier. Fix the first content log error and reload the relevant packs before retesting.
