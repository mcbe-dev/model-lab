# Minecraft-compatible style guide

Use this guide to design blocks, cosmetics, items and entities that sit next to vanilla content without looking foreign. It condenses an offline study of the CubeCraft and Lifeboat server resource packs: 982 client entities, 31,186 cubes, their textures and their animation clips, compared with vanilla. Tables, medians, percentages and statements about the packs are measurements. Other ranges are working recommendations drawn from renders, enlarged textures and sampled clips. Nothing here was compared inside the running game.

The packs are third-party work. Take proportions, methods and ranges from this guide. Do not copy their geometry, textures, characters or logos.

Read the [texture guide](TEXTURES.md) for UV layout and export, and the [geometry](.agents/skills/bedrock-geometry/SKILL.md), [paint](.agents/skills/bedrock-paint/SKILL.md) and [motion](.agents/skills/bedrock-motion/SKILL.md) skills for production steps. A product's own collection guide and palette take priority over the ranges below.

## The short version

1. Start from one simple shape that reads at a distance. Put the theme in one or two exaggerated features and keep the rest plain.
2. Keep one texel density across the whole model. One texel per unit is the default. Use two only when every part uses two.
3. Keep cube sizes on whole units. Break the grid with rotation and placement, not with fractional sizes.
4. Give each face about 2 to 6 colors in connected clusters. Single scattered pixels read as noise.
5. Shift the hue along a color ramp. Warm colors move towards yellow as they get lighter.
6. Draw structure with value contrast and reserve the strongest contrast for the eyes, symbol or gem.
7. Let the game shade the top and sides. Paint material, wear and contact shadow into the texture.
8. Keep the functional shape first: footprint, hinge, standing space, player rig, recognizable symbol.
9. Give every moving object one main motion, one delayed motion and one rare detail.

## Choose the budget by type

Cube counts show the 10th, 50th and 90th percentile. Sizes are in model units, 16 to a block. "Flat" is the share of cubes with a zero dimension, and a dash means it was not summarized for that type.

| Type | Cubes | Flat | Typical size and texture | What carries the design |
| --- | --- | --- | --- | --- |
| Small companion | 9 / 20 / 39 | 25% | 16 wide, 20 high, 13 deep, 10 bones, 64 px sheet | Large head, one species feature, tail or ears that move late |
| Simple pet | 9 / 13 / 28 | - | 10 bones, 64 px sheet | Vanilla animal proportions and a coat pattern |
| Plush | 5 / 9 / 12 | - | 8 units, one bone, 32 px sheet | Face print and a squashed body |
| Hat | 4 / 7 / 19 | 40% | 14 wide, 10 high, 11 deep, 32 px sheet | Outline seen from the front and side |
| Back item | 4 / 8 / 25 | 43% | 32 to 64 px sheet | Shape and color seen from behind |
| Gloves | 8 / 12 / 16 | 50% | Follows both arms | Cuff and one accent |
| Shoes | 8 / 14 / 22 | 29% | Two texels per unit is common | Sole, toe and cuff bands |
| Chest skin | 7 / 15 / 27 | - | 14 by 14 footprint, 15 high, 6 bones, often two texels per unit | Lid motion and the revealed interior |
| Egg | 7 / 16 / 34 | - | 17 units | Egg outline survives under the theme |
| Gravestone | 12 / 24 / 76 | - | Within one block, often two texels per unit | Slab outline and one story prop |
| Themed luck block | 1 / 8 / 38 | - | 16 cube silhouette | The shared symbol in the same position |
| Cage or platform | 14 / 38 / 63 | - | 48 wide | Standing space and a frame around the player |
| Shop display | 18 / 34 / 50 | - | 36 high, 16 bones | One readable product or keeper |
| Win effect | 7 / 35 / 67 | - | Varies | Large motion over about 3 seconds |
| Humanoid race | 13 / 17 / 35 | - | 44 high, 128 px sheet | Head, shoulders and hands differ from a plain player |

More cubes did not make the models look better. The Zombie Apocalypse humanoids use 63 to 508 cubes and read as less tidy than companions made from 20.

## Modeling

### Silhouette and proportion

- Test the front and side outlines as a single flat color. If the subject is unclear, change the outline before adding texture.
- For a cute subject, make the head about half as large as the body or larger, shorten the legs, and place wide-set eyes low on the head.
- Exaggerate one feature: a tall neck, huge ears, an oversized lid or a heavy tail. A second feature can support it at a smaller size. A third usually competes.
- Keep broad plain areas. A busy prop next to a plain body tells the viewer where to look.
- Set a size contrast between parts. One large mass, two or three medium parts and a few small accents read better than equal boxes.
- Avoid perfect symmetry in organic and worn objects. Tilt a hat by about 5 degrees, shift one prop, or turn one crystal. Keep mechanical frames symmetric.

