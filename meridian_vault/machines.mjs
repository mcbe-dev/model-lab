// The vault machines: six self-running appliances in the mold of Cinder Foundry's Ember Rotor.
// Each is a brass and ink case with one glowing starlight window for a face, navy enamel
// guards with ivory rivets, ink-banded ivory blades and one part that spins.
// Every machine lives in its own module with its geometry, clips and death.
import lumen_rotor from './machines/lumen_rotor.mjs'
import ledger_lifter from './machines/ledger_lifter.mjs'
import catalog_cart from './machines/catalog_cart.mjs'
import clock_hopper from './machines/clock_hopper.mjs'
import chart_skiff from './machines/chart_skiff.mjs'
import dome_walker from './machines/dome_walker.mjs'

export const fleet=[lumen_rotor,ledger_lifter,catalog_cart,clock_hopper,chart_skiff,dome_walker]
export const gaits=Object.fromEntries(fleet.map(m=>[m.id,m.clips]))
export const deaths=Object.fromEntries(fleet.map(m=>[m.id,m.death]))

export function machines({make,tag}){
 for(const {id,action,story,view,size,egg,spins,version,build} of fleet){
  build(make(id,action,story,view.span,view.center,size.width,size.height,view.yaw,view.pitch))
  Object.assign(tag(id,egg),{spins,version})
 }
}
