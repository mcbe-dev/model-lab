// Surface rules for the Netherglow creatures. A rule takes one described texel and returns its color.
import {colors,mane} from '../paint.mjs'
import {patch} from './face.mjs'
const {round,min,max}=Math
export {colors,patch}
export const ramp=text=>text.split(' ').map(h=>parseInt(h+'ff',16))
export const tone=(list,t)=>list[max(0,min(list.length-1,round(t)))]
// Netherrack hide: crimson above, magenta on the flanks, in patches of one to three texels with a few dark
// scabs. back shifts the upper faces, wall the sides.
export const hide=({base=2.6,seed=1,top=colors.hide,wall=colors.flank}={})=>f=>{
 const n=f.noise(seed,2),k=f.noise(seed+11,1)
 let t=base+(n-.5)*2.2+(k>.8?.9:k<.16?-.9:0)
 if(f.wall)t+=f.y===0&&f.h>2?.5:f.y===f.h-1&&f.h>3?-.6:0
 return tone(f.wall?wall:top,t-(f.side===5?1.3:0))
}
// Charcoal markings, ears and pads.
export const char=({base=1.4,seed=5}={})=>f=>tone(colors.char,base+(f.noise(seed,2)-.5)*1.6+(f.y===0&&f.wall?.5:0)-(f.side===5?.6:0))
// Letters shared by every hand-drawn map. w y p are glowstone and never go out. a o e belong to the mane and
// burn down with it. n b B are blackstone from dark to light, t T teeth, k is charcoal, r and d are bright and dark hide.
export const key={
 w:()=>colors.stone[5],y:()=>colors.stone[4],p:()=>colors.stone[2],q:()=>colors.stone[1],
 a:()=>mane()[4],o:()=>mane()[2],e:()=>mane()[1],
 c:()=>colors.fire[4],f:()=>colors.fire[2],
 n:()=>colors.basalt[1],b:()=>colors.basalt[2],B:()=>colors.basalt[4],t:()=>colors.tooth[3],T:()=>colors.tooth[5],
 k:()=>colors.char[1],K:()=>colors.char[2],r:()=>colors.hide[4],d:()=>colors.hide[1]
}
// A drawing over a base rule, one text row list per face. Rows on the sides count from the front edge
// backward, on the top from the front edge to the rear, seen from above with the creature's right on the left.
export const map=(base,faces)=>f=>{
 const name=f.side===0||f.side===2?'side':f.face,rows=faces[name]
 if(!rows)return base(f)
 const c=name==='side'?f.k:f.i,r=f.side>=4?f.k:f.y,v=key[rows[r]?.[c]]
 return v?v(f):base(f)
}
// A tail or limb that burns toward its tip. far is the tip in model units along the axis, reach the length of
// the white-hot part. The border is ragged from row to row and ends in a scorched rim.
export const torch=(base,{axis='wz',far,reach=3,seed=2})=>f=>{
 const row=f.wall&&f.side%2===0?f.y*3+f.side:f.i*3+f.side*5,d=far-f[axis]-[0,2,1,3,0,1,2][(row+seed)%7]*.8
 if(f.side===3)return tone(colors.stone,3.4+f.noise(seed,1)*2)
 if(d<reach)return tone(colors.stone,3.4+f.noise(seed,1)*2)
 if(d<reach+1)return colors.stone[2]
 if(d<reach+2)return colors.fire[2]
 if(d<reach+3)return colors.hide[0]
 return base(f)
}
// Blackstone plates with worn, lighter upper edges.
export const rock=({base=2.6,seed=1,list=colors.basalt}={})=>f=>{
 const n=f.noise(seed,2),k=f.noise(seed+9,1)
 return tone(list,base+(n-.5)*2.4+(k>.82?1:k<.15?-1:0)+(f.wall?(f.y===0?.8:f.y===f.h-1&&f.h>3?-.8:0):f.side===4?.5:-1))
}
// One material grown over another. where(f) runs from 0, bare, to 1, covered, and breaks up along patches.
export const crust=(base,over,where,seed=3,size=2)=>f=>f.noise(seed,size)*.7+f.noise(seed+4,size>2?2:1)*.3<where(f)?over(f):base(f)
// A body that dissolves into fire along the axis z, backward, or y, downward. root is where the texel count
// starts in model units. The hide chars at from, burns white in the middle and frays into holes at to. The fire
// is part of the mane and burns down with it.
export const blaze=(base,{axis='z',root,from,to,seed=1,fray=4})=>f=>{
 const n=axis==='z'?f.wz-root:root-1-f.wy,cap=axis==='z'?f.side%2&&f.wall:!f.wall
 const lane=cap?f.x*7+f.y*13:axis==='y'?f.around:f.wall?f.wy+f.side*40:f.wx+f.side*40
 const h=k=>patch(lane,k*3,seed+k,1),fine=f.noise(seed+6,1)
 const start=from+(h(1)-.5)*3.4,end=to-h(2)*fray
 if(n<start-1)return base(f)
 if(n<start)return colors.char[2]
 if(n>=end||n>end-2.5&&fine>.74)return 0
 if(n<(from+to)/2-1&&fine<.1)return colors.hide[1]
 const near=1-Math.abs(n-(from+to)/2)/((to-from)/2)
 return tone(mane(),.3+near*4.9+(f.noise(seed+2,2)-.5)*2.6+(fine>.8?.8:0))
}
export const marks=(base,...list)=>list.reduce((rule,add)=>add(rule),base)