### Cubes and rotation

- Most edges measure 1, 2, 3, 4, 5, 6, 8, 12 or 16 units, with 0 for planes. Half units are uncommon and mostly separate overlapping parts.
- Rotated cubes make up 39% of CubeCraft cubes, 32% of Lifeboat cubes and about 1% of the vanilla sample. Use rotation where a part bends, leans or fans out. Keep the main mass straight.
- Frequent angles are 90, 45, 22.5, 5, 10, 15, 7.5 and 17.5 degrees. Entity cubes are not restricted to 22.5 degree steps. Small angles of 5 to 10 degrees add life without a visible staircase.
- For a tail, neck or hat tip, chain three to five boxes. Turn each one 10 to 25 degrees further than the last and overlap the ends by about one unit.
- For a round body, stack boxes whose width changes by 2 units per layer, or cross two or three rotated slabs to make an octagon. Keep the stepped corners visible. A smooth sphere looks foreign.
- For an arch or tombstone, cap a straight slab with two or four angled boxes. One or two bends are enough.

### Layers and thickness

- Put trims, belts, frames and collars on their own boxes 0.2 to 0.5 units larger than the body. A trim drawn flat on the body disappears from the side.
- Typical `inflate` values are 0.1 to 0.5 and -0.1 to -0.5. Use 0.01 to separate coplanar faces that would flicker. Keep visible layers at 0.2 or more.
- Make feathers, fins, flames, hair tufts, whiskers, leaves, chains and fringes from zero-thickness planes with jagged alpha edges. Cross two planes for flames and plants. Tilt planes a little so that they do not vanish from the side.
- Give thickness to anything the player expects to be solid: ears on a large head, horns, blades, frames and lids.
- Recess before you add. A dark interior behind a one or two unit rim gives more depth than another box on the surface.
- Finish the surfaces a viewer discovers: the inside of a lid, the underside of a hat brim, the back of a cage. These can use two or three quiet tones.

### Variants

Color variants share one geometry and change only the texture. Change a part of the shape only when the theme needs a different outline. Keep the same bones and pivots so that the clips still work.

## Texturing

### Density and color budget

- One texel per unit is the normal density. Two texels per unit is common for chests, gravestones and shoes that are viewed close up. Mixed densities inside one model stand out more than low resolution.
- Sheets are usually 32 to 128 pixels, with a median of 64. The whole sheet has about 12 colors for a cosmetic, 21 for a companion, 35 for a gravestone and 50 for a shop display or painted pet.
- A single face has a median of 4 colors. The middle half of all faces use 2 to 6, and nine in ten use 11 or fewer.
- Use two or three material families and one accent. Each family gets its own ramp.

### Ramps

- Build 4 to 7 steps for a main material and 3 to 4 for a small one.
- Warm ramps rotate about 8 degrees towards yellow from dark to light, and up to 24 for gold and fire. A red wood shadow with an orange-tan highlight looks richer than one brown with changed brightness.
- Cool ramps stay near the same hue in most cases. A green may move from teal shadows to yellow-green lights. A purple may move from blue-violet to pink-violet.
- Median saturation is 0.55 to 0.6. The lightest step is a little less saturated than the darkest, by about 0.07.
- The darkest common value is about 0.11. Use a dark tone of the material's hue for shadows. Reserve pure black for pupils and deliberate voids, and pure white for a catchlight or a symbol.
- Make neighboring steps clearly different. Two almost equal tones add file colors without adding form.

### Painting a face

- The median face is neither lighter nor darker at its edge than at its center, and its upper and lower thirds match. There is no single border or gradient rule. Choose a treatment that fits the material and part:

| Surface | Treatment |
| --- | --- |
| Soft body or rounded part | Light panel or blob in the center, one step darker towards the edge |
| Faceted or stylized body | One-texel light line on the upper and one side edge, darker strip below, flat center |
| Metal frame | Dark base, light stroke near a corner, short bright glint that stops before the end |
| Wood | Long horizontal clusters, dark plank seams, a few 1x2 nicks, light upper edge on each plank |
| Stone | Broad 3 to 6 texel patches with low contrast, chips on the rim, cracks that start at an edge |
| Skin, fur or fruit peel | 2 to 4 texel mottling within three close tones, calmer around the face |
| Cloth | Long vertical folds, dark under the belt and hem, no outline around every panel |
| Gold pile | High contrast 1 to 2 texel clusters, stepped boxes, two or three colored gems |
| Gem or lens | 3 to 4 tones, hard diagonal or centered core, one highlight |

