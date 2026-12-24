# Eclipse Seed

A suspended mechanical sphere built around a shuttered violet lens. Twelve independent teeth form its outer escapement.

Each new engine starts as a seed with twelve square teeth. It learns to hold its orbit by following the larger machine around the shrine.

![Eclipse Seed 3d](previews/eclipse_seed-3d.png)

[Blockbench project](eclipse_seed.bbmodel) · [Individual add-on](eclipse_seed.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

167 cubes · 70 bones · 512×256 atlas · [32×32 gallery icon](eclipse_seed.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Eclipse Seed night](previews/eclipse_seed-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

This juvenile retains the original Eclipse Engine geometry and texture. Bedrock displays it at one third scale. The gallery camera frames it independently. See the [adult form](../eclipse_engine/).

<!-- clips:start -->

## Animation gallery · 7 clips

### All animations · 22.5 s

![eclipse_seed full animation reel](previews/eclipse_seed-all.gif)

summon → idle → fly ×2 → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/eclipse_seed-summon.gif) · 2.4 s · hold | [Idle](previews/eclipse_seed-idle.gif) · 4 s · loop |
|:---:|:---:|
| ![eclipse_seed summon](previews/eclipse_seed-summon.gif) | ![eclipse_seed idle](previews/eclipse_seed-idle.gif) |

| [Fly](previews/eclipse_seed-fly.gif) · 1.6 s · loop | [Attack](previews/eclipse_seed-attack.gif) · 4 s · hold |
|:---:|:---:|
| ![eclipse_seed fly](previews/eclipse_seed-fly.gif) | ![eclipse_seed attack](previews/eclipse_seed-attack.gif) |

| [Ranged](previews/eclipse_seed-ranged.gif) · 4 s · hold | [Hit](previews/eclipse_seed-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![eclipse_seed ranged](previews/eclipse_seed-ranged.gif) | ![eclipse_seed hit](previews/eclipse_seed-hit.gif) |

[Death](previews/eclipse_seed-death.gif) · 3.2 s · hold

![eclipse_seed death](previews/eclipse_seed-death.gif)

<!-- clips:end -->

## Combat and summoning

**Meridian laser** · The outer teeth separate as the lens focuses. A white-hot beam burns through three violet collars.

Both attacks charge for 2 seconds and recover by 4 seconds.

**Satellite barrage** · The charges circle the eye and spiral forward in sequence.

The death clip runs for 3.2 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

The inner housing rises before the outer teeth. The governor turns faster during flight.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:eclipse_seed ~ ~ ~14
/event entity @e[type=modelling:eclipse_seed,c=1] modelling:attack
/event entity @e[type=modelling:eclipse_seed,c=1] modelling:ranged
/damage @e[type=modelling:eclipse_seed,c=1] 1
/event entity @e[type=modelling:eclipse_seed,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Eclipse Seed front](previews/eclipse_seed-front.png) | ![Eclipse Seed back](previews/eclipse_seed-back.png) | ![Eclipse Seed left](previews/eclipse_seed-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Eclipse Seed right](previews/eclipse_seed-right.png) | ![Eclipse Seed top](previews/eclipse_seed-top.png) | ![Eclipse Seed bottom](previews/eclipse_seed-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Eclipse Seed texture](previews/eclipse_seed-texture.png) | ![Eclipse Seed icon](previews/eclipse_seed-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
