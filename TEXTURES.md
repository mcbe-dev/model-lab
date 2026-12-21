# Texture guide

## Canvas and UV layout

| Asset | Tide Lantern settings | When adapting the design |
| --- | --- | --- |
| Icon | Transparent 16×16 PNG | Simplify the silhouette so the handle and opening remain legible. Shrinking the UV sheet mixes unrelated faces. |
| Model | 64×64 RGBA PNG, one pixel per model unit | Enlarge the canvas and rearrange UVs when space runs out. Increase pixel density consistently across parts. |
| Optional maps | Same UV layout as the base color | Finalize the base colors before painting material masks at matching coordinates. |

1. Separate rotating parts and finalize dimensions in Edit mode. Use Box UV for cuboids or per-face UV for independent face sizes and orientations. Check text and asymmetric motifs for mirroring.
2. For a new model, choose **Textures → Create Texture** and arrange the template in the UV editor. Rearrange existing artwork on a copy. Overlap faces only when they share a pattern. Leave padding between islands and keep connected faces within a box together.
3. Paint temporary orientation marks and inspect the front, back, top and bottom. Use a small grid to spot inconsistent pixel density. If colors bleed across edges, increase island spacing and test extending nearby colors into the padding.

### Tide Lantern Box UV map

The top-left corner is (0, 0). For an axis-aligned box of width W, height H and depth D, the layout spans 2(W+D) pixels horizontally and H+D vertically. The first D rows contain the top and bottom. The four sides sit below them.

| Part | UV origin | Layout size |
| --- | --- | --- |
| Base / upper rim | (0,0) / (0,11) | 32×10 each |
| Cap | (0,22) | 24×7 |
| Lens | (34,0) | 24×13 |
| Four posts | (34,15), (39,15), (44,15), (49,15) | 4×8 each |
| Handle arms / crossbar | (0,31), (6,31) / (12,31) | Two 4×3 arms / 10×2 bar |

## Material review

Read each visible face at native resolution, then check its silhouette and material at the size of the in-game model. Group highlights along the light-facing edge. Place a dark recess above a short reflected edge on chipped stone. Break long cloth bands with folds and staggered shadows. Keep bone tips light and shade the root where it meets the shell. Preserve quiet areas around eyes and lettering.

The Void Hollow creatures and blocks share the [Watcher palette](void_hollow/void_watcher/palette.mjs). Their [surface patterns](void_hollow/surface.mjs) keep the stone, ivory and violet highlights consistent. Center a stepped diamond on large obsidian panels and keep small joints to a rim and shadow. Give the eye one connected highlight. Compare the front, back and side renders under the same lighting.

Run `node check-textures.mjs` after installing the dependencies in [GitHub Octocat](etc/github_octocat/). The check flags visible Box UV faces of at least 16 texels painted with a single opaque color. Review the material before editing. Intentional flat surfaces can remain simple. Scattered noise does not establish a material.

## Painting and export

- Use a 1 px pencil in Paint mode. Start with large color shapes, then add contact shadows, edge highlights and scattered scratches. Bright centers make faces look rounded. Use short highlights for metal and reserve the bright core for the lens.
- Draw the icon silhouette first. Check the main light and dark shapes at native size. Inspect thin lines and translucent edges against light and dark backgrounds. Use nearest-neighbor scaling.
- Preserve working layers and export PNGs with alpha. Use lowercase filenames and omit extensions in resource pack texture references. The geometry’s `texture_width` and `texture_height` define the UV coordinate space. They match the PNG dimensions in this example.
- Reference icons in `item_texture.json` and model textures in the client entity and attachable. Blocks use `terrain_texture.json`. Terrain mipmap changes can affect other blocks. For a moving lens, consider animating a bone or swapping textures through a render controller. Verify support before using a block flipbook on an icon.

### Tide Lantern palette

| Surface | Colors from shadow to highlight |
| --- | --- |
| Brass | `#392934` → `#885038` → `#D99A54` → `#F8C977` |
| Cap | `#203444` → `#527575` |
| Lens | `#10535C` → `#31C0AB` → `#CAFFDA` → `#FFFFD7` |
| Icon outline | `#23202C` |

The [Blockbench style guide](https://blockbench.net/wiki/guides/minecraft-style-guide/) informed pixel placement and banding control. Darken both ends of each post where the rims shade them. Group the middle highlights into longer strokes. Shift the bright lens core downward and taper its upper edge unevenly. Widen the core in the icon to keep it visible at 16 pixels.

## Transparency and emission

| Goal | Approach |
| --- | --- |
| Solid surface or cutout | Start with `entity_alphatest`. Compare alpha 0 for holes and 255 for solid pixels. |
| Glass with a visible interior | Test a blending material separately. Put the glass on its own bone and check face sorting and missing interior faces. |
| Detail visible in darkness | The wiki’s `entity_emissive_alpha` example interprets low nonzero alpha as emission strength. On a copy, test the lens at 10–20% opacity against fully transparent and opaque samples. Test gloss separately. |
| Light on nearby blocks | Implement world lighting separately and verify the brightness of neighboring blocks. |

For Vibrant Visuals or RTX, verify support in the target rendering mode. Place a matching `.texture_set.json` beside the color PNG and specify `color` and the optional maps. Choose either `normal` or `heightmap`. MER stores metalness in red, emission in green and roughness in blue. MERS adds subsurface scattering in alpha for Vibrant Visuals. Use one of MER or MERS at a time. Preserve readability in the default mode and compare emission and gloss across modes. Tide Lantern uses no additional maps.

## Reuse entity texture islands

Use one Box UV region for identical part dimensions and paint: wheels, horns,
paws, links, and other repeated fittings. Keep distinctive faces, labels, and
asymmetric details separate. If two repeated parts need independent edits later,
give the new art its own region before repainting.

Run `node optimize-entity-atlases.mjs` to preview the changes, or add
`--write` to update the canonical model, embedded editor texture, atlas preview,
and individual and collection add-ons together. Append a collection or product
path to limit the pass. The shared build runs this step on rebuilt collections.
The pass shares only byte-identical RGBA box islands of the same dimensions
across every skin, glow or fade variant; it never resamples model texels. It
keeps orientation and adds an edge gutter when repacking. Block/item/particle
textures, mixed UV and mesh layouts, and unsupported client layouts are not
repacked by this pass. Test the game separately, especially distant rendering.

## Lossless PNG compression

After rebuilding assets, run `npm ci` to install the PNG and ZIP libraries. Put oxipng on PATH (tested with 9.1.2) and run `node optimize-png.mjs` from the repository root. Stage new assets first so Git lists them. The script checks decoded RGBA pixels before replacing smaller PNGs, including textures embedded in Blockbench projects and Bedrock add-ons. It skips GIFs. Verify the results with `node check-textures.mjs` and the affected pack tests.

## Sources

[Textures, atlases and pixel art](https://github.com/mcbe-dev/wiki/blob/main/docs/rendering/textures-and-atlases.mdx), [Material alpha behavior](https://github.com/mcbe-dev/wiki/blob/main/docs/rendering/materials-and-shaders.mdx) and [Vibrant Visuals and RTX](https://github.com/mcbe-dev/wiki/blob/main/docs/rendering/vibrant-visuals-and-rtx.mdx).
