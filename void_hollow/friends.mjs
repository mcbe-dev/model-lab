import {addRig} from './rigs/kit.mjs'
import starfin from './rigs/starfin.mjs'
import duskcapBun from './rigs/duskcap_bun.mjs'
import moonOwlet from './rigs/moon_owlet.mjs'
import lanternKit from './rigs/lantern_kit.mjs'
import shardback from './rigs/shardback.mjs'
// Coordinates use the horizontal center and the bottom of each box.
export function addFriends(product,products){
 const sides=[-1,1]
 addRig(product,products,duskcapBun)
 addRig(product,products,lanternKit)
 addRig(product,products,shardback)
 addRig(product,products,starfin)
 addRig(product,products,moonOwlet)
}
