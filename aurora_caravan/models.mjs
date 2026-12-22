import {product} from './kit.mjs'
import {addBlocks} from './blocks.mjs'
import {addKarts} from './karts.mjs'
import {founders, crew} from './creatures/index.mjs'
import {workshop} from './machines/index.mjs'

export const products = []
function creature(id, options) {
 const kit = product(products, id, {mob: true, yaw: .62, pitch: .24, ...options})
 kit.bone('root', 0, 0, 0, null)
 return kit
}

for (const {model} of Object.values({...founders, ...crew, ...workshop})) model(creature)
addKarts(creature)
addBlocks(products)
