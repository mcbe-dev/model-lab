import {addRig} from './rigs/kit.mjs'
import riftWyrmling from './rigs/rift_wyrmling.mjs'
import eclipseSeed from './rigs/eclipse_seed.mjs'
// One block is 16 model units. The original rigs are retained at one third scale in Bedrock.
export function addYoung(product,products){
 addRig(product,products,riftWyrmling)
 addRig(product,products,eclipseSeed)
}
