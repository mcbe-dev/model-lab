# Veil Ray

A basalt manta with huge violet cape wings, two curled head fins and a whip tail with a crystal sting. It glides through the dark like a falling cloth.

The ray glides across the island edge where the dark is deepest. Its cape catches the drifting crystal dust and carries it back over the garden.

![Veil Ray 3d](previews/veil_ray-3d.png)

[Blockbench project](veil_ray.bbmodel) · [Individual add-on](veil_ray.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

103 cubes · 69 bones · 512×148 atlas · [32×32 gallery icon](veil_ray.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Veil Ray night](previews/veil_ray-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 7 clips

### All animations · 18.2 s

![veil_ray full animation reel](previews/veil_ray-all.gif)

summon → idle → fly ×2 → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/veil_ray-summon.gif) · 1.2 s · hold | [Idle](previews/veil_ray-idle.gif) · 4 s · loop |
|:---:|:---:|
| ![veil_ray summon](previews/veil_ray-summon.gif) | ![veil_ray idle](previews/veil_ray-idle.gif) |

| [Fly](previews/veil_ray-fly.gif) · 1.8 s · loop | [Attack](previews/veil_ray-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![veil_ray fly](previews/veil_ray-fly.gif) | ![veil_ray attack](previews/veil_ray-attack.gif) |

| [Ranged](previews/veil_ray-ranged.gif) · 2.8 s · hold | [Hit](previews/veil_ray-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![veil_ray ranged](previews/veil_ray-ranged.gif) | ![veil_ray hit](previews/veil_ray-hit.gif) |

[Death](previews/veil_ray-death.gif) · 2.4 s · hold

![veil_ray death](previews/veil_ray-death.gif)

<!-- clips:end -->

## Combat and summoning

The ray raises both wings until the tips nearly meet above its back, holds still, then slaps them down so hard that the blow throws it up and forward.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Veil wave** · The charges circle the eye and spiral forward in sequence.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

A wave rolls through the four links of each wing from the shoulder to the tip. The body heaves against the stroke and the tail follows last.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:veil_ray ~ ~ ~4
/event entity @e[type=modelling:veil_ray,c=1] modelling:attack
/event entity @e[type=modelling:veil_ray,c=1] modelling:ranged
/damage @e[type=modelling:veil_ray,c=1] 1
/event entity @e[type=modelling:veil_ray,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Veil Ray front](previews/veil_ray-front.png) | ![Veil Ray back](previews/veil_ray-back.png) | ![Veil Ray left](previews/veil_ray-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Veil Ray right](previews/veil_ray-right.png) | ![Veil Ray top](previews/veil_ray-top.png) | ![Veil Ray bottom](previews/veil_ray-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Veil Ray texture](previews/veil_ray-texture.png) | ![Veil Ray icon](previews/veil_ray-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
