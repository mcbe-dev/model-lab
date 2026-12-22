// The fourth crew is machinery in the mold of Cinder Foundry's Ember Rotor: a harbor appliance that runs itself, one
// lit porthole for a face, riveted verdigris plate, brass trim and rose enamel, and one part that spins. The fifth
// crew races. Each kart is a machine in the same mold, and its clips live in karts.mjs. One file per member:
//  model     the cubes and joints, built from the parts in kit.mjs
//  ticks     optional clip lengths, such as {idle:64,action:44}
//  idle, walk, ritual, hit   the machine's own tracks. ritual is the signature motion.
//  pace      optional ground speed of the walk in pixels per second, so wheels and feet hold the floor
//  death     [seconds, README summary, clip, clip fraction from which the wreck rests on the floor]
import * as bilge_rotor from './bilge_rotor.mjs'
import * as screw_sub from './screw_sub.mjs'
import * as paddle_tug from './paddle_tug.mjs'
import * as winch_crawler from './winch_crawler.mjs'
import * as beacon_buoy from './beacon_buoy.mjs'
import * as bell_strider from './bell_strider.mjs'
import * as hull_racer from './hull_racer.mjs'
import * as bathy_buggy from './bathy_buggy.mjs'
import * as anchor_dragster from './anchor_dragster.mjs'
import * as torpedo_cycle from './torpedo_cycle.mjs'
export const machines={bilge_rotor,screw_sub,paddle_tug,winch_crawler,beacon_buoy,bell_strider}
export const fleet={...machines,hull_racer,bathy_buggy,anchor_dragster,torpedo_cycle}
