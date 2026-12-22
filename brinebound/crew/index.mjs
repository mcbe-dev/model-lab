// The first crew haunts the wreck, the second works the dock and the third works the quay. One file per
// creature holds its silhouette, joints and motion:
//  model     the cubes and joints
//  death     [seconds, README summary, clip, clip fraction from which the rig rests on the floor]
//  ritual    optional signature motion over the shared accent curve
//  idle, walk, hit   optional tracks that replace the shared ones
//  ticks     optional clip lengths, such as {idle:64,action:36}
//  finishes  optional surfaces that only this creature wears (see paint.mjs)
import * as abyssal_keymaster from './abyssal_keymaster.mjs'
import * as lantern_maw from './lantern_maw.mjs'
import * as rose_medusa from './rose_medusa.mjs'
import * as wreck_lamplighter from './wreck_lamplighter.mjs'
import * as coffer_crab from './coffer_crab.mjs'
import * as penny_squid from './penny_squid.mjs'
import * as tide_mine from './tide_mine.mjs'
import * as bellwing_ray from './bellwing_ray.mjs'
import * as keel_turtle from './keel_turtle.mjs'
import * as cannon_eel from './cannon_eel.mjs'
import * as salt_terrier from './salt_terrier.mjs'
import * as bosun_gull from './bosun_gull.mjs'
import * as keg_hermit from './keg_hermit.mjs'
import * as anchor_seahorse from './anchor_seahorse.mjs'
import * as compass_starfish from './compass_starfish.mjs'
import * as porthole_puffer from './porthole_puffer.mjs'
import * as sextant_otter from './sextant_otter.mjs'
import * as harbor_walrus from './harbor_walrus.mjs'
import * as pearl_clam from './pearl_clam.mjs'
import * as bilge_rat from './bilge_rat.mjs'
import * as tow_retriever from './tow_retriever.mjs'
import * as lifebuoy_corgi from './lifebuoy_corgi.mjs'
import * as captain_bulldog from './captain_bulldog.mjs'
import * as buoy_sea_lion from './buoy_sea_lion.mjs'
import * as rivet_lobster from './rivet_lobster.mjs'
import * as deckhand_puffin from './deckhand_puffin.mjs'
import * as galley_cat from './galley_cat.mjs'
import * as periscope_mudskipper from './periscope_mudskipper.mjs'
import * as coral_nudibranch from './coral_nudibranch.mjs'
import * as bell_snail from './bell_snail.mjs'
export const crew={abyssal_keymaster,lantern_maw,rose_medusa,wreck_lamplighter,coffer_crab,
 penny_squid,tide_mine,bellwing_ray,keel_turtle,cannon_eel,
 salt_terrier,bosun_gull,keg_hermit,anchor_seahorse,compass_starfish,porthole_puffer,sextant_otter,harbor_walrus,pearl_clam,bilge_rat,
 tow_retriever,lifebuoy_corgi,captain_bulldog,buoy_sea_lion,rivet_lobster,deckhand_puffin,galley_cat,periscope_mudskipper,coral_nudibranch,bell_snail}
