# Void Watcher

A floating, square-eyed monster with an obsidian shell and four violet satellites. The satellites draw together around a bright charge, then scatter as the eye fires. The projectile is a model part. Violet dust comes from five short-lived Bedrock particle effects attached to two locators.

![Void Watcher with four satellites](previews/void_watcher-3d.png)

[Blockbench project with particle files](void_watcher-blockbench.zip) · [Model only](void_watcher.bbmodel) · [Bedrock add-on](void_watcher.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/)

## Idle · 4 seconds

![Looping hover](previews/void_watcher-idle.gif)

The eye floats through two breaths per loop. Each satellite drifts in depth on a different phase while violet dust rises, shrinks and fades around the shell.

## Attack · 2.8 seconds

![Delayed charge, growing orb, launch and recoil](previews/void_watcher-attack.gif)

| Time | Action |
| --- | --- |
| 0–0.45 s | The shell draws back and the satellites open. The projectile stays hidden. |
| 0.45–1.95 s | Six waves of dust converge at the muzzle. The orb grows continuously from zero to 1.75 times its base size. |
| 1.95–2.45 s | The orb launches along local −Z. The eye kicks back and the satellites spread. |
| 2.45–2.8 s | The invisible bolt resets while the body returns to its starting pose. |

The projectile is animated geometry. It has no targeting AI, damage or independent collision.

## Hit · 0.6 seconds

![Impact and damped recovery against a fixed base pose](previews/void_watcher-hit.gif)

The shell recoils, the satellites follow 0.05 seconds later and the rig settles after a small overshoot. This additive layer leaves the base animation clock running. A hit during charging does not restart the attack. The standalone preview uses a fixed idle pose to isolate the response.

## Death · 0.95 seconds

![Collapse and fragmentation](previews/void_watcher-death.gif)

The satellites fold inward, then burst outward as the eye spins and shrinks. The death state takes priority over attack and idle. It hides the bolt immediately and holds the final collapsed pose. GIFs repeat for review. The death state has no return transition.

## Transition review · 6.8 seconds

![Continuous view of attack, hits, recovery and death](previews/void_watcher-sequence.gif)

The camera stays fixed. Attack starts at 1.2 s, a hit lands during charging at 1.95 s, the projectile launches at 3.15 s, idle resumes at 4 s, another hit lands at 4.55 s and death begins at 5.6 s. The GIF restarts after a short empty interval.

The offline sampler freezes the outgoing pose and blends toward the incoming clip over 0.20 s from idle or 0.25 s from attack. It fades an interrupted hit over 0.10 s. The test checks positions, rotations and scales on either side of 141 sampled boundaries, including 16 idle phases and six interrupted attack times. The bolt is excluded from continuity comparisons because death deliberately hides it. Separate tests check the charge delay, growth, release, hit recovery and final scale.

## Purple dust in Blockbench

![Enlarged dust sprite](previews/void_watcher-dust.png)

Extract the [editor ZIP](void_watcher-blockbench.zip) before opening the project. Keep the RP directory beside the model. The model embeds its own atlas, while the Effects track references external particle JSON files. Each definition uses the same [8×8 RGBA sprite](RP/textures/particle/void_dust.png).

In desktop Blockbench, open the extracted project, enter **Animate**, select the idle clip and press Play. Expand **Effects → Particle**. If a keyframe has lost its file reference, select it and use **Select Keyframe File** with the corresponding JSON below. Keep the short effect alias and locator unchanged. Edit mode alone shows the geometry at rest.

| Effect file | Locator | Emission |
| --- | --- | --- |
| [dust_drift](RP/particles/dust_drift.particle.json) | dust_center | Five particles per burst, every quarter second during idle and at the ends of attack. |
| [dust_focus](RP/particles/dust_focus.particle.json) | dust_muzzle | Seven particles per inward pulse starting at 0.45 s. |
| [dust_release](RP/particles/dust_release.particle.json) | dust_muzzle | 24 particles move outward at launch. |
| [dust_impact](RP/particles/dust_impact.particle.json) | dust_center | 15 particles at 0.05 s into hit recoil. |
| [dust_shatter](RP/particles/dust_shatter.particle.json) | dust_center | 54 particles at 0.50 s into the collapse. |

The [client entity](RP/entity/void_watcher.entity.json) binds each alias to its namespaced effect. Each burst expires independently. No looping emitter accumulates across animation cycles. The gallery samples the exported definitions with Wintersky 1.4.0, using a fixed random seed for repeatability. A software renderer projects each sprite against the model depth buffer. The idle preview includes residual particles from the preceding loop. Actual random positions and lighting can vary. The views at rest exclude animation effects.

The editor workflow follows the [Blockbench effects guide](https://blockbench.net/wiki/guides/minecraft-particles-sounds/).

## Test in Bedrock

Open the saved project in Blockbench and select **Animate**. Play the four clips individually or layer hit over idle or attack. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

Run each command separately. Use the damage command while the orb grows to test a hit during attack. The last command plays the death sequence and removes the nearest watcher after 1.25 seconds.

```mcfunction
/summon modelling:void_watcher ~ ~1 ~4
/event entity @e[type=modelling:void_watcher,c=1] modelling:attack
/damage @e[type=modelling:void_watcher,c=1] 1
/event entity @e[type=modelling:void_watcher,c=1] modelling:death
```

The [controllers](RP/animation_controllers/void_watcher.json) drive the [clips](RP/animations/void_watcher.animation.json) using synchronized properties and the hurt and alive queries. The manual death event allows the entire clip to play before despawning. Natural death can be limited by the engine's removal timing. Test both cases separately.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/void_watcher-front.png) | ![Back](previews/void_watcher-back.png) | ![Left](previews/void_watcher-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/void_watcher-right.png) | ![Top](previews/void_watcher-top.png) | ![Bottom](previews/void_watcher-bottom.png) |

## Texture and icon

| [64×64 atlas](RP/textures/entity/void_watcher.png) | [16×16 project icon](void_watcher.png) |
|:---:|:---:|
| ![Enlarged texture](previews/void_watcher-texture.png) | ![Enlarged project icon](previews/void_watcher-icon.png) |

The [geometry](RP/models/entity/void_watcher.geo.json) has 6 bones, 9 cubes and 2 locators. The central cube is 16 units wide. The four satellites are 8 units wide. The three outer volumes of the projectile share a UV island. The project icon is separate from the two-color spawn egg.

## Rebuild and check

With Node.js 22 or later, run `npm ci` in this directory. Run `npm test` to compare the exported geometry, embedded texture, keyframes, package contents and decoded GIF timings. Run `node render.mjs` to render the exported pack. The renderer assumes axis-aligned rest geometry, independent bones, uniform scale and linear keyframes.

`npm run build` regenerates the model, packs, archive and previews from the scripts. Preserve manual edits before rebuilding. The previews use offline lighting and sample the clips at 20 fps with simulated transitions in the sequence preview. The live Blockbench viewport and in-game rendering remain unverified.
