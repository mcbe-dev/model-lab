import * as beacon_copter from './beacon_copter.mjs'
import * as snow_blower from './snow_blower.mjs'
import * as aero_sled from './aero_sled.mjs'
import * as snow_crawler from './snow_crawler.mjs'
import * as kettle_hopper from './kettle_hopper.mjs'
import * as vane_lantern from './vane_lantern.mjs'

// The caravan workshop. Each module holds one machine's geometry and its clips.
export const workshop = {beacon_copter, snow_blower, aero_sled, snow_crawler, kettle_hopper, vane_lantern}
