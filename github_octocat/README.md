# GitHub Octocat

A Bedrock companion and hostile mob based on the supplied [Octocat GIF](https://media.tenor.com/Tl4Tfe9LC40AAAAj/octopussy-octocat.gif). Eight short octopus arms spread from the underside and move in a wave. Two colored commits split apart, strike together and become one gold commit.

![Textured Octocat](previews/github_octocat-3d.png)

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

| Summon · 3.4 s | Idle · 2 s | Hit · 0.4 s |
| --- | --- | --- |
| ![Summon](previews/github_octocat-summon.gif) | ![Idle](previews/github_octocat-idle.gif) | ![Hit](previews/github_octocat-hit.gif) |

| Attack · 1 s | Death · 0.9 s |
| --- | --- |
| ![Attack](previews/github_octocat-attack.gif) | ![Death](previews/github_octocat-death.gif) |

Death takes priority over hits and attacks. A hit interrupts the visual attack. The controller waits for the current attack signal to clear before returning to idle. The [delayed attack](https://learn.microsoft.com/en-gb/minecraft/creator/reference/content/entityreference/examples/entitygoals/minecraftbehavior_delayed_attack) schedules damage halfway through the second, at contact. The [client controller](RP/animation_controllers/github_octocat.json) uses [Molang queries](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/molangreference/examples/molangconcepts/queryfunctions) for attack, hurt and life state. A visual interruption does not cancel server damage.

## Movement

The companion and monster share the same rig. A wave travels through alternating arms during each step. The run increases lift and leans the head forward. The tentacles spread in the air and settle into the current gait on landing. Combat and death take priority over movement.

| Walk | Run | Jump |
| --- | --- | --- |
| ![Walk](previews/github_octocat-walk.gif) | ![Run](previews/github_octocat-run.gif) | ![Jump](previews/github_octocat-jump.gif) |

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

Open [the Blockbench project](github_octocat.bbmodel) to edit 41 cubes across 20 bones. The ears reach 23 model units above ground. The seven summon bones sit beside the model in Edit mode. The three attack effect bones sit inside the head in Edit mode. Scrub the [animation tracks](RP/animations/github_octocat.animation.json) at 0.35, 0.50 and 0.55 seconds to see the split, contact and merge.

Use Node.js 24 and run `npm ci`, `npm run build` and `npm test` here. [The generator](build.mjs) rewrites the project, packs and archive. Preserve manual edits before rebuilding. [The renderer](render.mjs) checks every decoded GIF frame against the indexed source. [The tests](test.mjs) check package contents, UV bounds, embedded texture, attack timing and [simulated playback](playback.mjs), including interruptions and death priority.

Blockbench validated the saved model on disk with no errors or warnings. Offline checks passed. Minecraft gameplay has not been tested. Verify import, taming, owner defense, hit timing, lethal hits during each state and content logs in a clean world. The previews use a software renderer and simulated query values.
