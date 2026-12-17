# Void Watcher

A floating, square-eyed monster with an obsidian shell and four violet satellites. The satellites draw together around a bright charge, then scatter as the eye fires. The projectile and eight sparks are animated model parts, so the whole performance is editable in Blockbench.

![Void Watcher with four satellites](previews/void_watcher-3d.png)

[Editable Blockbench project](void_watcher.bbmodel) · [Bedrock add-on](void_watcher.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/)

## Idle · 4 seconds

![Looping hover](previews/void_watcher-idle.gif)

The eye floats through two breaths per loop. Each satellite drifts in depth on a different phase while the motes complete one orbit.

## Attack · 1.6 seconds

![Charge, launch, recoil and recovery](previews/void_watcher-attack.gif)

| Time | Action |
| --- | --- |
| 0–0.55 s | The shell draws back and the satellites close in. |
| 0.55–0.8 s | The motes converge and the stepped energy orb expands. |
| 0.8–1.3 s | The orb shoots forward along local −Z. The core recoils and sparks fan out. |
| 1.3–1.6 s | The projectile disappears and the satellites return to their starting positions. |

The GIF repeats for review. The in-game event plays one attack at a time. This is a visual model study with no targeting AI, damage or independent projectile physics.

## Test the animation

Open the saved project in Blockbench and select **Animate**. Play the clips ending in `.idle` and `.attack` separately. For a world test, import the add-on or install the two pack directories. Enable both packs and commands. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:void_watcher ~ ~1 ~4
/event entity @e[type=modelling:void_watcher,c=1] modelling:attack
```

The summoned entity hovers in place. Allow the attack to finish before triggering it again. The BP sets a synchronized Boolean and clears it after 1.6 seconds. The [client controller](RP/animation_controllers/void_watcher.json) selects the [animation](RP/animations/void_watcher.animation.json).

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

The [geometry](RP/models/entity/void_watcher.geo.json) has 14 bones and 17 cubes. The central cube is 16 units wide. The four satellites are 8 units wide. The sparks share a UV island, as do the three outer volumes of the projectile. The project icon is separate from the two-color spawn egg.

## Rebuild and check

With Node.js 22 or later, run `npm ci` in this directory. Run `npm test` to compare the exported geometry, embedded texture, keyframes, package contents and decoded GIF timings. Run `node render.mjs` to render the exported pack. The renderer assumes axis-aligned rest geometry, independent bones, uniform scale and linear keyframes.

`npm run build` regenerates the model, packs, archive and previews from the scripts. Preserve manual edits before rebuilding. The previews use offline lighting and sample the clips at 20 fps without controller transitions. Bedrock import, gameplay and rendering have not been verified in a live world.
