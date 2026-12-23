# Void Watcher

The night the star broke, the Watcher sent one satellite to each edge of the garden. Three came back with the sound of crystal. The fourth still listens for the note that will wake the Eye Reliquary.

A floating, square-eyed monster with a carved basalt shell, two stepped ivory horns and four violet satellites. A raised frame surrounds the sunk eye, stepped armor covers the eight corners and a matte violet seam runs around the waist between overlapping plates. Each satellite repeats the frame and the seam at half size, and each has lost a different corner. The horns are attached only to the central cube. The satellites draw together around a bright charge, then scatter as the eye fires. An animated locator carries a camera-facing PixelFX orb. The resource pack references the built-in Minecraft falling dust effect and sets its tint to purple.

![Void Watcher with four satellites](previews/void_watcher-3d.png)

![Low-light rendering of the Watcher](previews/void_watcher-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). Only the iris and the four satellite inlays emit. Blockbench uses opaque editor colors.

[Void Hollow collection](../) · [Blockbench project](void_watcher.bbmodel) · [Bedrock add-on](void_watcher.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/)

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 16.45 s

![void_watcher full animation reel](previews/void_watcher-all.gif)

summon → idle → glide ×2 → attack → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/void_watcher-summon.gif) · 2.4 s · hold | [Idle](previews/void_watcher-idle.gif) · 4 s · loop |
|:---:|:---:|
| ![void_watcher summon](previews/void_watcher-summon.gif) | ![void_watcher idle](previews/void_watcher-idle.gif) |

| [Glide](previews/void_watcher-glide.gif) · 1.6 s · loop | [Attack](previews/void_watcher-attack.gif) · 2.8 s · hold |
|:---:|:---:|
| ![void_watcher glide](previews/void_watcher-glide.gif) | ![void_watcher attack](previews/void_watcher-attack.gif) |

| [Hit](previews/void_watcher-hit.gif) · 0.6 s · hold | [Death](previews/void_watcher-death.gif) · 2.4 s · hold |
|:---:|:---:|
| ![void_watcher hit](previews/void_watcher-hit.gif) | ![void_watcher death](previews/void_watcher-death.gif) |

<!-- clips:end -->

## Summon · 2.4 seconds

The spiral opens on the ground. Twelve PixelFX frames animate the surface. A second twelve-frame sequence gathers around the bolt and disperses at release. The eye opens from 0.65 to 1.55 seconds. Satellite markings brighten in five steps from 1.40 to 2.20 seconds. The horned core rises alone and settles by 1.20 s. The four satellites start inside its opaque shell. The upper pair slides out through the flanks at 1.30 s, the lower pair follows at 1.45 s, and all four swing up or down to their posts and settle into the first hover pose at 2.40 s. The portal has closed before the satellites emerge. Summon on a solid floor for the occlusion shown here. In midair the portion below the rift can be visible.

## Idle · 4 seconds

The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. A hit temporarily overrides the charge light. The current charge phase resumes after recovery.

The eye floats through two breaths per loop. Each satellite draws its own slow figure of eight at its own radius and repeats the breath of the core a moment later while purple dust falls from points around the shell.

## Glide · 1.6 seconds

When moved horizontally or vertically, the eye pitches forward and the satellites string out behind it at four different distances. It returns to hovering at rest. The demonstration entity has no autonomous flight path.

## Attack · 2.8 seconds

| Time | Action |
| --- | --- |
| 0–0.45 s | The shell draws back and the satellites swing outward. The projectile stays hidden. |
| 0.45–1.95 s | Dust appears at alternating points around the muzzle. The orb grows continuously from zero to 1.75 times its base size. |
| 1.95–2.45 s | The orb launches along local −Z. The eye kicks back and throws the satellites outward. They swing past the shell and settle. |
| 2.45–2.8 s | The invisible bolt resets while the body returns to its starting pose. |

The projectile is a visual effect. It has no targeting AI, damage or independent collision.

## Hit · 0.6 seconds

The shell recoils, the upper satellites follow 0.05 seconds later, the lower ones 0.1 seconds later, and the rig settles after a small overshoot. This additive layer leaves the base animation clock running. A hit during charging does not restart the attack. The standalone preview uses a fixed idle pose to isolate the response.

## Death · 2.4 seconds

![Fixed front view of the eye and satellite lights](previews/void_watcher-closure.gif)

The front view holds the body still to show the eye closing. Ten pixel drawings show the upper and lower lids moving together in straight horizontal rows. The pupil narrows from the top as violet iris pixels fill the space around it. A straight violet line remains at 0.95 seconds. The four satellites retain their square markings through three successively weaker pulses and go dark at 1 second. The pack and GIFs show the pulses. The editable Blockbench timeline shows the eye drawings alone.

The shell rolls onto its side. The satellites lose their hold one after another, the lower pair first. Each falls, tumbles, bounces once and sinks through a rotating portal at full size. The core follows them below the floor by 2 seconds. The portal closes at 2.4 seconds. The death state takes priority over attack and idle. It hides the bolt immediately and holds the final pose below the floor. GIFs repeat for review. The death state has no return transition.

## Transition review · 8.25 seconds

![Continuous view of attack, hits, recovery and death](previews/void_watcher-sequence.gif)

The camera stays fixed. Attack starts at 1.2 s, a hit lands during charging at 1.95 s, the projectile launches at 3.15 s, idle resumes at 4 s, another hit lands at 4.55 s and death begins at 5.6 s. The GIF restarts after a short hold after the portal closes. This focused combat study starts in idle. The complete reel above includes the portal arrival and glide.

