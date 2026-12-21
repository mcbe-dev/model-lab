# SkyGear Workshop design guide

[Workshop](README.md) · [Press reference](mechanical_press/) · [Materials](materials.py) · [Gear math](gears.mjs)

## Material language

Build each machine as a timber structure with iron joints. Let a single working feature carry the warmest color. Inspect the machine at one and two blocks high against planks and masonry in the [workshop scene](previews/skygear_workshop.png). The scene is a custom offline render.

| Material | Shadow | Body | Light | Use |
| --- | --- | --- | --- | --- |
| Oak | #57391f | #956937 | #c69a59 | Load-bearing posts and covers |
| Spruce | #432f22 | #735336 | #a37e50 | Recesses, rear supports and end joints |
| Cast iron | #343336 | #535252 | #807e77 | Collars, straps, fasteners and bearing plates |
| Andesite | #515050 | #767674 | #989890 | Broad footings |
| Steel | #505054 | #878885 | #c4c4b9 | Sliding rods, shafts and contact faces |
| Brass | #704527 | #ba833e | #eac374 | Drive teeth, crank pins and indicators |

- Use 16 model units and 16 texels per block. Draw the inventory silhouette separately on a transparent 16 × 16 grid. Keep opaque faces opaque. Use nearest-neighbor enlargement.
- Import the seven-tone ramps and face painter from the shared materials module. Use the three middle values for broad surfaces. Reserve extremes for crevices and small glints. Keep saturated colors off structural framing.
- Run wood grain along the longer dimension of each post. Use clusters of two to six pixels, broken joints at four-pixel intervals and short knots. Rotate grain with the board.
- Paint cast metal in irregular two- to four-pixel patches. Use dark undercuts under straps, light catches along upper edges and shallow painted studs. Keep polished streaks on sliding metal. Paint seams on the surface unless the silhouette or motion needs a separate part.
- Place a dark backing behind brass teeth. Keep a visible opening between the working faces at rest. Inspect all six directions and the complete stroke. Use default lighting first. The palette needs no emission or PBR maps.

## External spur gears, revision 1

The press uses an enclosed 12:6 drive. Its nine-unit center spacing is private to the machine. Never attach a world gear to one of its internal teeth.

| Model units | Small | Large |
| --- | ---: | ---: |
| Teeth | 8 | 16 |
| Nominal pitch radius | 8 | 16 |
| Body envelope radius | 5.25 | 13.25 |
| Tooth tip along centerline | 8.75 | 16.75 |
| Tangential width × axial depth | 2 × 4 | 2 × 4 |
| Angular pitch | 45° | 22.5° |
| Half pitch | 22.5° | 11.25° |

Center the axle at the block center. Each rectangular tooth extends radially from the body envelope to the tip. Keep body corners inside the envelope. Reserve the full swept disk, including the tooth corners, when checking nearby solid geometry. The disk radius is hypot(tip, width / 2). A one-block collision box alone cannot guarantee clearance.

Use the positive normal of each axle. The local (u, v) plane is (Y, Z) for X, (Z, X) for Y, and (X, Y) for Z. Tooth zero points along +v. Positive rotation moves it toward −u. Convert to the editor frame once on export. Check the sign with one marked tooth.

| Pair | Allowed in-plane block offsets | Driven speed divided by driver speed |
| --- | --- | ---: |
| Small → small | One cardinal step | −1 |
| Large → large | Two cardinal steps | −1 |
| Small → large | One step along each axis | −0.5 |
| Large → small | One step along each axis | −2 |

Only parallel, coplanar external contacts are covered. The diagonal distance is 16√2 units, about 1.37 units shorter than the nominal sum of 24. Rectangular teeth use shortened tips and generous root clearance for this visual approximation. The model does not simulate force or involute tooth contact.

## Installation and synchronization

1. Store the component reference as unwrapped degrees, signed RPM and a reference tick. Advance by elapsed simulation ticks × RPM × 6 / 20. Rebase before changing speed. Keep whole input turns through any reduction.
2. Measure the center-to-center direction C from +v in degrees. For driver A and follower B use r = −teethA / teethB and P = 360 / teethB. The target angle is r × angleA + C + 180 − r × C − P / 2, modulo P for tooth alignment.
3. Compose the ratio and offset along each connection. For a new gear use attach with every meshing neighbor expressed in the same reference frame. Check swept clearance separately. Reject contradictory ratios or phases before changing the world. Verify a closed loop against its starting node.
4. Render the composed angle modulo 360. Tooth equivalence modulo P is valid only for the contact check. Preserve the chosen full orientation for asymmetric markings and cranks. Restore it with the component on load. Independently powered networks need explicit reconciliation before joining.
5. The module provides pure placement math. Bedrock block registration, network persistence, packet timing, shafts, bevel gears and live multiplayer validation remain future work.

## Regression checks

Run from the repository root after installing the press and GitHub Octocat dependencies.

~~~sh
node skygear_workshop/check-gears.mjs
python skygear_workshop/mechanical_press/check.py
node check-textures.mjs
node _motion/reels.mjs --check mechanical_press
node check-docs.mjs
~~~

The geometry test samples 720 angles per tooth pitch in each of 16 directed planar layouts. It checks tooth rectangles with separating axes, circular body clearance and radial overlap. The three positive axes share the same planar math. Additional cases cover placement order, fractional RPM, reversals, stopping, negative coordinates and incompatible neighbors. These tests do not load Bedrock.
