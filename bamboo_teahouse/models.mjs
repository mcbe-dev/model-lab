import {product} from './kit.mjs'
import {addBlocks} from './blocks.mjs'
import {founders} from './founders/index.mjs'
import {guests} from './guests/index.mjs'
import {machines} from './machines/index.mjs'
import {karts} from './karts/index.mjs'

export const products = []
const creature = (id, options) => product(products, id, {mob: true, yaw: .5, pitch: .22, ...options})
const kart = (id, options) => product(products, id, {mob: true, kart: true, yaw: .62, pitch: .3, motionYaw: 2.35, ...options})

// The living guests, the machines and the karts: one file per member with its model, coats and motion.
for (const {id, build, motion, ...options} of [...founders, ...guests, ...machines]) build(creature(id, options))
for (const {id, build, moves, ...options} of karts) build(kart(id, options))
addBlocks(products)
