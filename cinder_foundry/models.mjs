import {product} from './kit.mjs'
import {addBlocks} from './blocks.mjs'
import * as creatures from './creatures/index.mjs'
import * as machines from './machines/index.mjs'
import * as karts from './karts/index.mjs'

export const products = []
const creature = (id, options) => product(products, id, {mob: true, yaw: .62, pitch: .22, ...options})

creatures.furnace_titan.model(creature)
creatures.bellows_bat.model(creature)
machines.ember_rotor.model(creature)
creatures.tongs_smith.model(creature)
creatures.rivet_boar.model(creature)
creatures.ingot_armadillo.model(creature)
creatures.coal_chick.model(creature)
creatures.slag_snail.model(creature)
creatures.crucible_crab.model(creature)
creatures.hammer_heron.model(creature)
creatures.cinder_hound.model(creature)
creatures.spark_pup.model(creature)
creatures.ladle_pelican.model(creature)
creatures.bolt_beetle.model(creature)
creatures.tipper_cart.model(creature)
creatures.sprue_salamander.model(creature)
creatures.ember_moth.model(creature)
creatures.flywheel_tortoise.model(creature)
creatures.mold_toad.model(creature)
creatures.kiln_bear.model(creature)
creatures.bellows_bulldog.model(creature)
creatures.clinker_dachshund.model(creature)
creatures.hoist_giraffe.model(creature)
creatures.coke_ram.model(creature)
creatures.rivet_squirrel.model(creature)
creatures.spanner_crow.model(creature)
creatures.gauge_owl.model(creature)
creatures.smelter_mole.model(creature)
creatures.pipe_serpent.model(creature)
creatures.billet_rhino.model(creature)

// Fourth shift: self-running machines in the Ember Rotor mold, then the racing karts.
machines.tandem_hauler.model(creature)
machines.gyro_lantern.model(creature)
machines.piston_hopper.model(creature)
machines.auger_buggy.model(creature)
machines.fan_skiff.model(creature)
machines.stilt_boiler.model(creature)
karts.ingot_kart.model(creature)
karts.crucible_coupe.model(creature)
karts.anvil_dragster.model(creature)
karts.piston_cycle.model(creature)
addBlocks(products)
