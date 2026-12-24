# Eclipse Engine

A mechanical eclipse with a stepped iron shell, a recessed mechanical iris and twelve orbiting vanes on glowing rods. A violet dial turns behind the bezel.

The shrine once used twelve counterweights to keep the island afloat. When the star broke, they locked around its darkest fragment. The machine now mistakes every returning spark for a fault to erase.

![Eclipse Engine 3d](previews/eclipse_engine-3d.png)

[Blockbench project](eclipse_engine.bbmodel) · [Individual add-on](eclipse_engine.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

534 cubes · 77 bones · 256×492 atlas · [32×32 gallery icon](eclipse_engine.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Eclipse Engine night](previews/eclipse_engine-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

At rest the adult stands about 7.35 blocks tall. Its 497 body cubes exclude projectiles, portal parts and eye overlays. The [Eclipse Seed](../eclipse_seed/) has 130 body cubes.

<!-- clips:start -->

## Animation gallery · 7 clips

### All animations · 21.7 s

![eclipse_engine full animation reel](previews/eclipse_engine-all.gif)

summon → idle → fly ×2 → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/eclipse_engine-summon.gif) · 2.4 s · hold | [Idle](previews/eclipse_engine-idle.gif) · 3.2 s · loop |
|:---:|:---:|
| ![eclipse_engine summon](previews/eclipse_engine-summon.gif) | ![eclipse_engine idle](previews/eclipse_engine-idle.gif) |

| [Fly](previews/eclipse_engine-fly.gif) · 1.6 s · loop | [Attack](previews/eclipse_engine-attack.gif) · 4 s · hold |
|:---:|:---:|
| ![eclipse_engine fly](previews/eclipse_engine-fly.gif) | ![eclipse_engine attack](previews/eclipse_engine-attack.gif) |

| [Ranged](previews/eclipse_engine-ranged.gif) · 4 s · hold | [Hit](previews/eclipse_engine-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![eclipse_engine ranged](previews/eclipse_engine-ranged.gif) | ![eclipse_engine hit](previews/eclipse_engine-hit.gif) |

[Death](previews/eclipse_engine-death.gif) · 3.2 s · hold

![eclipse_engine death](previews/eclipse_engine-death.gif)

<!-- clips:end -->

## Combat and summoning

**Meridian laser** · Twelve vanes separate as the focusing collar turns. A white-hot beam burns through three violet rings.

Both attacks charge for 2 seconds and recover by 4 seconds.

**Satellite barrage** · The charges circle the eye and spiral forward in sequence.

The death clip runs for 3.2 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

Two swept ivory horns sit in sockets on the fixed brow. The twelve metal vanes turn continuously, advancing three slots each quarter turn. The inner dial counter-rotates at twice the speed. The vanes spread away from the shell before discharge.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:eclipse_engine ~ ~ ~14
/event entity @e[type=modelling:eclipse_engine,c=1] modelling:attack
/event entity @e[type=modelling:eclipse_engine,c=1] modelling:ranged
/damage @e[type=modelling:eclipse_engine,c=1] 1
/event entity @e[type=modelling:eclipse_engine,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Eclipse Engine front](previews/eclipse_engine-front.png) | ![Eclipse Engine back](previews/eclipse_engine-back.png) | ![Eclipse Engine left](previews/eclipse_engine-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Eclipse Engine right](previews/eclipse_engine-right.png) | ![Eclipse Engine top](previews/eclipse_engine-top.png) | ![Eclipse Engine bottom](previews/eclipse_engine-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Eclipse Engine texture](previews/eclipse_engine-texture.png) | ![Eclipse Engine icon](previews/eclipse_engine-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
