import {addRig} from './rigs/kit.mjs'
import eclipseEngine from './rigs/eclipse_engine.mjs'
import riftWyrm from './rigs/rift_wyrm.mjs'
export function addBosses(product,products){
 addRig(product,products,riftWyrm)
 addRig(product,products,eclipseEngine)
}
