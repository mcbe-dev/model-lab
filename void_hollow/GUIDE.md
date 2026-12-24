# Void Hollow art and animation guide

Use this guide for the thirty-three creatures of the floating basalt garden and for new members of the collection. The [gallery](README.md) pairs each design with its motion reel. Void Watcher is the reference for the shell, eye and energy markings.

## Shape and rig

- Give the creature one readable central eye. Keep the silhouette distinct at inventory size. Build a dark fantasy creature with recognizable animal or mechanical features. Keep the five smaller companions free of grotesque details.
- Work in Bedrock model units, 16 per block. Use cuboids, stepped profiles and small bevels. Break up long square corners with tapered segments where the anatomy turns. Use a few controlled rotations for wings and limbs. Keep the style readable beside vanilla blocks.
- Attach short ivory horns to the Watcher core alone. Each rises four units above the shell. Keep its four eight-unit satellites clear of the horns throughout flight, recoil, emergence and collapse.
- Adult bosses stand roughly three to four player heights. Build articulated necks, wing ribs, vanes, armor tiers and recessed seams at the same pixel density. Check for at least three times the juvenile body cube count, excluding effects and eye drawings. Keep the two juveniles as distinct summonable rigs.
- Put pivots at joints. Keep the eye drawings under the head or core so they follow every rotation. Name bones with letters, digits and underscores only, because Bedrock does not draw a bone with a hyphen in its name. Keep parallel surfaces at least 0.24 units apart, or 0.72 on the juveniles. Hold the last frame of attacks and arrivals so effect planes stay hidden until the next state. Check UV bounds, intentional island reuse, clipping and readable front, side, top and rear silhouettes.

## Pixel art

Paint at native resolution and inspect both the individual pixels and the assembled model. Use the shared ramps in [palette.mjs](void_watcher/palette.mjs) and the face rules in [surface.mjs](surface.mjs). The numbers below are hexadecimal RGB in shadow-to-highlight order.

| Region | Ramp | Placement |
| --- | --- | --- |
| Basalt | `090810 100d19 181421 201a2b 272136 342a46 463655` | Dark sockets, stepped lozenges, recessed plates, a lit upper edge and a shaded underside |
| Ivory | `543950 815975 a87a92 cfa49f e9cbbb fff1cf` | Short horn tips, tusks, joints and small structural accents |
| Wing membrane | `34163f 501f61 69277e` | The adult dragon’s violet wing fabric stays dark. Reserve emission for the crystal motifs and two narrow bands. |
| Energy | `401352 662078 872798 a633bd ca39ec ec55ff fc97ff ffdcff` | Iris bands, faceted satellite inlays, wing crystals and deliberate channels |
| Closed eye | `51265d 824596 a562bb` | A single horizontal seam, brighter in the middle, with a dark upper edge |

Group values into intentional clusters. Use the direction of a plate, feather, crystal facet or joint to place highlights. Avoid random speckling and large featureless faces. Keep the black pupil distinct from the iris. Reserve pupils and catchlights for the face. A satellite, wing marking or crystal carries energy and keeps its shape throughout every reaction.

## Selective emission

Both builders call [eyes.mjs](eyes.mjs) and [material.mjs](material.mjs). The ordinary body uses `entity_emissive_alpha`. The portal passes below reuse its energy textures. A pixel qualifies by its original palette and its UV region before tinting. Use the energy ramp on a lid for iris pixels or on a body part for energy inlays. Keep projectile and portal UVs separate. The build rejects conflicts between these regions.

- Keep the editable Blockbench bitmap opaque wherever it contains paint. Copy RGB exactly to the base resource pack texture. Leave cutouts transparent black with alpha 0 and ordinary surfaces at 255.
- Encode selected pixels with inverse alpha. For tone 0 through 7, use `round(255 * (1 - min(0.96, (0.72 + 0.035 * tone) * strength)))`. Strength 1 gives a luminous iris with room to brighten at attack release. A zero strength restores alpha 255. Keep the darkest ink, lid stone, closed seam, ivory, ordinary armor, portal and projectiles outside the mask.
- The thirteen texture choices share UVs. Index 0 is the resting color, 1–5 fade the accents to stone, 6–9 dim the live iris and accents, and 10–12 brighten both. Death and summon use the iris drawings independently of the accent ramp.
- The material keeps selected pixels visible in low light. It adds no block light. The standalone gallery icons, the eight placeable blocks and the five held items keep their own materials. The preview renderer reads the exported alpha channel and estimates low light at 23 percent diffuse illumination. Check actual appearance in Bedrock separately.

