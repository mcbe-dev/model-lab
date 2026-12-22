import {sides} from '../kit.mjs'
import {effects,bay,cover,frontWheels,rearWheels,bench} from './parts.mjs'
const {sin,cos,PI}=Math

export default {
 id:'orrery_racer',
 story:'An open-wheel vault racer with a starlight headlamp in its nose and an orrery ring turning over the engine. Its booster hides inside the engine until a boost slides it out.',
 view:{span:50,center:7,yaw:1.05,pitch:.3},size:{width:1.4,height:1},egg:['#2b243b','#16c7aa'],seat:[0,7,1],
 spec:{out:5,tank:[0,5],splay:22,hatch:105,orbRise:13,spinner:'ring',spin:'roll',spinSign:1},
 build({j,b,K}){
  j('body',0,5,0,'heart')
  b('ink',0,4,-1,10,2,26)
  b('bronze',0,5.5,-14.5,8,5,7)
  b('window',0,5.8,-18.2,7,5,2)
  b('enamel',0,8.5,-13.5,6,1,5)
  b('bronze',0,3.5,-18,2,1,2)
  b('enamel',0,2.5,-19,15,1,3)
  for(const s of sides)b('gold',s*7.5,3,-19,1,3,3)
  b('ink',0,6.5,-9,8,3,4)
  b('bronze',0,8.5,-8,1,1,2)
  for(const s of sides){
   b('enamel',s*6,6,-1,3,4,8)
   b('gold',s*6,8.5,-1,2,1,8)
   b('ivory',s*7.6,7.5,-4.5,1,1,1)
   b('ivory',s*7.6,7.5,2.5,1,1,1)
  }
  bench(b,1)
  b('ink',0,8,9,10,6,6)
  for(const s of sides)b('gold',s*5.2,9.5,9,1,1,5)
  b('bronze',0,14,6.5,1,4,1)
  cover(j,b,{y:11.5,width:11,front:5.5,back:12.5,tankX:2.5})
  j('helm',0,9.5,-6,'body')
  b('gold',0,9.5,-6,5,5,1,0,25)
  b('ink',0,9.5,-6.4,2,2,1,0,25)
  j('ring',0,16,5,'body')
  b('jade',0,16,5,2,2,2)
  for(let i=0;i<8;i++){
   const a=i*PI/4
   b(i%2?'gold':'bronze',3*sin(a),16+3*cos(a),5,2,1,1,-i*45)
  }
  bay(j,b,K,{y:8,back:12,center:9,nozzle:4,tankX:2.5,tankY:9.5})
  frontWheels(j,b,K,8.5,-10)
  rearWheels(j,b,K,9,8)
  j('axles',0,3,0,'heart')
  b('bronze',0,3,-10,12,1,1)
  b('bronze',0,4,8,13,1,1)
  effects(j,b,9,4,8)
 }
}
