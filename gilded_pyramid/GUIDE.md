# Jointed guardians

Each guardian lives in one file, `rigs/<id>.mjs`. The file lists boxes and joints, names one paint rule per material and writes one pose function. The shared kit keeps feet planted, brings hands to a point, drops limbs onto the floor and lets loose parts trail behind. [The Sha](rigs/sha_stalker.mjs) is the worked example.

```sh
node rig-look.mjs sha_stalker                      # stills from eight sides, a thumbnail and the atlas in /tmp/look/sha_stalker
node rig-look.mjs sha_stalker --view=hero --size=800   # one large still
node rig-look.mjs sha_stalker walk attack          # eight frames per clip from the front quarter and the side
node rig-look.mjs sha_stalker attack --from=.4 --to=.9 --frames=6 --view=side,front --size=300
node rig-motion.mjs sha_stalker                    # overlaps, open joints, sliding feet, sinking parts, loop seams, blends
```

## One sign rule

Model space has +y up, the face toward −z and +x on the creature's **own left**. One texel covers one model unit, 16 to a block. The same rule covers boxes and bones:

- `+x` degrees lean the top forward. A hanging limb swings back.
- `+y` degrees turn the front toward the creature's right.
- `+z` degrees lean the top toward the creature's left. A hanging limb swings to its right.

`side(-1)` is `'right'` and `side(1)` is `'left'`. Loop `for(const s of sides)` for pairs and multiply x, `ry` and `rz` by `s`.

## The file

```js
import {sides,side,wave,smooth,hold,beat,ring,step,gaits} from './kit.mjs'
import {colors,ramp,tone,plate,coat,fur,scute,glow,draw,marks,on} from './paints.mjs'
export default {
 id, story, color, size:{width,height},          // color is the spawn egg base, size the collision box in blocks
 view:{span,center,yaw,pitch},                   // span: model units across the preview, center: height it looks at
 strike:.45, lengths:{idle:3,walk:.9,attack:1.5,hit:.45,death:2.4},   // strike: share of the attack clip where the hit lands
 notes:{attack:'One README sentence.',death:'One README sentence.'},
 paints:{name:rule,…},
 build(part){…},
 legs:{front_left:{hip,knee,foot,toe,bend}}, arms:{…}, follow:[…], pace:{distance,most}, touch:[…],
 pose(q){…}
}
```

`part(name,parent,[x,y,z])` opens a bone at its joint and returns `box`. The first bone is always `part('body','root',[0,hip,0])`. Bone names use letters, digits and underscores.

- `box(x,y,z,w,h,d,paint,{turn,about,inflate})` takes the **center** of the footprint, the **bottom** and whole-unit sizes. `turn` leans the box about its own center, or about the point `about`.
- `box.bar(a,b,w,d,paint)` runs a box from point a to point b. `box.hoop(x,y,z,r,n,h,d,paint)` sets n bars on a circle.
- Overlap parts at a joint by 1 to 3 units, so a bend does not open a gap. Avoid faces in one plane: offset them by at least a quarter unit.

## Paint

A rule takes one described texel `f` and returns a color. `f.face`, `f.x`, `f.y`, `f.w`, `f.h` describe the face, `f.i`, `f.j`, `f.k` count from the creature's right, the top and the front, `f.around` runs on around the four walls, `f.wx`, `f.wy`, `f.wz` are places in the standing model, `f.edge` is the distance to the border and `f.noise(seed,size)` gives soft 2-texel clusters. `colors` holds the shared ramps, six tones from dark to light. `ramp('hex hex …')` makes another one.

Ready rules: `plate` for metal, stone and glaze, `packed` for sand, `coat` for smooth hide, `fur` for long locks with a fringe, `scute` for reptile and armor plates, `plume` for feathers, `wrap` for linen strips, `pleat` for cloth, `beads` for a broad collar, `stripes`, `glow`. Combine them with `on({front,side,back,top,bottom,rest})`, `draw(base,key,{face,rows,x,y,mirror})` for a hand-drawn face, `mural` for a drawing that runs over several boxes and `marks(base,…)`. Only the ramps `light` and `blaze` glow in the dark.

- Two to six colors per face in connected clusters. Single scattered texels read as noise.
- Broad surfaces stay calm. Detail gets denser near the face and on trims.
- Trims, collars and armor are boxes of their own, a little larger than the body. Drawn-on trims vanish from the side.
- No face of 16 texels or more may have a single color.

## Pose

`pose(q)` runs for every tick of every clip. `q.action` is `idle`, `walk`, `attack`, `hit` or `death`, `q.t` counts seconds, `q.u` runs from 0 to 1 and `q.strike` is the time of the hit. Offsets add up.

- `q.turn(name,x,y,z)`, `q.move(name,x,y,z)`, `q.chain(names,axis,{amp,grow,lag,cycles,phase})`
- `q.key([[time,value,ease],…])` with `smooth`, `linear`, `in`, `snap`, `out`, `settle`. `hold(t,a,b,c,d)`, `beat(t,at,width)`, `ring(t,at,hz,fade)`, `wave(u,phase,cycles)`.
- `q.foot(name,{x,y,z,pitch,yaw,roll,hang,free})` moves a foot from its standing mark. Legs always stay planted unless told otherwise. `step(q.u,{at,duty,stride,lift})` gives one foot of a gait and `gaits` the footfalls.
- `q.hand(name,{at:[x,y,z],floor,w,pole})` brings the last bone of an arm to a point.
- `q.level(name,[x,y,z],w)` holds a bone at fixed angles in the world. Use it for heads on a rolling body.
- `q.trace(names,x)` lays a straight chain along a curve in plan.
- `q.ground(names)`, `q.rest(names)` put a falling body on the floor. `q.lay(name,axis,most)` then lets a tail, an arm or a head drop until it touches the floor. `q.loose(name,to,turn,w)` detaches a part.
- `follow:[{bone,hz,damp,limit}]` lets ears, tails, cloth and jewelry lag behind on a spring.
- Write one `stance(q)` for the standing pose and add every clip on top of it. The first frame of `idle` is the standing pose. Attack and hit start and end there.

`pace.distance` is `stride/duty`. The game plays the walk by the distance covered, so the feet hold the floor at any speed.

## Before it is done

- [ ] The outline reads at 64 pixels. One feature dominates.
- [ ] The face has a clear expression, and the eyes are the strongest contrast.
- [ ] Idle has a slow base, a delayed part, one rare accent and real rests.
- [ ] Attack has anticipation, a fast strike at `strike`, a hold and a recovery with follow-through.
- [ ] Walk shifts weight from foot to foot. No limb passes through another.
- [ ] Death ends at rest on the floor. Nothing hovers and nothing sinks.
- [ ] `rig-motion.mjs` reports no problems, and every frame of the look sheets has been seen.
