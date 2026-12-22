import {sides} from '../kit.mjs'
import {effects,bay,cover,frontWheels,rearWheels,bench,side} from './parts.mjs'

export default {
 id:'ledger_roadster',
 story:'A vault roadster with a hood of stacked ledgers, drawer-front doors and a compass needle on the hood. Its booster waits in the trunk.',
 view:{span:50,center:7,yaw:1.05,pitch:.3},size:{width:1.4,height:1},egg:['#243249','#b74932'],seat:[0,7,1],
 spec:{out:5,tank:[0,5],splay:22,hatch:105,orbRise:10,spinner:'compass',spin:'yaw',spinSign:1},
 build({j,b,K}){
  j('body',0,5,0,'heart')
  b('ink',0,4,-1,10,2,26)
  b('robe',0,5.5,-12,10,3,9)
  b('ivory',0,7.5,-12,9,1,8)
  b('copper',0,8.5,-12,10,1,9)
  b('gold',0,9.2,-12,4,1,9)
  b('window',0,6.5,-17.2,9,5,2)
  b('gold',0,3.5,-17.5,11,1,2)
  b('gold',0,10,-14,1,1,1)
  b('ink',0,9,-6,10,2,3)
  for(const s of sides)b('gold',s*4.5,11,-6.5,1,3,1)
  b('gold',0,13,-6.5,10,1,1)
  b('bronze',0,9,-5.5,1,1,2)
  for(const s of sides){
   b('bronze',s*5.5,6.5,-1,2,4,10)
   b('gold',s*6.6,6.5,-1,1,1,2)
   b('ink',s*5.5,8.7,-1,2,1,10)
  }
  bench(b,1,7)
  b('ink',0,8,9.5,11,6,7)
  for(const s of sides)b('gold',s*5.7,9.5,9.5,1,1,5)
  cover(j,b,{y:11.5,width:12,front:6,back:13,tankX:3})
  j('helm',0,10,-3.5,'body')
  b('gold',0,10,-3.5,5,5,1,0,25)
  b('ink',0,10,-3.9,2,2,1,0,25)
  j('compass',0,11,-14,'body')
  b('blade',0,11.5,-14,1,1,5)
  b('jade',0,12.2,-14,1,1,1)
  bay(j,b,K,{y:8,back:13,center:9.5,nozzle:4,tankX:3,tankY:9.5})
  frontWheels(j,b,K,8,-10)
  for(const s of sides){
   j('fender_'+side(s),s*8,3,-10,'hub_f'+side(s))
   b('enamel',s*8,7.3,-10,4,1,7)
  }
  rearWheels(j,b,K,8.5,8)
  j('axles',0,3,0,'heart')
  b('bronze',0,3,-10,11,1,1)
  b('bronze',0,4,8,12,1,1)
  for(const s of sides)b('enamel',s*8.5,9.6,8,4,1,9)
  effects(j,b,8.5,4,8)
 }
}
