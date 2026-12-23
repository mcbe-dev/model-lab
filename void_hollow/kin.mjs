import {addRig} from './rigs/kit.mjs'
import starJelly from './rigs/star_jelly.mjs'
import veilRay from './rigs/veil_ray.mjs'
import geodeCorgi from './rigs/geode_corgi.mjs'
import hollowBat from './rigs/hollow_bat.mjs'
import riftNewt from './rigs/rift_newt.mjs'
import basaltHound from './rigs/basalt_hound.mjs'
import gloomToad from './rigs/gloom_toad.mjs'
import prismBeetle from './rigs/prism_beetle.mjs'
import shardCrow from './rigs/shard_crow.mjs'
import quillHedgehog from './rigs/quill_hedgehog.mjs'
// Ten newer garden residents. Each keeps the single eye on the front of its head
// and exaggerates one feature: ears, a geode back, a tail, a horn, a bell, wings,
// quills, a throat sac, a cape or a crest.
export function addKin(product,products){
 const sides=[-1,1]
 addRig(product,products,basaltHound)
 addRig(product,products,geodeCorgi)
 addRig(product,products,riftNewt)
 addRig(product,products,prismBeetle)
 addRig(product,products,starJelly)
 addRig(product,products,hollowBat)
 addRig(product,products,quillHedgehog)
 addRig(product,products,gloomToad)
 addRig(product,products,veilRay)
 addRig(product,products,shardCrow)
}