- The engine already shades faces by direction. The median top texture is only 1% lighter than the side texture, and the bottom is 5% darker. Paint a lighter top only for material reasons such as snow, dust or sun-bleached fur.
- Place contact shadows where a part meets another: under a lid, behind a belt, below a hat brim, at the root of a leg. One darker row is usually enough.
- Keep clusters connected. About half of neighboring texels are the same color, and about one texel in eight stands alone. Dithering is rare.
- Carry stripes, planks and coat patches around corners. Breaking a pattern at a cube edge shows the construction. A seam is fine where the material really changes.
- Cover large faces with low contrast and save the sharp pattern for small parts. Detail should get denser near the focal point.
- Make the outline with value. Put a light trim next to a dark body or the reverse. Do not draw a black line around each cube.

### Faces and eyes

- Small animals use an eye of 1x2 or 2x1 texels: one dark pupil and one white texel. Put the white on the outer or inner side and keep the same choice for the whole product.
- Plushes use larger dark eyes, sometimes one texel with no white. Wide spacing matters more than size.
- Place the eyes at or below the middle of the face. Add a small nose or muzzle box, then a one or two texel mouth. A 2x1 blush patch is enough.
- Leave at least one quiet texel around each eye. Fur patches and stripes should lead to the eyes without touching the pupil.
- Expression comes from the lid or brow. A single dark row above the eyes makes a calm face stern. A missing upper row makes it surprised.
- Put a moving eye or lid on its own thin box so that a blink can scale it.

### Special surfaces

- Outline shell: build a separate shell about 0.35 units outside the body with faces turned inward and a one-sided material. Use it for a few rare products. It moves the look away from vanilla.
- Scrolling galaxy or liquid: put it on its own geometry layer, keep the frame in normal pixel art, and move the UV slowly. The measured example uses `q.life_time * 0.006`.
- Glow: use a dark base texture and a small additive or emissive layer. Light only the crack, eye, rune or flame. A fully glowing body loses its shape.
- Flipbook: 8 frames at about 7 fps suits a cosmetic. Keep the outline stable and move the inner clusters.

## Blocks

- Use 16x16 textures with one-texel structure. Pair a light outer frame with a darker inner line, then leave a quiet field for the symbol.
- Symbols are 6 to 10 texels tall with 2 texel strokes and a drop shadow one texel right and down. Keep the symbol clear of the frame by one texel or more.
- A flat block can carry one hard horizontal or diagonal change of tone across the face. Use two steps per area. Do not soften it.
- Check a 3x3 tile. Terrain needs weak landmarks so that repetition stays hidden. A machine or luck block can repeat a strong mark because players place it alone.
- Build ores from the familiar stone base and change the gem. Use 3 to 5 clusters of different sizes, saturated mid tones, one highlight and a dark lower-right edge.
- Show state by changing a small area: a lamp, arrow, screen or fuel window. Keep the frame and silhouette identical between off and on.
- Custom furniture usually needs 1 to 14 cubes. Chairs, benches and cups lean one or more parts by a small angle. Lamps and posts split into bottom, middle and top blocks that share an exact joining profile.
- Let neighbors connect. Benches and tables need left, middle and right parts with matching seams.
- Leave air in open machines and generators. Four corner posts, a base and a floating sample read better than a full cube covered in detail.
- Themed versions of a known block keep its full 16 cube outline and its symbol. Add the theme on top, at corners or inside. Players should recognize its function before the theme.

## Cosmetics and items

### Worn cosmetics

- Parent parts to the player head, body, arms and legs. Test idle, sneak, walk, sprint and flight with the cosmetic attached.
- Make a hat 1 to 2 units wider than the head on each side, or clearly narrower. A matching width looks like a painted head. Sink the hat slightly so that no gap appears when it tilts.
- Keep the player's face and nameplate area clear. Most of the hat volume belongs above the brow.
- Design back items from behind. Leave clearance for sneaking and cape movement, and keep the thickest part near the shoulder blades.
- Gloves and shoes are read by color bands. Use a strong cuff, a plain body and one accent. Inflate them enough to clear the player layer.
- Match left and right volume. Small details may differ.

### Chests, eggs and displays

- Keep the chest body at 14 by 14 units and pivot the lid at the back edge. Check the lid at its widest angle against a wall.
- Use the opened state as the reward: teeth, coins, light, a creature or a small scene. Keep the closed front simple enough to show a lock or face.
- The interior is dark and quiet except for the reward. A pile made from stepped slabs with a noisy gold texture needs few cubes.
- Leave 2.5 blocks of standing room in a cage. Use slim posts and put decoration above head height or outside the frame.

### Icons

- Draw at 16x16 and leave a one-texel margin where the shape permits. Use a closed outline in a dark tone of the item's own hue.
- Use 4 to 6 tones per material, light from the upper left and the darkest tones at the lower right.
- Prefer a diagonal for tools and an upright, centered shape for food, jars and gems.
- A family of icons shares one base drawing. Change a small overlay in the same corner for type or cost.
- Remove detail when a held model becomes an icon. Redraw the symbol and thicken handles. Do not shrink the render.

