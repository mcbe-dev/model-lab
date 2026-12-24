# Void Mole

A plump star-nosed mole in basalt velvet with enormous outward-turned spade paws. A star of little feelers around its wet nose sniffs out buried shards.

Moles loosen the soil under the planters so new shards can root. A pink nose in the moss means the next crop is close.

![Void Mole 3d](previews/void_mole-3d.png)

[Blockbench project](void_mole.bbmodel) · [Individual add-on](void_mole.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

110 cubes · 69 bones · 256×256 atlas · [32×32 gallery icon](void_mole.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Void Mole night](previews/void_mole-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.1 s

![void_mole full animation reel](previews/void_mole-all.gif)

summon → idle → walk ×3 → run ×4 → jump → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/void_mole-summon.gif) · 1.2 s · hold | [Idle](previews/void_mole-idle.gif) · 4.6 s · loop |
|:---:|:---:|
| ![void_mole summon](previews/void_mole-summon.gif) | ![void_mole idle](previews/void_mole-idle.gif) |

| [Walk](previews/void_mole-walk.gif) · 0.9 s · loop | [Run](previews/void_mole-run.gif) · 0.6 s · loop |
|:---:|:---:|
| ![void_mole walk](previews/void_mole-walk.gif) | ![void_mole run](previews/void_mole-run.gif) |

| [Jump](previews/void_mole-jump.gif) · 0.5 s · hold | [Attack](previews/void_mole-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![void_mole jump](previews/void_mole-jump.gif) | ![void_mole attack](previews/void_mole-attack.gif) |

| [Ranged](previews/void_mole-ranged.gif) · 2.8 s · hold | [Hit](previews/void_mole-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![void_mole ranged](previews/void_mole-ranged.gif) | ![void_mole hit](previews/void_mole-hit.gif) |

[Death](previews/void_mole-death.gif) · 2.4 s · hold

![void_mole death](previews/void_mole-death.gif)

<!-- clips:end -->

## Combat and summoning

The mole scoops the ground three times, rears up and lunges, clapping both spade paws together in front.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Grit spray** · Rift shards form a fan before spreading out in flight.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

The spade paws swim over the ground in alternating strokes while the body rocks forward on each pull and the hind feet patter. At speed both paws row together and the body slides.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:void_mole ~ ~ ~4
/event entity @e[type=modelling:void_mole,c=1] modelling:attack
/event entity @e[type=modelling:void_mole,c=1] modelling:ranged
/damage @e[type=modelling:void_mole,c=1] 1
/event entity @e[type=modelling:void_mole,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Void Mole front](previews/void_mole-front.png) | ![Void Mole back](previews/void_mole-back.png) | ![Void Mole left](previews/void_mole-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Void Mole right](previews/void_mole-right.png) | ![Void Mole top](previews/void_mole-top.png) | ![Void Mole bottom](previews/void_mole-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Void Mole texture](previews/void_mole-texture.png) | ![Void Mole icon](previews/void_mole-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
