---
name: bedrock-paint
description: Design Minecraft pixel-art palettes, inventory icons, tileable surfaces, alpha masks and PBR texture sets for Bedrock.
---

# Pixel art and material authoring

## Paint in passes

1. Mark the parts that must read at native resolution. Sketch filled clusters for the silhouette, major shadow and focal highlight. Temporarily collapse the image to three values. Separate any two parts that merge unintentionally by adjusting value or negative space.
2. Establish a shared shadow and a short color ramp per material. For brass, place a narrow warm highlight beside a darker reflection. For matte stone, group changes into wider irregular planes. Reserve near-white pixels for the brightest accent. Test under game shading before baking a strong directional shadow into every face.
3. Follow the form with connected pixel clusters. Break parallel staircases where a highlight traces the entire outline. Remove isolated pixels unless they describe a deliberate spark, rivet or chip. Limit dithering to transitions that survive reduction.
4. For a repeating block, wrap the canvas by half its width and height, repair the new center seams, undo the offset and inspect a 3×3 repeat. Look for obvious stripes, crosses and repeating bright spots. Verify corners on adjacent cubes and the top-to-side transition.
5. Use a one-pixel pencil, hard selections and nearest-neighbor transforms. Extend edge colors into padding where filtering causes halos. Check the alpha plane separately and keep a layered master before flattening exports.

## Inventory icon

At 16×16, mark the widest row and the narrowest opening first. Draw a separate silhouette. For a lantern, open the handle, widen the lens highlight and simplify four visible posts to the few edge strokes that explain the shape. Inspect at 1× against pale, dark and busy backgrounds. Check the selected hotbar slot as well as the inventory. Enlarge the final preview by an integer factor with no smoothing.

## Material experiment

Start with the color PNG alone. For hard cutouts compare alpha 0 and 255. Test a translucent shell separately from its opaque contents and orbit it to expose sorting errors. For emission, evaluate a small alpha ramp on the exact material in use. Treat visible glow, reflected highlights and illumination of nearby blocks as separate observations.

For a supported PBR surface, place this example in `brass.texture_set.json` beside `brass.png`, `brass_mer.png` and `brass_normal.png`.

```json
{
  "format_version": "1.16.100",
  "minecraft:texture_set": {
    "color": "brass",
    "metalness_emissive_roughness": "brass_mer",
    "normal": "brass_normal"
  }
}
```

Match map dimensions, UV orientation and frame order. Start with a flat normal and a neutral rough dielectric. For a diagnostic MER strip use RGB (0,0,255), (255,0,255), (0,255,255) and (0,0,0). Compare each against the first under fixed lighting to isolate metalness, emission and roughness. Use a heightmap instead of a normal map when painting scalar relief. Where supported, MERS adds subsurface scattering in alpha. Keep its alpha independent of color opacity and use only one packed material map.

Test default graphics, Vibrant Visuals and ray tracing separately where available. Record platform, pack capabilities and surface type. A successful block test does not establish support for armor trims or held entities. Preserve a readable base color if the extra maps are ignored.
