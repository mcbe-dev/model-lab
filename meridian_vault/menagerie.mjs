// The vault menagerie: twenty small keepers built to the repository style guide.
// Every creature lives in its own module with its geometry, clips and death. This file wires them
// into the pack and samples the clips at 20 fps, together with the machines and the racers.
import orrery_hound from './creatures/orrery_hound.mjs'
import sundial_tortoise from './creatures/sundial_tortoise.mjs'
import inkwell_owl from './creatures/inkwell_owl.mjs'
import comet_moth from './creatures/comet_moth.mjs'
import metronome_fox from './creatures/metronome_fox.mjs'
import lantern_jelly from './creatures/lantern_jelly.mjs'
import gnomon_beetle from './creatures/gnomon_beetle.mjs'
import chart_ferret from './creatures/chart_ferret.mjs'
import brass_ibis from './creatures/brass_ibis.mjs'
import cog_hedgehog from './creatures/cog_hedgehog.mjs'
import sextant_corgi from './creatures/sextant_corgi.mjs'
import chime_dachshund from './creatures/chime_dachshund.mjs'
import bookend_bulldog from './creatures/bookend_bulldog.mjs'
import astrolabe_cat from './creatures/astrolabe_cat.mjs'
import ledger_mole from './creatures/ledger_mole.mjs'
import candle_snail from './creatures/candle_snail.mjs'
import telescope_meerkat from './creatures/telescope_meerkat.mjs'
import orbit_lemur from './creatures/orbit_lemur.mjs'
import nib_squid from './creatures/nib_squid.mjs'
import windup_bear from './creatures/windup_bear.mjs'
import {gaits as machineGaits,machines} from './machines.mjs'
import {racers,clips as kartClips,motions as kartMotions,wheelTurn} from './karts.mjs'
import {sides,sample} from './kit.mjs'

// The first ten join the custodians between watches. The other ten are the stack keepers.
export const creatures=[orrery_hound,sundial_tortoise,inkwell_owl,comet_moth,metronome_fox,lantern_jelly,gnomon_beetle,chart_ferret,brass_ibis,cog_hedgehog,
 sextant_corgi,chime_dachshund,bookend_bulldog,astrolabe_cat,ledger_mole,candle_snail,telescope_meerkat,orbit_lemur,nib_squid,windup_bear]
export const deaths=Object.fromEntries(creatures.map(c=>[c.id,c.death]))
export const gaits={...Object.fromEntries(creatures.map(c=>[c.id,c.clips])),...machineGaits}

// Racers sample every clip from the shared kart motions. Drive and action clips roll the wheels too.
function race(p){
 const K=p.kart,out={}
 for(const {key,length,kind,loop} of kartClips)out['animation.modelling.'+p.id+'.'+key]=sample(length,(q,u,t)=>{
  kartMotions[key](q,u,K)
  if(kind!=='layer'&&kind!=='drift')for(const w of K.wheels)q.turn(w.bone,-wheelTurn(key,t)*3/w.r)
 },loop||'hold_on_last_frame')
 return out
}
export function perform(p){
 if(p.kart)return race(p)
 const g=gaits[p.id],name=k=>'animation.modelling.'+p.id+'.'+k
 return {
  [name('idle')]:sample(g.idle[0],g.idle[1],true),
  [name('walk')]:sample(g.walk[0],g.walk[1],true),
  [name(p.action)]:sample(g[p.action][0],g[p.action][1],'hold_on_last_frame'),
  [name('hit')]:sample(.4,g.hit,'hold_on_last_frame')
 }
}

export function menagerie(rig,products){
 function make(id,action,story,span,center,width,height,yaw,pitch){
  const [j,b]=rig(id,story,span,center,width,height,yaw,pitch,action)
  return {j,b}
 }
 const tag=(id,egg)=>Object.assign(products.find(p=>p.id===id),{egg,menagerie:true})
 // Four legs with a paw cap. Legs swing from a hip inside the body.
 function legs(j,b,{x,front,back,hip,material,paw,width=3,depth=3,pawHeight=2}){
  for(const s of sides)for(const a of sides){
   const z=a<0?front:back
   j('leg'+(s+2)+(a+2),s*x,hip,z)
   b(material,s*x,(hip+1+pawHeight)/2,z,width,hip+1-pawHeight,depth)
   b(paw,s*x,pawHeight/2,z-.5,width,pawHeight,depth+1)
  }
 }
 for(const {id,action,story,view,size,egg,build} of creatures){
  const {j,b}=make(id,action,story,view.span,view.center,size.width,size.height,view.yaw,view.pitch)
  build({j,b,legs})
  tag(id,egg)
 }
 machines({make,tag})
 racers({make,tag,products})
}
