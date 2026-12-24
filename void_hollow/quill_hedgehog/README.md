# Quill Hedgehog

A small round hedgehog under a dome of layered quills, basalt at the root and violet at the point. A few old quills glow at the tip.

A hedgehog grows a new crystal quill for every shard it carries home. The oldest ones glow so brightly that they sleep in burrows to keep the moths away.

![Quill Hedgehog 3d](previews/quill_hedgehog-3d.png)

[Blockbench project](quill_hedgehog.bbmodel) · [Individual add-on](quill_hedgehog.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

132 cubes · 71 bones · 256×256 atlas · [32×32 gallery icon](quill_hedgehog.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Quill Hedgehog night](previews/quill_hedgehog-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 20.8 s

![quill_hedgehog full animation reel](previews/quill_hedgehog-all.gif)

summon → idle → walk ×3 → run ×5 → jump → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/quill_hedgehog-summon.gif) · 1.2 s · hold | [Idle](previews/quill_hedgehog-idle.gif) · 5 s · loop |
|:---:|:---:|
| ![quill_hedgehog summon](previews/quill_hedgehog-summon.gif) | ![quill_hedgehog idle](previews/quill_hedgehog-idle.gif) |

| [Walk](previews/quill_hedgehog-walk.gif) · 0.8 s · loop | [Run](previews/quill_hedgehog-run.gif) · 0.4 s · loop |
|:---:|:---:|
| ![quill_hedgehog walk](previews/quill_hedgehog-walk.gif) | ![quill_hedgehog run](previews/quill_hedgehog-run.gif) |

| [Jump](previews/quill_hedgehog-jump.gif) · 0.5 s · hold | [Attack](previews/quill_hedgehog-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![quill_hedgehog jump](previews/quill_hedgehog-jump.gif) | ![quill_hedgehog attack](previews/quill_hedgehog-attack.gif) |

| [Ranged](previews/quill_hedgehog-ranged.gif) · 2.8 s · hold | [Hit](previews/quill_hedgehog-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![quill_hedgehog ranged](previews/quill_hedgehog-ranged.gif) | ![quill_hedgehog hit](previews/quill_hedgehog-hit.gif) |

[Death](previews/quill_hedgehog-death.gif) · 2.4 s · hold

![quill_hedgehog death](previews/quill_hedgehog-death.gif)

<!-- clips:end -->

## Combat and summoning

The hedgehog tucks into a ball, springs forward in one full somersault, hits with its bristling quills, bounces off and rolls home.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Quill volley** · Rift shards form a fan before spreading out in flight.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

Tiny feet patter under the round body. The quills bounce a little behind every step.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:quill_hedgehog ~ ~ ~4
/event entity @e[type=modelling:quill_hedgehog,c=1] modelling:attack
/event entity @e[type=modelling:quill_hedgehog,c=1] modelling:ranged
/damage @e[type=modelling:quill_hedgehog,c=1] 1
/event entity @e[type=modelling:quill_hedgehog,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Quill Hedgehog front](previews/quill_hedgehog-front.png) | ![Quill Hedgehog back](previews/quill_hedgehog-back.png) | ![Quill Hedgehog left](previews/quill_hedgehog-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Quill Hedgehog right](previews/quill_hedgehog-right.png) | ![Quill Hedgehog top](previews/quill_hedgehog-top.png) | ![Quill Hedgehog bottom](previews/quill_hedgehog-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Quill Hedgehog texture](previews/quill_hedgehog-texture.png) | ![Quill Hedgehog icon](previews/quill_hedgehog-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
