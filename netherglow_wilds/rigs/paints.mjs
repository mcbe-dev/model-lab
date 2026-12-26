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
// burn down with it. k is charcoal, r and d are bright and dark hide.
export const key={
 w:()=>colors.stone[5],y:()=>colors.stone[4],p:()=>colors.stone[2],q:()=>colors.stone[1],
 a:()=>mane()[4],o:()=>mane()[2],e:()=>mane()[1],
 c:()=>colors.fire[4],f:()=>colors.fire[2],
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
export const marks=(base,...list)=>list.reduce((rule,add)=>add(rule),base)
