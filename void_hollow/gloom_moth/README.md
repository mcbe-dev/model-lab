# Gloom Moth

A nocturnal pollinator drawn to the luminous gills of Duskcap. Four spotted wings fold around its violet face.

Violet crystals trace the veins of its wings. With each visit to a Duskcap it brushes violet pollen onto the next, lighting a path through the garden.

![Gloom Moth 3d](previews/gloom_moth-3d.png)

[Blockbench project](gloom_moth.bbmodel) · [Individual add-on](gloom_moth.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

110 cubes · 64 bones · 256×256 atlas · [32×32 gallery icon](gloom_moth.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Gloom Moth night](previews/gloom_moth-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 7 clips

### All animations · 17 s

![gloom_moth full animation reel](previews/gloom_moth-all.gif)

summon → idle → fly ×4 → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/gloom_moth-summon.gif) · 1.2 s · hold | [Idle](previews/gloom_moth-idle.gif) · 4 s · loop |
|:---:|:---:|
| ![gloom_moth summon](previews/gloom_moth-summon.gif) | ![gloom_moth idle](previews/gloom_moth-idle.gif) |

| [Fly](previews/gloom_moth-fly.gif) · 0.6 s · loop | [Attack](previews/gloom_moth-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![gloom_moth fly](previews/gloom_moth-fly.gif) | ![gloom_moth attack](previews/gloom_moth-attack.gif) |

| [Ranged](previews/gloom_moth-ranged.gif) · 2.8 s · hold | [Hit](previews/gloom_moth-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![gloom_moth ranged](previews/gloom_moth-ranged.gif) | ![gloom_moth hit](previews/gloom_moth-hit.gif) |

[Death](previews/gloom_moth-death.gif) · 2.4 s · hold

![gloom_moth death](previews/gloom_moth-death.gif)

<!-- clips:end -->

## Combat and summoning

The wings lift, fold into a narrow dive and flare on recovery.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Moth dust** · Rift shards form a fan before spreading out in flight.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

The wings beat faster in flight and the tails follow with a delay.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:gloom_moth ~ ~ ~4
/event entity @e[type=modelling:gloom_moth,c=1] modelling:attack
/event entity @e[type=modelling:gloom_moth,c=1] modelling:ranged
/damage @e[type=modelling:gloom_moth,c=1] 1
/event entity @e[type=modelling:gloom_moth,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Gloom Moth front](previews/gloom_moth-front.png) | ![Gloom Moth back](previews/gloom_moth-back.png) | ![Gloom Moth left](previews/gloom_moth-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Gloom Moth right](previews/gloom_moth-right.png) | ![Gloom Moth top](previews/gloom_moth-top.png) | ![Gloom Moth bottom](previews/gloom_moth-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Gloom Moth texture](previews/gloom_moth-texture.png) | ![Gloom Moth icon](previews/gloom_moth-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
