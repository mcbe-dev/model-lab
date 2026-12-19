# Gloom Nectar

Glowing nectar that Gloom Moths sip from Duskcap gills, stoppered in a basalt vial.

![Gloom Nectar icon](previews/gloom_nectar-icon.png)

[Individual add-on](gloom_nectar.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

## Use

Drink. Restores 2 hunger points and can be drunk at any time.

The item uses vanilla components only: `minecraft:icon`, `minecraft:display_name`, `minecraft:max_stack_size` (16), `minecraft:food` (nutrition 2, saturation modifier 0.3, can always be eaten), `minecraft:use_animation` (drink) and `minecraft:use_modifiers` (1.6 seconds). It is listed in the Equipment tab of the creative inventory. It has no recipe, loot table or script, so get it with a command.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/give @s modelling:gloom_nectar
```

## Icon

The 16×16 icon is drawn at native resolution in the Watcher palette with a one-texel basalt outline. The preview above enlarges it 16 times with nearest-neighbor sampling over a checkerboard.

Source generation is shared across [Void Hollow](../). Preserve manual edits before running the generator. In-game appearance and behavior remain unverified.