## Entities

- Start from a vanilla body plan: quadruped, humanoid, bird, fish or floating object. Change its proportions before inventing joints.
- Around 10 bones cover a small companion: root, body, head, two ears or lids, tail in two parts and four legs. Add a bone only for something that moves by itself.
- Put joints inside the parent volume. Overlap legs and the body by one or two units so that a swing does not open a gap.
- Give the belly, muzzle, paws and tail tip a shared secondary color. It guides the eye and shows the motion of the limbs.
- Make front, side and back views worth seeing. The back can carry a tail, crest, stripe or pack.
- Statues and bosses gain weight from thick wrists, shoulders, hems and a wide stance. Adding pouches and spikes everywhere weakens them.
- Give armor its own outline at the shoulder, helmet and knee. Use jagged planes for wings with a light center and a darker tip edge.

## Motion

| Clip | Typical length | Typical amount |
| --- | --- | --- |
| Idle | 3 to 4 s, range 1 to 10 | 5 to 6 bones, main parts under 5 degrees, accents up to 25 degrees, about 0.5 to 1 unit of travel |
| Move | 1 s for short legs, 2 s for calm movers | 20 to 31 degrees, about 1.25 units of travel |
| Open or close | 0.3 to 1 s, median 0.5 | Lid 50 to 100 degrees |
| Win, break or kill effect | 3 s | 7 bones, 55 degrees, 11 units of travel, scale in 69% of clips |
| Blink | 0.16 s | Eye height scaled to about 0.1 |

- Idle is a set of layers with different rhythms. The body breathes slowly, the tail or ears follow late, and a rare action such as a tail wag, foot lift or glance breaks the loop.
- Keep long rests between accents. A goose that wags its tail in three quick beats and then stands still looks more alive than one that sways without pause.
- Sink the body as it leans. A 2.5 degree lean with 0.25 units of drop carries weight.
- Delay child parts by 0.05 to 0.15 seconds and reduce the angle along the chain. The tip can overshoot once.
- Open a lid fast, overshoot by a few degrees and settle. Release the contents after the lid has passed halfway. Scale coins or sparks from zero, throw them along an arc and scale them back to zero.
- Let eyes or a face counter part of the lid's turn so that the character keeps looking at the player.
- For a vanish or break, play anticipation first: a short squash, two or three growing shakes, then the fast exit.
- CubeCraft clips are mostly linear with keys about 0.25 seconds apart and as close as 0.04 in a snap. Catmull-Rom covers 8 to 16% of channels. Use linear for mechanical hits and smooth curves for slow organic motion.
- A short Molang sine is enough for plushes and floating objects: 2 to 3 degrees at two different frequencies on two axes.
- Scale appears in about half of CubeCraft clips. Use it for blinks, pop-in, squash and vanish. Keep the resting scale at 1 so that texel density stays constant.
- Blend idle to movement over about 0.3 seconds. Trigger an optional idle action every 5 to 10 seconds and choose from several.

## Where the style breaks

| Symptom | Correction |
| --- | --- |
| Looks like a high-resolution import | Return every part to one density and reduce each face to fewer clusters. |
| Looks flat | Add one recessed area and one raised trim, then widen the value gap between materials. |
| Looks noisy | Merge single texels into 2 to 4 texel clusters and lower contrast on large faces. |
| Looks like plastic | Shift the ramp hue and replace smooth gradients with stepped clusters. |
| Looks dirty | Remove black from shadows and use a dark tone of the same hue. |
| Looks like stacked boxes | Overlap the parts, continue the pattern across seams and tilt one segment. |
| Theme is strong but function is lost | Restore the original footprint, symbol or hinge and move the theme to the edges. |
| Face looks empty or uncanny | Make the eyes smaller, wider apart and lower. Clear the texels around them. |
| Motion looks mechanical | Offset child parts, add rests and vary one accent. |
| Motion looks like rubber | Reduce main body angles and keep feet planted. |

## Review before delivery

- [ ] The subject reads from a flat front and side outline and from a 48 px thumbnail.
- [ ] One feature dominates and broad plain areas remain.
- [ ] Every visible face uses the same texel density.
- [ ] Cubes use whole-unit sizes unless a layer or overlap needs a fraction.
- [ ] Each material has a hue-shifted ramp, and black and white are limited to accents.
- [ ] Large faces stay calm, and texels form clusters.
- [ ] Trims show from the side, and patterns continue around corners.
- [ ] The back, underside and interior are finished.
- [ ] The original function, footprint, symbol and player clearance are intact.
- [ ] Idle has a slow base, a delayed part, a rare accent and real rests.
- [ ] Open, hit and vanish clips have anticipation and a settle or clean exit.
- [ ] The model looks at home beside a vanilla chest, pig and player at the same scale.
