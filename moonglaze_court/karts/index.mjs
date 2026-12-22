// Court kart racers: porcelain machines with an open driver's seat. Each module holds one kart.
// Its geometry stands on the shared rig in parts.mjs. A kart with parts of its own can export
// `moves`, functions named after the clips in kart-motion.mjs that add motion to those parts.
import * as lotus_roadster from './lotus_roadster.mjs'
import * as teacup_racer from './teacup_racer.mjs'
import * as lantern_hotrod from './lantern_hotrod.mjs'
import * as crescent_cycle from './crescent_cycle.mjs'

export const karts = [lotus_roadster, teacup_racer, lantern_hotrod, crescent_cycle]