The offline sampler freezes the outgoing pose and blends toward the incoming clip over 0.18 s from idle or 0.25 s from attack. It fades an interrupted hit over 0.10 s. The test checks positions, rotations and scales on either side of 141 sampled boundaries, including 16 idle phases and six interrupted attack times. The bolt is excluded from continuity comparisons because death deliberately hides it. Separate tests check the charge delay, growth, release, hit recovery and final scale.

## Vanilla purple dust

The [client entity](RP/entity/void_watcher.entity.json) maps the local alias `purple_dust` to `minecraft:falling_dust`. Each dust event passes a purple tint directly to the emitter. The add-on defines its own orb particle and leaves vanilla dust unchanged. The shader, sprite, lifetime and downward motion come from the installed game.

```json
{
  "effect": "purple_dust",
  "locator": "dust_2",
  "pre_effect_script": "variable.color.r = 0.72; variable.color.g = 0.14; variable.color.b = 1.0;"
}
```

Each dust event emits one particle. Twelve locators surround the core and four sit in front of the eye. Summon emits 12. Idle emits 24 particles over four seconds. Glide emits 12 per cycle. Attack emits 16 around the core plus a short trail from the moving orb, hit emits four and death emits ten. Particles fall from their spawn locations. The animated projectile and satellites keep their previous timing.

The Blockbench project stores the keyframes, aliases, locators and scripts without a local particle file. Blockbench may show only the rig unless a local copy of the matching vanilla falling_dust.json is assigned to the Effects track for preview. No separate editor archive is needed.

The gallery samples the original 128×128 vanilla sheet from the external MCP cache. The renderer selects one of eight 8×8 frames by normalized age, evaluates size and rotation with MolangJS, multiplies the sampled color by the event tint and depth-tests the sprite against the model. A fixed seed makes the preview repeatable. The six static views exclude animation effects. World lighting, collision and exact engine randomness are outside this offline preview.

The tint channels and motion are based on Mojang's [Bedrock 1.21.90 sample](https://github.com/Mojang/bedrock-samples/blob/v1.21.90.3/resource_pack/particles/falling_dust.json) and [later sample](https://github.com/Mojang/bedrock-samples/blob/8f675ac1018d3c170a8cc1027421275c7867ad2b/resource_pack/particles/falling_dust.json).

## Test in Bedrock

Open the saved project in Blockbench and select **Animate**. Play the six clips individually or layer hit over idle or attack. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

Run each command separately. Use the damage command while the orb grows to test a hit during attack. The last command plays the death sequence and removes the nearest watcher after 2.65 seconds.

```mcfunction
/summon modelling:void_watcher ~ ~ ~4
/event entity @e[type=modelling:void_watcher,c=1] modelling:attack
/damage @e[type=modelling:void_watcher,c=1] 1
/event entity @e[type=modelling:void_watcher,c=1] modelling:death
```

The [controllers](RP/animation_controllers/void_watcher.json) drive the [clips](RP/animations/void_watcher.animation.json) using synchronized properties and the hurt and alive queries. The manual death event and a natural kill both play the entire clip before despawning. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The watcher ignores further damage and cannot attack while it dies. It regains gravity, so a watcher hovering above the floor drops onto it before sinking into the portal.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/void_watcher-front.png) | ![Back](previews/void_watcher-back.png) | ![Left](previews/void_watcher-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/void_watcher-right.png) | ![Top](previews/void_watcher-top.png) | ![Bottom](previews/void_watcher-bottom.png) |

## Texture and icon

| [208×308 atlas](RP/textures/entity/void_watcher.png) | [16×16 project icon](void_watcher.png) |
|:---:|:---:|
| ![Enlarged texture](previews/void_watcher-texture.png) | ![Enlarged project icon](previews/void_watcher-icon.png) |

The [geometry](RP/models/entity/void_watcher.geo.json) has 41 bones, 59 solid cubes, 10 eye planes, 24 effect planes and 17 locators. The central cube is 16 units wide under one unit of armor. [shell.mjs](shell.mjs) lists every box with its paint rule. Each three-piece ivory horn rises four units above the violet roof plates. The square iris keeps one catchlight and sits two units behind its frame. Each [eye drawing](../eyes.mjs) occupies a separate 12×12 patch. The animation brings one patch at a time to the surface of the core before revealing the painted seam. The four satellites fill 8 units each way. A separate 12-frame sheet animates the orb. The project icon is separate from the two-color spawn egg.

## Rebuild and check

With Node.js 22 or later, run `npm ci` at the repository root. Run `npm test` to compare the exported geometry, embedded texture, keyframes, package contents and decoded GIF timings. Rendering uses the [Blockbench MCP particle resolver](https://github.com/mcbe-dev/blockbench-mcp/commit/e15402573474ed78601e3e27e689521eb8f6b375). Place the MCP checkout beside this repository or set BLOCKBENCH_MCP_DIR to its absolute directory. From the product directory, populate the external cache once and run the offline renderer.

```powershell
node ../../../blockbench-mcp/vanilla-particle.mjs v1.21.90.3 minecraft:falling_dust
node render.mjs
```

When using a custom MCP directory, replace the CLI path above accordingly. The reader verifies the pinned sample revision and both file hashes. A missing cache stops the render. The original sheet and effect definition stay outside the add-on and repository.
 The [clearance test](horns.mjs) checks the oriented boxes of the four satellites against the shell, the horns and each other at 40 samples per second, and again through state changes and hits. During arrival it checks only the horns until all four satellites have left the shell. The renderer assumes axis-aligned rest geometry, parented eye drawings, uniform body scale and linear keyframes.

`npm run build` regenerates the model, packs, archive and previews from the scripts. Preserve manual edits before rebuilding. The previews use offline lighting and sample the clips at 20 fps with simulated transitions in the sequence preview. The live Blockbench viewport and in-game rendering remain unverified.
