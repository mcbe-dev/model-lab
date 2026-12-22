import {product} from './kit.mjs'
import {addBlocks} from './blocks.mjs'
import {creatures} from './creatures/index.mjs'
import {machines} from './machines/index.mjs'
import {karts} from './karts/index.mjs'

export const products = []
const creature = (id, options) => product(products, id, {mob: true, yaw: .62, pitch: .24, ...options})

for (const {model} of [...creatures, ...machines, ...karts]) model(creature)
addBlocks(products)
