import {addRig} from './rigs/kit.mjs'
import crystalDragonfly from './rigs/crystal_dragonfly.mjs'
import duskDachshund from './rigs/dusk_dachshund.mjs'
import voidMole from './rigs/void_mole.mjs'
import basaltCrab from './rigs/basalt_crab.mjs'
import crystalSnail from './rigs/crystal_snail.mjs'
import craterPug from './rigs/crater_pug.mjs'
import mossRam from './rigs/moss_ram.mjs'
import shardStag from './rigs/shard_stag.mjs'
import riftHeron from './rigs/rift_heron.mjs'
import eclipseLynx from './rigs/eclipse_lynx.mjs'
// The second ten garden residents. Each sets its single eye into a basalt face
// or raises it on a stalk, and exaggerates one feature: a pushed-in face, a long
// back, a spiral shell, curled horns, digging claws, ear tufts, pincers, stilt
// legs, glass wings or branching antlers.
export function addKith(product,products){
 addRig(product,products,craterPug)
 addRig(product,products,duskDachshund)
 addRig(product,products,crystalSnail)
 addRig(product,products,mossRam)
 addRig(product,products,voidMole)
 addRig(product,products,eclipseLynx)
 addRig(product,products,basaltCrab)
 addRig(product,products,riftHeron)
 addRig(product,products,crystalDragonfly)
 addRig(product,products,shardStag)
}
