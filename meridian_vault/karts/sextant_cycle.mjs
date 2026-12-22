import {sides} from '../kit.mjs'
import {tire,effects,bay} from './parts.mjs'
const {sin,cos,PI}=Math

export default {
 id:'sextant_cycle',
 story:'A vault motorbike with a sextant arc around its starlight headlamp and a gyroscope spinning on the tank. Its booster slides out of the tail cowl.',
 view:{span:50,center:8,yaw:1.05,pitch:.3},size:{width:.8,height:1.2},egg:['#1e192e','#e2a95a'],seat:[0,11,3.5],
 spec:{bike:true,out:4,tank:[4,1],splay:-18,hatch:105,orbRise:9,spinner:'gyro',spin:'yaw',spinSign:1},
 build({j,b,K}){
  j('body',0,6,9,'heart')
  b('ink',0,6,.5,4,5,7)
  for(const s of sides){
   b('enamel',s*2.5,6.5,.5,1,3,5)
   b('ivory',s*3.1,7.5,-1.5,1,1,1)
   b('bronze',s*2.5,4.5,6.5,1,2,8)
   b('ink',s*3.5,4.5,1,2,1,1)
  }
  b('bronze',0,9.5,-2,2,3,10)
  b('bronze',0,12,-9,2,3,2)
  b('bronze',0,12,-3.5,5,4,7)
  b('gold',0,14.2,-3.5,2,1,7)
  for(const s of sides)b('enamel',s*2.9,12,-3.5,1,3,4)
  b('robe',0,12,4,4,2,7)
  b('ink',0,12,10.5,5,4,7)
  b('ivory',0,15.5,7.5,4,3,1)
  b('bronze',4,3.5,2.5,1,1,7)
  j('hatch',0,15,13.5,'body')
  b('gold',0,14.5,11.5,4,1,4)
  j('gyro',0,15,-3.5,'body')
  b('gold',0,15.5,-3.5,4,1,4,0,0,45)
  b('jade',0,16,-3.5,2,2,2)
  bay(j,b,K,{y:12,back:14,center:10.5,nozzle:3,tankX:.5,tankY:11.5,fin:1.2})
  j('fork',0,10,-11,'heart')
  for(const s of sides)b('gold',s*2.5,8,-11,1,8,1)
  b('bronze',0,12.5,-11.5,6,1,2)
  b('bronze',0,13.5,-10,8,1,1)
  for(const s of sides)b('ink',s*4.5,13.5,-9.5,1,1,2)
  b('window',0,11,-13,5,5,2)
  for(const deg of [-60,0,60]){
   const a=deg*PI/180
   b('gold',3.5*sin(a),11+3.5*cos(a),-13.5,3,1,1,-deg)
  }
  b('enamel',0,9.6,-13,3,1,5)
  tire(j,b,'wheel_f',0,4,-11,4,2,0,'fork')
  tire(j,b,'wheel_r',0,4,10,4,2,0,'heart')
  K.wheels.push({bone:'wheel_f',r:4},{bone:'wheel_r',r:4})
  effects(j,b,.5,4,10,2)
 }
}
