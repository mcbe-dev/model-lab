# Duskcap Skewer

Three Duskcap slices roasted on an ivory pick until the gills stop glowing.

![Duskcap Skewer icon](previews/duskcap_skewer-icon.png)

[Individual add-on](duskcap_skewer.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

## Use

Food. Restores 6 hunger points (3 shanks).

The item uses vanilla components only: `minecraft:icon`, `minecraft:display_name`, `minecraft:max_stack_size` (16), `minecraft:food` (nutrition 6, saturation modifier 0.6), `minecraft:use_animation` (eat) and `minecraft:use_modifiers` (1.6 seconds). It is listed in the Equipment tab of the creative inventory. It has no recipe, loot table or script, so get it with a command.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/give @s modelling:duskcap_skewer
```

## Icon

The 16×16 icon is drawn at native resolution in the Watcher palette with a one-texel basalt outline. The preview above enlarges it 16 times with nearest-neighbor sampling over a checkerboard.

Source generation is shared across [Void Hollow](../). Preserve manual edits before running the generator. In-game appearance and behavior remain unverified.
