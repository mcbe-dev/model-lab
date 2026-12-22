import {product} from './kit.mjs'
import roster from './roster.mjs'
import {addBlocks} from './blocks.mjs'
import {addKarts} from './karts.mjs'

export const products = []
const creature = (id, options) => product(products, id, {mob: true, yaw: .62, pitch: .24, ...options})

for (const {id, build, motion, ...options} of roster) build(creature(id, options))
addKarts(creature, products)
addBlocks(products)