The material behavior follows [Bedrock Wiki's glowing texture guide](https://wiki.bedrock.dev/visuals/glowing-texture) and [material table](https://wiki.bedrock.dev/visuals/bedrock-modeling.html).

## Motion and timing

| State | Direction and checks |
| --- | --- |
| Summon | Rise through a rotating portal at full size. Start with a closed eye and dark inlays. Reverse the eye drawings and restore energy in five steps. Regular arrivals last 1.2 seconds. Bosses, juveniles and the Watcher use 2.4 seconds. |
| Watcher arrival | Raise the core alone. Open the eye between 0.65 and 1.55 seconds. Release the upper satellites from inside the core at 1.30 seconds and the lower pair at 1.45. Brighten them from 1.40 to 2.20 seconds. |
| Idle | Hold the eye open. Ease the live colors through strengths 1, 0.98, 0.96, 0.94 and back. Larger steps read as blinking in game. Preserve the hover or breathing rhythm and match the first and last poses. |
| Travel | Choose walk, run and jump where the anatomy supports them. Use flight or glide for airborne rigs. Match footfalls, stagger tails and wings, and return to idle without a snap. |
| Attack | Preserve physical attacks alongside ranged casts. Allow anticipation, delayed charge, projectile growth, release and recovery. Use distinct boss attacks. Peak at 1.50 seconds for ordinary contact, 1.40 for ordinary casts, 1.95 for the Watcher and 2.00 for boss casts. Raise live colors through 1.20, 1.45 and 1.75. |
| Hit | Overlay a short recoil and temporarily dim to 0.70. Restore the underlying attack phase by 0.40 seconds. Clear the hit override on exit. |
| Death | Contract the pupil and replace it with iris pixels. Bring straight upper and lower lids together across the whole width. Use ten rigid pixel drawings followed by the painted seam at 0.95 seconds. Keep the corners level. Fade the inlays through three weaker pulses to stone at 1 second. Sink through the portal at full size. Allow 2.4 seconds, or 3.2 for the bosses and juveniles. |

Use the shared frame tracks for the face. Never squash the artwork or the body to close the eye. Scale portal and charge effects only where the motion calls for it. Hide the attack bolt on death. On the Watcher, roll the core sideways and drop the satellites in pairs. Use the built-in purple-tinted falling dust events and the external vanilla sprite cache for its preview. Keep any new effects out of the emission mask unless the art direction changes.

## Jointed rigs

New and rebuilt creatures live in one file each under `rigs/`. The file lists the boxes and joints, the face rules and one pose function. [kit.mjs](rigs/kit.mjs) turns it into a product.

- Hang every part from the joint that carries it: hip, knee and foot from the body, ears and jaw from the head, one tail segment from the next. Overlap neighbours by one or two units so a swing opens no gap.
- Pose the body and name the footfalls. The kit bends each leg on every game tick so a planted foot keeps its mark while the body bobs and tips. Loose parts listed under `follow` trail behind their joint like a weight on a spring. Give each one its own frequency.
- Write paint rules in box coordinates from [paints.mjs](rigs/paints.mjs) so a stripe continues around the corners. The matte violet ramp `34163f 51265d 794079 824596 a562bb` is the second material beside basalt. It never glows.
- The exporter lowers the whole body through the floor in death and raises it in summon. Pose only the fold and the landing.
- Run `node void_hollow/rig-look.mjs <id> [clips]` for stills and frame sheets in `/tmp/look/<id>`. Run `node void_hollow/rig-motion.mjs <id>` to measure parts that cut into each other within a clip or halfway through a blend, open joints, sliding feet, legs that are too short, loop seams and flat faces. List deliberate contacts under `touch`. Set `icon:[center,turn,tilt,span]` for the icon view and `frame:{attack:1.6}` when a clip reaches out of its GIF.
- Build and render only the members you changed with `HOLLOW_RIG=<id>,<id>` in front of the build and render commands.

## Rotor and effects

The adult Eclipse Engine has twelve vanes at 30 degree intervals. Mount the two ivory horns in armored sockets on the stationary brow above the iris. Keep the dial and vanes dark metal so the pair stays readable throughout the turn. Turn the outer rotor by 90 degrees per idle or flight loop and the dial by 180 degrees in the opposite direction. The editor bakes these angles. In Bedrock a shared clock advances through state changes so a cast or hit can interrupt a turn without resetting it. The vane bones move radially in rotor space when charging.

[PixelFX](https://github.com/patch-gg/pixelfx) supplies the arcane portal and spell charge art. The [license](PIXELFX-LICENSE.txt) covers the source effects. The [shared sheet](pixelfx.png) contains two rows of twelve 32-pixel drawings. The first row follows the portal diameter and angle. The second converges around the growing orb and briefly spreads at release. Use the recolored twelve-frame [Arcane Orb](orb.png) for flying bolts and breath. Keep the effect planes out of the iris and inlay masks. Each effect frame has its own scale track and only one drawing per row is visible at a time. Inspect an active animation in Model Lab, since the unanimated rig contains all the drawing planes.

[Particle setup](particles.mjs) keeps the moving bolt bones empty. Their locators drive camera-facing sprites in emitter space. Sample the radius at 20 Hz from each charge, flight and fade track. Use additive discs along the beam axis and a looping 12 fps orb elsewhere. Use the built-in `minecraft:falling_dust` with RGB (0.72, 0.14, 1) for drifting motes. Keep dust in world space after it leaves the shell, portal rim or projectile. Never replace the vanilla sprite. The [offline renderer](particle-preview.mjs) reads the exported particle curves and sheets. Check the result in game for lighting, attachment and culling. These effects carry no damage or collision.

For optional regeneration, check out PixelFX revision 5294518ce7c72e48b6100a744596e0acf57f2826 beside this repository in a folder named pixelfx. Run **node void_hollow/bake-fx.mjs** from the modeling repository before rebuilding. The regular build consumes the checked-in sheet.

### Machines and karts

Each of the six machines and four karts is one module in [machines](machines/) or [karts](karts/). They share [round tires and turned boxes](parts.mjs), [enamel, steel and tire paints](finish.mjs), [motion curves](curves.mjs) and [loose parts](follow.mjs). List a pendant, whip or flap under `loose` with its arm, stiffness and damping, and it swings after its mount in every clip. Positive X rotation tips the front down. A wheel rolls forward around positive X.

Keep the Geode Auger and Duskmoss Mower chassis still at idle and level at steady speed. Let the drill and reel turn independently. The Auger compresses once at contact before it bores in again. Spinning parts ease from one speed to the next and carry their angle from clip to clip. Preserve the hover and balance cycles that explain how the flying and single-wheel machines stay up.

Run `node void_hollow/machine-motion.mjs [ids]` and `node void_hollow/kart-motion.mjs [ids]` after every change. They measure parts that cut into each other in every clip, with a hit or the driver inputs on top and halfway through the blends. Make room for a part before you take motion away. The kart frames ride on visible springs: the axles stay on the ground and each coil shortens with the frame. Hidden boosters, canisters, flags and orbs rest completely inside a housing box marked with `mark`.

The four racing karts hold a stable frame at rest and during steady forward and reverse motion. Steering, braking, drift and boost still shift their weight. The booster housing and nitro nozzles deploy before their locator flashes begin. The pink-violet center jet and cool-purple side jets keep an opaque pixel core for about two thirds of each particle's lifetime and fade smoothly at the tail. Separate boost embers travel in world space. The shared voxel-thrust code drives both Bedrock assets and offline previews. The starter outlet and rear tire contact points play vanilla balloon gas and tinted falling dust instead of mesh cubes. The front-wheel and control-wheel poses share one signed steer sampler; the inside wheel turns farther, and both counter-steer while the drift attitude uses a separate signed pose. Engine lighting, live particle facing and rider alignment still need a Bedrock test.

## Blocks and items

Blocks and held props are building pieces of the garden, not creatures. Follow the block rules in the [style guide](../STYLE.md).

- Paint them with the block styles in [blocks.mjs](blocks.mjs): `brick`, `vein` and `moss` for full cubes, `ashlar` for dressed stone, `ledge` for lips and cornices and `glyph` for a carved symbol. Do not use the creature shell, eye or sigil styles on a block.
- Use the upper half of the basalt ramp so masonry reads beside the darker creature shells. Give every face at least two tones in clusters of two to four texels, with mortar and recesses on the second step rather than black. Keep the texture: split tall stone faces into staggered courses, mottle the field in three close tones and chip the rims. A face with one lit line over a flat field reads as plastic.
- Show the Sentinel's eye only as a symbol cut into stone. Blocks carry no horns, sockets or open irises. The star crystal is the one bright accent, and loose crystals lean apart by 8 to 25 degrees.
- Outline each 16×16 icon in a dark tone of its main material.

## Build and review

1. Keep the product under `void_hollow/<id>/`. Maintain the generator sources. Use the shared builders for geometry, palette, emission, cues and exports. Include the editable project, BP, RP, standalone add-on, icon and English README. Keep the combined pack in this directory.
2. From the repository root install dependencies with `npm ci`. Prepare the vanilla particle cache as described in the [Watcher README](void_watcher/README.md). Run `npm --prefix void_hollow run build` after saving edits to the sources.
3. Run `npm --prefix void_hollow test`, `node _motion/check.mjs`, `node _motion/reels.mjs --check`, `node check-textures.mjs` and `node check-docs.mjs`. Inspect each atlas, the low-light still and normal render, the iris at half closure, charge, hit recovery and the two portal crossings.
4. Save directional views, a textured render, a low-light render, nearest-neighbor texture enlargement, separate icon, one GIF per clip and a complete reel. Keep current and next clip names above the reel, show elapsed time and use a contrasting countdown for repeated short loops. Reuse the child previews in the collection table. Keep the concept scene as the sole collection image.
5. In a test world, compare the same pose in sunlight and an enclosed room on a solid floor. Check the shell and horns darken, the pupil stays black, the iris and inlays remain readable, and the closed seam loses emission. Trigger attack, hit during charge and the full timed death event. Inspect transparent edges and the portal at several distances. Record the client build and graphics mode with any in-game result.

## Portal clipping

See the [Windows capture results and remaining clipping errors](PORTAL-VALIDATION.md).

Install Python 3.10 or later and run `python -m pip install -r void_hollow/requirements.txt` at the workspace root. The build calls [portal.mjs](portal.mjs) after the motion drivers. The baker adapts the [folded time map method](https://wiki.mcbe.dev/design/portal-clipping-compact) from mcbe-dev/wiki revision 8f696889. Its cache under `_build/.cache/portal` depends on the baker, geometry, skin, two clips and density.

The 39 portal rigs keep the ordinary controller outside summon and death. During a crossing, the double-sided dissolve mask writes depth, the body tests equal depth and the effects draw last. Death takes priority. The mask and pose share the wake and fade clocks through the last frame. Rotating machines use numeric tracks during both crossings. Other motions retain their live drivers. During crossings the client records health every frame and suppresses the additive hit pose. Damage, physical displacement and hurt color still use the game rules.

Keep the horizontal portal sheets at Y = 0.08 model units, just above the Y = 0 cut. Scaling the height with the radius exposes a strip of the body above the floor.

Keep the folded UVs separate from the energy atlas. Shared cells, signed extents and fractional coordinates are intentional. The two time maps use two texels per model unit on each axis, or one on both generations of Eclipse Engine and Rift Wyrm. A single crossing time cannot exactly represent a point that crosses the plane repeatedly. Inspect rotating parts from above and below when editing motion.

Run `node void_hollow/check.mjs`, `npm run build:web` and `node _viewer/occlusion.test.mjs gloom_toad gyre_top eclipse_engine` after a change. Set `PORTAL_CAPTURE` to a local directory to save silhouette frames. Compare AI-free poses through Bedrock MCP with the same animation clocks and camera positions. Use `send_chat` for commands.
