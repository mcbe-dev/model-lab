# GitHub Octocat

![Textured Octocat](previews/github_octocat-3d.png)

<!-- clips:start -->

## Animation gallery · 8 clips

### All animations · 14.45 s

![github_octocat full animation reel](previews/github_octocat-all.gif)

summon → idle → walk ×3 → run ×5 → jump → attack → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/github_octocat-summon.gif) · 3.4 s · hold | [Idle](previews/github_octocat-idle.gif) · 2 s · loop |
|:---:|:---:|
| ![github_octocat summon](previews/github_octocat-summon.gif) | ![github_octocat idle](previews/github_octocat-idle.gif) |

| [Walk](previews/github_octocat-walk.gif) · 0.8 s · loop | [Run](previews/github_octocat-run.gif) · 0.5 s · loop |
|:---:|:---:|
| ![github_octocat walk](previews/github_octocat-walk.gif) | ![github_octocat run](previews/github_octocat-run.gif) |

| [Jump](previews/github_octocat-jump.gif) · 0.5 s · hold | [Attack](previews/github_octocat-attack.gif) · 1 s · hold |
|:---:|:---:|
| ![github_octocat jump](previews/github_octocat-jump.gif) | ![github_octocat attack](previews/github_octocat-attack.gif) |

| [Hit](previews/github_octocat-hit.gif) · 0.4 s · hold | [Death](previews/github_octocat-death.gif) · 0.9 s · hold |
|:---:|:---:|
| ![github_octocat hit](previews/github_octocat-hit.gif) | ![github_octocat death](previews/github_octocat-death.gif) |

<!-- clips:end -->

## Play

Import [the add-on](github_octocat.mcaddon) into Minecraft Bedrock 1.21.90 or later and enable both packs in a test world with commands. The two variants share their appearance and have separate spawn eggs.

```mcfunction
/summon modelling:github_octocat_pet ~ ~ ~2
/give @s redstone 1
```

Use redstone dust on the companion to tame it. Walk away to test following. The companion targets enemies that hurt its owner and targets its owner attacks. It has 20 health and deals 4 damage.

```mcfunction
/summon modelling:github_octocat_monster ~ ~ ~6
```

In Survival, approach the hostile mob to trigger its delayed melee attack. It has 20 health and deals 6 damage. Neither variant spawns naturally.

## Motion

![Controller sequence](previews/github_octocat-sequence.gif)

A two-tone Git branch grows from the ground. A chest sprouts on the upper node, opens at 1.85 s and releases Octocat. The branch and chest retract together as Octocat jumps clear. Movement, targeting and taming activate after the 3.4-second landing sequence.

The 8.4-second preview samples the exported controller with simulated inputs at 20 Hz. Summon starts at 0 s, idle at 3.4 s, attack at 4.8 s, idle at 5.8 s, hit at 6.3 s, idle at 6.7 s and death at 7.5 s. GIFs repeat for review. Idle, walk and run loop. The body tips onto its side at full size and holds the landing until removal.

Death takes priority over hits and attacks. A hit interrupts the visual attack. The controller waits for the current attack signal to clear before returning to idle. The [delayed attack](https://learn.microsoft.com/en-gb/minecraft/creator/reference/content/entityreference/examples/entitygoals/minecraftbehavior_delayed_attack) schedules damage halfway through the second, at contact. The [client controller](RP/animation_controllers/github_octocat.json) uses [Molang queries](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/molangreference/examples/molangconcepts/queryfunctions) for attack, hurt and life state. A visual interruption does not cancel server damage.

## Movement

The companion and monster share the same rig. At rest, the body stays planted while the head and tentacles shift slightly. A wave travels through alternating arms during each step, and their tips curl during the lift rather than on ground contact. Running increases lift and leans the head forward. The tentacles spread in the air and settle into the current gait on landing. Combat and death take priority over movement.

## Views

| Front | Back | Left |
| --- | --- | --- |
| ![Front](previews/github_octocat-front.png) | ![Back](previews/github_octocat-back.png) | ![Left](previews/github_octocat-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Right](previews/github_octocat-right.png) | ![Top](previews/github_octocat-top.png) | ![Bottom](previews/github_octocat-bottom.png) |

| 128 × 64 atlas | 16 × 16 pack icon |
| --- | --- |
| ![Atlas](previews/github_octocat-texture.png) | ![Icon](previews/github_octocat-icon.png) |

## Editing and checks

The [editable project](github_octocat.bbmodel) contains 41 cubes across 20 bones. The ears reach 23 model units above ground. The seven summon bones sit beside the model in the rest pose. The three attack effect bones sit inside the head in the rest pose. Scrub the [animation tracks](RP/animations/github_octocat.animation.json) at 0.35, 0.50 and 0.55 seconds to see the split, contact and merge.

Use Node.js 24 and run `npm ci` at the repository root. Run `npm run build` and `npm test` here. [The generator](build.mjs) rewrites the project, packs and archive. Preserve manual edits before rebuilding. [The renderer](render.mjs) checks every decoded GIF frame against the indexed source. [The tests](test.mjs) check package contents, UV bounds, embedded texture, attack timing and [simulated playback](playback.mjs), including interruptions and death priority.

Blockbench validated the saved model on disk with no errors or warnings. Offline checks passed. Minecraft gameplay has not been tested. Verify import, taming, owner defense, hit timing, lethal hits during each state and content logs in a clean world. The previews use a software renderer and simulated query values.

[Standalone packs](../) · [All themes](../../README.md)
