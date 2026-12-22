import {sides} from '../kit.mjs'
import {effects,bay,cover,frontWheels,rearWheels,bench} from './parts.mjs'

export default {
 id:'chronograph_kart',
 story:'A compact kart with a pocket watch for a nose. The hands race when the engine revs, and the crown on top winds the booster out of the engine.',
 view:{span:48,center:7,yaw:1.05,pitch:.3},size:{width:1.3,height:1},egg:['#98643e','#9effdf'],seat:[0,7,1.5],
 spec:{out:4,tank:[0,4],splay:22,hatch:105,orbRise:9,spinner:'hands',spin:'roll',spinSign:-1},
 build({j,b,K}){
  j('body',0,5,0,'heart')
  b('ink',0,4,-1,9,2,22)
  b('bronze',0,7.5,-12.5,9,9,3)
  b('gold',0,7.5,-14.3,8,8,1,45)
  b('window',0,7.5,-14.8,7,7,1)
  b('gold',0,12.6,-12.5,2,1,2)
  b('ivory',0,13.6,-12.5,1,1,1)
  b('gold',0,3,-14.5,10,1,2)
  b('ink',0,8,-9,7,2,3)
  b('bronze',0,8.5,-7,1,1,2)
  for(const s of sides){
   b('enamel',s*5,5.5,-1.5,2,3,7)
   b('ivory',s*6.1,6.5,-4,1,1,1)
  }
  bench(b,1.5)
  b('ink',0,7.5,7.5,9,5,5)
  cover(j,b,{y:10.5,width:10,front:4.5,back:10.5,tankX:2})
  j('helm',0,9.5,-5.5,'body')
  b('gold',0,9.5,-5.5,5,5,1,0,25)
  b('ink',0,9.5,-5.9,2,2,1,0,25)
  j('hands',0,7.5,-15.6,'body')
  b('gold',0,8.7,-15.6,1,3,1)
  b('ivory',.8,7.5,-15.6,2,1,1)
  bay(j,b,K,{y:7.5,back:10,center:7.5,nozzle:3,tankX:2,tankY:8})
  frontWheels(j,b,K,7.5,-9)
  rearWheels(j,b,K,8,7)
  j('axles',0,3,0,'heart')
  b('bronze',0,3,-9,11,1,1)
  b('bronze',0,4,7,12,1,1)
  effects(j,b,8,4,7)
 }
}
