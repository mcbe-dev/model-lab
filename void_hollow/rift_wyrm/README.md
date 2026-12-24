# Rift Wyrm

An adult Rift Wyrm carries a crown of swept horns, a hinged furnace jaw and two ribbed wings veined with violet fire.

The Wyrm nested beneath the island long before the star fell. It swallowed the hottest fragment. Each breath now opens another fissure, and its wings scatter molten shards over the garden.

![Rift Wyrm 3d](previews/rift_wyrm-3d.png)

[Blockbench project](rift_wyrm.bbmodel) · [Individual add-on](rift_wyrm.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

561 cubes · 92 bones · 512×512 atlas · [32×32 gallery icon](rift_wyrm.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Rift Wyrm night](previews/rift_wyrm-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

At rest the adult stands about 7.1 blocks tall. Its 524 body cubes exclude projectiles, portal parts and eye overlays. The [Rift Wyrmling](../rift_wyrmling/) has 123 body cubes.

<!-- clips:start -->

## Animation gallery · 7 clips

### All animations · 22.5 s

![rift_wyrm full animation reel](previews/rift_wyrm-all.gif)

summon → idle → fly ×2 → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/rift_wyrm-summon.gif) · 2.4 s · hold | [Idle](previews/rift_wyrm-idle.gif) · 4 s · loop |
|:---:|:---:|
| ![rift_wyrm summon](previews/rift_wyrm-summon.gif) | ![rift_wyrm idle](previews/rift_wyrm-idle.gif) |

| [Fly](previews/rift_wyrm-fly.gif) · 1.6 s · loop | [Attack](previews/rift_wyrm-attack.gif) · 4 s · hold |
|:---:|:---:|
| ![rift_wyrm fly](previews/rift_wyrm-fly.gif) | ![rift_wyrm attack](previews/rift_wyrm-attack.gif) |

| [Ranged](previews/rift_wyrm-ranged.gif) · 4 s · hold | [Hit](previews/rift_wyrm-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![rift_wyrm ranged](previews/rift_wyrm-ranged.gif) | ![rift_wyrm hit](previews/rift_wyrm-hit.gif) |

[Death](previews/rift_wyrm-death.gif) · 3.2 s · hold

![rift_wyrm death](previews/rift_wyrm-death.gif)

<!-- clips:end -->

## Combat and summoning

**Nightfall breath** · The wings brace and the jaw opens. A widening torrent of violet fire rolls out between the fangs.

Both attacks charge for 2 seconds and recover by 4 seconds.

**Meteor clutch** · The charges rise in staggered arcs and descend together across a broad front.

The death clip runs for 3.2 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

The shoulders lift before the wing tips. The neck steadies the eye while a wave runs along eleven tail joints to the split blade.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:rift_wyrm ~ ~ ~14
/event entity @e[type=modelling:rift_wyrm,c=1] modelling:attack
/event entity @e[type=modelling:rift_wyrm,c=1] modelling:ranged
/damage @e[type=modelling:rift_wyrm,c=1] 1
/event entity @e[type=modelling:rift_wyrm,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Rift Wyrm front](previews/rift_wyrm-front.png) | ![Rift Wyrm back](previews/rift_wyrm-back.png) | ![Rift Wyrm left](previews/rift_wyrm-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Rift Wyrm right](previews/rift_wyrm-right.png) | ![Rift Wyrm top](previews/rift_wyrm-top.png) | ![Rift Wyrm bottom](previews/rift_wyrm-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Rift Wyrm texture](previews/rift_wyrm-texture.png) | ![Rift Wyrm icon](previews/rift_wyrm-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
