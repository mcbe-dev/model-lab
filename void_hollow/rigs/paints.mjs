// Face rules for the jointed creatures. Every rule works in the box's own directions, so a stripe or a
// patch continues around the corners. The ramps come from the Watcher's palette.
import {rock,gem,ivory,membrane} from '../void_watcher/palette.mjs'
import {styles} from '../styles.mjs'
export {rock,gem,ivory}
// Matte violet from the wing membrane to the closed eyelid seam. It never glows.
export const violet=[membrane[0],'51265d','794079','824596','a562bb']
export const pupil='080411'
export function register(paints){
 for(const [name,rule] of Object.entries(paints)){
  if(styles[name])throw Error('Duplicate paint '+name)
  styles[name]=(side,x,y,w,h,size)=>{
   const color=rule(describe(side,x,y,w,h,size))
   if(!/^[0-9a-f]{6}$/.test(color))throw Error(name+' returned '+color+' on '+faces[side])
   return color
  }
 }
}
const faces=['right','front','left','back','top','bottom']
// Small repeatable patches of about two texels. The value runs from 0 to 1.
export function patch(a,b,seed=0,size=2){
 const x=Math.floor(a/size),y=Math.floor((b+(x&1))/size)
 let h=Math.imul(x*374761393+y*668265263+seed*1442695041|0,1274126177)
 h=Math.imul(h^h>>>13,1103515245)
 return ((h^h>>>16)>>>0)/4294967296
}
// f.i runs from the creature's right to its left, f.j down from the top edge, f.k back from the front.
export function describe(side,x,y,w,h,size=[side%2?w:side<4?h:w,h,w]){
 const [W,H,D]=size
 const f={face:faces[side],side,x,y,w,h,W,H,D,
  edge:Math.min(x,y,w-1-x,h-1-y),X:Math.abs(x+.5-w/2),Y:Math.abs(y+.5-h/2),
  i:side===0?0:side===2?W-1:side===3?W-1-x:x,
  j:side===4?0:side===5?H-1:y,
  k:side===0?D-1-x:side===2?x:side===1?0:side===3?D-1:side===4?D-1-y:y}
 // Texel coordinates that run on around the four walls.
 f.around=side===1?x:side===2?W+x:side===3?W+D+x:side===0?2*W+D+x:x
 f.noise=(seed=0,size=2)=>side<4?patch(f.around,y,seed,size):patch(x,y,seed+7,size)
 return f
}
// Ready-made materials. Each returns a rule. A creature can wrap one and add its own marks.
// Coat: three close tones in patches, a lit upper edge and a shaded lower edge.
export const coat=(ramp,{seed=1,size=2,dark=0,mid=1,light=2,rim=3}={})=>f=>{
 if(f.side<4&&f.y===0&&f.h>1)return ramp[rim]
 if(f.side<4&&f.y===f.h-1&&f.h>2)return ramp[dark]
 if(f.face==='bottom')return ramp[f.noise(seed)>.6?mid:dark]
 const n=f.noise(seed,size)
 if(f.face==='top')return ramp[f.edge===0&&f.w>3?rim:n>.72?rim:n>.3?light:mid]
 return ramp[n>.8?light:n>.24?mid:dark]
}
// Fur: vertical locks with staggered tips. The lower rows break into a fringe of the next tone.
export const fur=(ramp,{seed=2,dark=0,mid=1,light=2,rim=3,fringe=2}={})=>f=>{
 if(f.side>=4)return coat(ramp,{seed,dark,mid,light,rim})(f)
 const lock=patch(f.around,0,seed,2),tip=Math.floor(lock*3)
 if(f.y===0)return ramp[rim]
 if(f.y>=f.h-fringe-tip&&f.around%2===0)return ramp[dark]
 const run=patch(f.around,Math.floor((f.y+tip)/3),seed+3,1)
 return ramp[run>.74?light:run>.2?mid:dark]
}
// Slab: dressed basalt with a lit upper bevel, a shaded foot, a sunk field and a few chips.
export const slab=(ramp=rock,{seed=3,dark=1,mid=2,light=3,rim=5}={})=>f=>{
 const chip=f.noise(seed)
 if(f.edge===0){
  if(f.side<4?f.y===0:f.x+f.y<(f.w+f.h)/2)return ramp[chip>.86?rim-1:rim]
  return ramp[f.side<4&&f.y===f.h-1?dark:light]
 }
 if(f.edge===1&&Math.min(f.w,f.h)>=8)return ramp[dark]
 return ramp[chip>.8?light:chip>.18?mid:dark]
}
// Feathers: offset rows of rounded tips with a light rim.
export const feather=(ramp,{row=3,wide=4,dark=0,mid=1,light=2,rim=3}={})=>f=>{
 const y=f.side<4?f.y:f.h-1-f.y,line=Math.floor(y/row),x=(f.side<4?f.around:f.x)+(line&1)*(wide>>1)
 const c=x%wide,at=y%row
 if(at===row-1)return ramp[c===0?dark:rim]
 if(at===0&&c===0)return ramp[dark]
 return ramp[c===0?mid:at===0?mid:light]
}
// Scutes: broad plates with a dark seam and a lit upper left corner.
export const scute=(ramp,{wide=5,tall=4,dark=0,mid=1,light=2,rim=3}={})=>f=>{
 const line=Math.floor(f.y/tall),x=(f.side<4?f.around:f.x)+(line&1)*(wide>>1),c=((x%wide)+wide)%wide,r=f.y%tall
 if(c===0||r===tall-1)return ramp[dark]
 if(r===0)return ramp[c===1?rim:light]
 return ramp[c===1?light:mid]
}
