# Coral Ledge

A half block of reef stone crusted with barnacles. Rose coral, a sea fan and a yellow tube sponge grow on top.

![Coral Ledge 3d](previews/coral_ledge-3d.png)

[Brinebound](../README.md) · [Standalone add-on](coral_ledge.mcaddon) · [Blockbench project](coral_ledge.bbmodel) · [PNG icon](coral_ledge.png)

## In the world

Enable both packs and run `/give @s modelling:coral_ledge`. The model has 15 cubes in one bone. The block emits no light. Its collision box is 16 × 8 × 16 pixels and the selection box also covers the coral. It keeps one fixed orientation.

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Coral Ledge front](previews/coral_ledge-front.png) | ![Coral Ledge back](previews/coral_ledge-back.png) | ![Coral Ledge left](previews/coral_ledge-left.png) |
| Right | Top | Bottom |
| ![Coral Ledge right](previews/coral_ledge-right.png) | ![Coral Ledge top](previews/coral_ledge-top.png) | ![Coral Ledge bottom](previews/coral_ledge-bottom.png) |

## Surface and silhouette

| Box UV · 64 × 64 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Coral Ledge texture](previews/coral_ledge-texture.png) | ![Coral Ledge icon](previews/coral_ledge-icon.png) |

Inspect the [geometry](RP/models/blocks/coral_ledge.geo.json), [texture](RP/textures/blocks/coral_ledge.png) and [behavior](BP/blocks/coral_ledge.json). The block uses the terrain atlas and the opaque render method. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
