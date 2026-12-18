---
name: bedrock-motion
description: Author Bedrock skeletal animation, MoLang expressions, state controllers, locator effects, flipbook textures and accurately timed GIFs.
---

# Motion and effects

Deliver a full-motion GIF for each animated rig using the [shared reel workflow](../../../_motion/README.md). Supply a pose sampler and fixed-camera renderer to `renderReel`. Verify every clip is included with `node _motion/reels.mjs --check`. Render the current and next names and both clocks above the viewport. Keep the current model visible below the header throughout the sequence. For loops under two seconds, use the shared playlist to target 2.5 seconds with two to five uninterrupted passes. Show an amber countdown next to the current name. Count the active pass, keep the next distinct clip on the right and let the segment timer run across all passes.

Choose a bone when the silhouette moves, a terrain flipbook for a repeating block surface, a render-controller texture array for entity frames, or a particle emitter for independent sparks. A fixed hand pose selected by camera does not need a motion GIF.

## Animate a joint

Use the hinge in the geometry example. In Animate, key the rest pose and both extremes first. Scrub through the contact points. Check the tip travels on an arc and the pin stays still. Offset secondary parts slightly after the driving motion. For a loop, match the seam in pose and velocity. For a hinged stop, hold the contact pose instead of interpolating through the housing.

Save this clip under RP/animations. The linear example makes timing easy to inspect. Add ease-in and ease-out keys near each reversal if a softer stop is appropriate.

```json
{
  "format_version":"1.8.0",
  "animations":{
    "animation.studio.swing":{
      "loop":true,"animation_length":1,
      "bones":{"hinge":{"rotation":{"0.0":[0,0,-20],"0.5":[0,0,20],"1.0":[0,0,-20]}}}
    }
  }
}
```

### Rotation signs

The offline renderers must turn bones the way the game does. Positive X and Z angles in an exported animation or cube rotation turn against the axes of the geometry file, and positive Y turns with them. Convert angles with `radians()` from `_build/sides.mjs` and apply X, then Y, then Z. Blockbench keyframes use the exported angle with X and Y negated, and the exported position with X negated. Test a new renderer with an asymmetric pose on each axis and compare it with a screenshot from the game. A renderer with the wrong signs can make a bad pose look right.

First map swing to animation.studio.swing in the client description and run it directly with scripts.animate. Once motion is visible, put this controller under RP/animation_controllers.

```json
{
  "format_version":"1.10.0",
  "animation_controllers":{
    "controller.animation.studio.motion":{
      "initial_state":"idle",
      "states":{
        "idle":{"transitions":[{"moving":"q.ground_speed > 0.08"}]},
        "moving":{"animations":["swing"],"blend_transition":0.1,
                  "blend_via_shortest_path":true,
                  "transitions":[{"idle":"q.ground_speed < 0.03"}]}
      }
    }
  }
}
```

Replace direct playback with these client description fields. Use a moving entity for the example. A stationary display will stay idle.

```json
{
  "animations":{"swing":"animation.studio.swing","motion":"controller.animation.studio.motion"},
  "scripts":{"animate":["motion"]}
}
```

Transitions are evaluated in order. Put urgent exits first. Different start and stop speeds prevent flicker near a threshold. Test a forced true condition, then restore the query. For a one-shot, set `"loop":"hold_on_last_frame"` and test q.all_animations_finished in a state containing only finite clips. The query still becomes true while the last frame is held. With `"loop":false` the rig returns to the bind pose before the state changes, so a spent projectile or a folded wing can appear for a moment. Set `"blend_via_shortest_path":true` on every state with a `blend_transition`. Otherwise a part held at 360 degrees unwinds a full turn during the blend. Avoid running the same clip directly and through the controller at once.

Use q. for engine queries, v. for entity variables and t. for temporary values within an expression. For a procedural one-second rotation, try `math.sin(q.life_time * 360) * 20` on one axis. MoLang trigonometric inputs use degrees. Check the query in the intended context. For entity texture cycling at 5 fps over four frames, index the texture array with `math.mod(math.floor(q.life_time * 5), 4)`. This clock starts at entity creation. For event-relative playback subtract a recorded start time.

