# Shard Stag

A proud stag on long slender legs. Its wide antlers grow from basalt roots into glowing crystal tines, a violet mantle with fawn spots covers its back, and a hackle mane runs down the throat.

A stag sheds its crystal antlers once a year. The Sentinels set the fallen tines along the paths as markers for the night walk.

![Shard Stag 3d](previews/shard_stag-3d.png)

[Blockbench project](shard_stag.bbmodel) · [Individual add-on](shard_stag.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

121 cubes · 69 bones · 224×288 atlas · [32×32 gallery icon](shard_stag.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Shard Stag night](previews/shard_stag-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.8 s

![shard_stag full animation reel](previews/shard_stag-all.gif)

summon → idle → walk ×3 → run ×4 → jump → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/shard_stag-summon.gif) · 1.2 s · hold | [Idle](previews/shard_stag-idle.gif) · 5 s · loop |
|:---:|:---:|
| ![shard_stag summon](previews/shard_stag-summon.gif) | ![shard_stag idle](previews/shard_stag-idle.gif) |

| [Walk](previews/shard_stag-walk.gif) · 1 s · loop | [Run](previews/shard_stag-run.gif) · 0.6 s · loop |
|:---:|:---:|
| ![shard_stag walk](previews/shard_stag-walk.gif) | ![shard_stag run](previews/shard_stag-run.gif) |

| [Jump](previews/shard_stag-jump.gif) · 0.5 s · hold | [Attack](previews/shard_stag-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![shard_stag jump](previews/shard_stag-jump.gif) | ![shard_stag attack](previews/shard_stag-attack.gif) |

| [Ranged](previews/shard_stag-ranged.gif) · 2.8 s · hold | [Hit](previews/shard_stag-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![shard_stag ranged](previews/shard_stag-ranged.gif) | ![shard_stag hit](previews/shard_stag-hit.gif) |

[Death](previews/shard_stag-death.gif) · 2.4 s · hold

![shard_stag death](previews/shard_stag-death.gif)

<!-- clips:end -->

## Combat and summoning

The stag lowers its antlers, paws the floor twice, then charges and rakes them upwards in a sweeping arc.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Antler bloom** · The charges rise in staggered arcs and descend together across a broad front.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

A high-stepping walk that opens into a light bounding gallop. The neck absorbs the motion, so the antlers stay level.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:shard_stag ~ ~ ~4
/event entity @e[type=modelling:shard_stag,c=1] modelling:attack
/event entity @e[type=modelling:shard_stag,c=1] modelling:ranged
/damage @e[type=modelling:shard_stag,c=1] 1
/event entity @e[type=modelling:shard_stag,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Shard Stag front](previews/shard_stag-front.png) | ![Shard Stag back](previews/shard_stag-back.png) | ![Shard Stag left](previews/shard_stag-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Shard Stag right](previews/shard_stag-right.png) | ![Shard Stag top](previews/shard_stag-top.png) | ![Shard Stag bottom](previews/shard_stag-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Shard Stag texture](previews/shard_stag-texture.png) | ![Shard Stag icon](previews/shard_stag-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
