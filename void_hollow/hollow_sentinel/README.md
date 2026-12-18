# Hollow Sentinel

A towering guardian assembled from the same stone as the Eye Reliquary. Its paired fists float free of the shoulder plates.

The Sentinel keeps its fists raised until it hears the right knock. Three taps from a Duskcap Bun are enough to let a crystal caravan past.

![Hollow Sentinel 3d](previews/hollow_sentinel-3d.png)

[Blockbench project](hollow_sentinel.bbmodel) · [Individual add-on](hollow_sentinel.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

65 cubes · 15 bones · 128×128 atlas · [32×32 gallery icon](hollow_sentinel.png)

<!-- clips:start -->

## Animation gallery · 7 clips

### All animations · 13.45 s

![hollow_sentinel full animation reel](previews/hollow_sentinel-all.gif)

summon → idle → walk ×2 → run ×3 → attack → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/hollow_sentinel-summon.gif) · 1.2 s · once | [Idle](previews/hollow_sentinel-idle.gif) · 3.2 s · loop |
|:---:|:---:|
| ![hollow_sentinel summon](previews/hollow_sentinel-summon.gif) | ![hollow_sentinel idle](previews/hollow_sentinel-idle.gif) |

| [Walk](previews/hollow_sentinel-walk.gif) · 1.2 s · loop | [Run](previews/hollow_sentinel-run.gif) · 0.8 s · loop |
|:---:|:---:|
| ![hollow_sentinel walk](previews/hollow_sentinel-walk.gif) | ![hollow_sentinel run](previews/hollow_sentinel-run.gif) |

| [Attack](previews/hollow_sentinel-attack.gif) · 1.6 s · once | [Hit](previews/hollow_sentinel-hit.gif) · 0.5 s · once |
|:---:|:---:|
| ![hollow_sentinel attack](previews/hollow_sentinel-attack.gif) | ![hollow_sentinel hit](previews/hollow_sentinel-hit.gif) |

[Death](previews/hollow_sentinel-death.gif) · 0.95 s · hold

![hollow_sentinel death](previews/hollow_sentinel-death.gif)

<!-- clips:end -->

## Combat and summoning

Both fists rise above the mask and slam into the floor together.

The dying eye flashes, cracks and loses its light before the body gives way. A rotating rift opens under the creature. It rises through the surface at full size and sinks back into the rift on death. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal.

## Movement

The sentinel counterbalances each heavy step with the opposite fist. Its feet stay close to the ground.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Open the project in Blockbench and select Animate to inspect each clip. The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:hollow_sentinel ~ ~ ~4
/event entity @e[type=modelling:hollow_sentinel,c=1] modelling:attack
/damage @e[type=modelling:hollow_sentinel,c=1] 1
```

Run one command at a time. The attack plays on request. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Hollow Sentinel front](previews/hollow_sentinel-front.png) | ![Hollow Sentinel back](previews/hollow_sentinel-back.png) | ![Hollow Sentinel left](previews/hollow_sentinel-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Hollow Sentinel right](previews/hollow_sentinel-right.png) | ![Hollow Sentinel top](previews/hollow_sentinel-top.png) | ![Hollow Sentinel bottom](previews/hollow_sentinel-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Hollow Sentinel texture](previews/hollow_sentinel-texture.png) | ![Hollow Sentinel icon](previews/hollow_sentinel-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