## Particle artwork across the repository

Prefer [PixelFX](https://github.com/patch-gg/pixelfx) when making particles for any product. Look for a suitable effect in a sibling `pixelfx` checkout. For example, run `node tools/render.mjs fire/spirit-flame --sheet` from that checkout. Record the revision, effect ID and any crop, palette or timing changes. Keep the baked artwork available to regular builds. Include applicable notices and licenses with redistributed assets. Custom drawings are also suitable when no preset fits.

Use Bedrock particle billboards for flames, embers and similar effects. Anchor each emitter to a locator on the moving part. Keep the physical structure in the rig and the effect out of its cubes. Use a separate persistent controller for continuous flames and timed events for bursts. Preview the exported sprite frames at the actual locators, check motion and state changes, and distinguish offline playback from a live Bedrock test.

## Attach a burst

Define a short-lived particle in RP/particles with an identifier and a texture. Map the alias spark to that identifier under particle_effects in the client description. Add `"particle_effects":{"0.5":{"effect":"spark","locator":"tip"}}` to the clip. Test one burst with the entity still and moving. Use emitter local space for particles meant to follow the locator. Leave a trail in world space. Keep persistent effects tied to state lifetime so repeated keyframes cannot accumulate endless emitters. For sound, map a client sound_effects alias to a sound event and trigger that alias once at contact.

For a beam along a world direction, set `facing_camera_mode` to `lookat_direction` and `direction` to `{"mode":"custom","custom_direction":[x,y,z]}`. The image runs along its X axis. Bedrock 1.26.71.1 draws the `direction_x` and `direction_z` modes from one side only. It rejects the direction mode `custom_direction` and a clip event with `bind_to_actor` set to true. View the beam from both sides in game.

## Animate a block texture

Stack four 16×16 frames vertically into a 16×64 PNG. Define studio_panel in RP/textures/terrain_texture.json under texture_data with textures set to textures/blocks/panel. Reference that key from the block material. Add this entry to the array in RP/textures/flipbook_textures.json.

```json
[
  {"atlas_tile":"studio_panel","flipbook_texture":"textures/blocks/panel",
   "ticks_per_frame":2,"frames":[0,1,2,3,2,1],"blend_frames":false}
]
```

Count frames downward from zero. The six steps take 12 ticks, or 0.6 seconds at 20 ticks per second. Mirror the frame layout in associated material maps. If static, check the atlas name, path, strip dimensions and selected tile variant. A regular item atlas icon will not inherit this terrain animation. For an animated block-item icon, test a flat item visual using the animated terrain material and inspect its GUI orientation. A shared terrain loop need not start at frame zero when a block changes state.

## Deliver a faithful GIF

For the example, export frames in the stated order at 10 centiseconds per step. Preserve repeated indices as holds. For a blended flipbook, render intermediate blended samples. For bones, render the textured model at each sample time with a fixed camera, crop and lighting. Sample a one-second loop at 20 fps at times 0 through 0.95 seconds. The next frame is the first pose again.

Quantize cumulative time to GIF centiseconds and take successive differences. For example, 24 fps needs a mixture of 4 and 5 centiseconds. Use a consistent palette and check for trails around transparent edges. Decode the GIF and compare duration, event frames and loop seam to the source. Keep one-shot timing explicit in the product README.

## Void Hollow death motion

Paint each eyelid pose at native resolution. Narrow the pupil as the upper and lower lids close together in straight rows across the full width of the eye. Reverse the drawings on summon, bring the energy markings up from darkness, and keep the iris open throughout idle. Dim and restore the iris and markings gently at rest. Peak at attack release and briefly dim on hit. Parent the drawings to the face and swap them without scaling. Use the shared timing in void_hollow/eyes.mjs. Preserve the silhouette of satellites, wing markings, inlays and crystals as three progressively weaker pulses fade into stone. Keep portal and projectile textures independent. Check the death GIF and full reel for each rig.
