// Surface rules for the jointed guardians. A rule takes one described texel and returns its color. Every rule
// works in clusters of about two texels and in the box's own directions, so nothing breaks at a corner.
import {colors} from '../paint.mjs'
import {patch} from './face.mjs'
const {round,floor,abs,min,max,hypot}=Math
export {colors,patch}
export const ramp=text=>text.split(' ').map(h=>parseInt(h+'ff',16))
export const tone=(list,t)=>list[max(0,min(list.length-1,round(t)))]
// Light on a plain box: a lit upper edge, a shaded foot, quiet side edges, a brighter top and a dark underside.
export function relief(f,{rim=1,foot=1,edge=.6,top=.1,under=1}={}){
 if(f.wall)return f.y===0&&f.h>1?rim:f.y===f.h-1&&f.h>2?-foot:(f.x===0||f.x===f.w-1)&&f.w>4?-edge:0
 if(f.side===5)return -under
 return top+(f.w>2&&f.h>2&&(f.y===f.h-1||f.x===0)?rim*.6:0)
}
const spots=(n,much=1)=>n>.78?much:n<.2?-much:0
// Beaten metal, glaze and polished stone: crisp edges and a 2-texel mottle.
export const plate=(list,{base=2.6,seed=1,mottle=1,...light}={})=>f=>tone(list,base+relief(f,light)+spots(f.noise(seed),mottle))
// Packed sand: a calm field with soft patches and wavy layers that run level around the whole body.
// gap is the distance between layers in model units. loose adds slipping streaks that fall from an edge.
export const packed=(list,{base=3,seed=2,gap=6,offset=0,loose=0}={})=>f=>{
 const run=f.wall?f.side%2?f.wx:f.wz+37:f.wx+f.wz,sway=floor(patch(floor(run/3),f.side,seed,1)*2)
 const level=(((f.wy+offset+sway)%gap)+gap)%gap
 let t=base+relief(f,{rim:.8,edge:.4,top:0})+(f.noise(seed,3)>.68?.6:f.noise(seed+3)<.16?-.7:0)
 if(f.wall&&gap&&f.h>gap&&f.edge>0)t+=level===0?-.9:level===1?.5:0
 if(f.wall&&loose&&patch(run,0,seed+5,2)<loose&&f.y>f.h*.45)t-=.9
 return tone(list,t)
}
// Smooth hide: close tones in patches with a lighter back and a darker belly edge.
export const coat=(list,{base=2.6,seed=3,size=2,...light}={})=>f=>tone(list,base+relief(f,{rim:.7,foot:.8,edge:.3,...light})+spots(f.noise(seed,size),.7))
// Long hair: vertical locks with staggered tips. The lower rows break into a darker fringe.
export const fur=(list,{base=2.6,seed=4,fringe=2,lock=2,...light}={})=>f=>{
 if(!f.wall)return coat(list,{base,seed,...light})(f)
 const own=patch(f.around,0,seed,lock),shift=floor(own*3),run=patch(f.around,floor((f.y+shift)/3),seed+3,1)
 if(f.y>=f.h-fringe-shift&&f.around%lock===0&&f.h>4)return tone(list,base-1.6)
 return tone(list,base+(f.y===0?1:0)+(own-.5)*.9+spots(run,.8)-(f.y===f.h-1?.8:0))
}
// Armor and reptile plates in offset rows with a dark seam and a lit upper corner.
export const scute=(list,{base=2.6,wide=5,tall=4,seed=5}={})=>f=>{
 const line=floor(f.y/tall),x=(f.wall?f.around:f.x)+(line&1)*(wide>>1),c=((x%wide)+wide)%wide,r=f.y%tall
 const t=c===0||r===tall-1?-1.1:r===0?c===1?1.2:.6:c===1?.5:patch(floor(x/wide),line,seed,1)>.7?.4:0
 return tone(list,base+t+(f.side===5?-1:f.side===4?.4:0))
}
// Feathers: offset rows of rounded tips with a light rim.
export const plume=(list,{base=2.4,row=3,wide=4}={})=>f=>{
 const y=f.wall?f.y:f.h-1-f.y,line=floor(y/row),x=(f.wall?f.around:f.x)+(line&1)*(wide>>1),c=x%wide,at=y%row
 return tone(list,base+(at===row-1?c===0?-1.2:1.2:c===0?-.8:at===0?-.3:.2)-(f.side===5?1:0))
}
// Linen strips wound around a limb, slightly slanted, with a shadow under each turn.
export const wrap=(list,{base=3.4,seed=6,tall=3,slant=5}={})=>f=>{
 const y=(f.wall?f.y+floor(f.around/slant):f.y+floor(f.x/slant)),r=((y%tall)+tall)%tall
 return tone(list,base+(r===0?.9:r===tall-1?-1.1:0)+spots(f.noise(seed),.5)+(f.side===5?-1:0))
}
// Stripes in the standing model. axis is wx, wy or wz, each rule in the list covers `wide` units.
export const stripes=(rules,{wide=2,axis='wy',offset=0}={})=>f=>{
 const n=floor((f[axis]+offset)/wide),k=rules.length
 return rules[((n%k)+k)%k](f)
}
// A light source: the center of the face burns brightest.
export const glow=(list,{base=2,power=2.4}={})=>f=>{
 const r=max(f.X/max(1,f.w/2),f.Y/max(1,f.h/2))
 return tone(list,base+power*(1-r)+(f.noise(9)>.7?.5:0))
}
// Another rule per face. left and right share `side`. `rest` covers whatever is not named.
export const on=rules=>f=>(rules[f.face]??(f.side===0||f.side===2?rules.side:undefined)??rules.rest)(f)
// A drawing in text rows over a base rule. Each letter picks a color from the key, a dot keeps the base.
// The drawing sits on one face, or on both sides when face is 'side', counted from the front edge backward.
export const draw=(base,key,{face='front',rows,x=0,y=0,mirror=false})=>f=>{
 if(face==='side'?f.side!==0&&f.side!==2:f.face!==face)return base(f)
 let c=face==='side'?f.k:face==='back'?f.w-1-f.x:f.x
 if(mirror)c=min(c,f.w-1-c)
 const v=key[rows[f.y-y]?.[c-x]]
 return v===undefined?base(f):typeof v==='function'?v(f):v
}
// A drawing that is pinned to the standing model instead of one box, so a face can run over several plates.
// x and y name the upper left texel in model units. It shows on the front, or on the back when face is 'back'.
export const mural=(base,key,{face='front',rows,x,y})=>f=>{
 if(f.face!==face)return base(f)
 const v=key[rows[y-f.wy]?.[f.wx-x]]
 return v===undefined?base(f):typeof v==='function'?v(f):v
}
// Rows of beads between gold wires, such as a broad collar. Each row is [ramp, tone], long beads take two texels.
export const beads=(rows,{wide=2}={})=>f=>{
 const n=f.wall?f.y:f.side===4?f.h-1-f.y:0,[list,base]=rows[n%rows.length],at=f.wall?f.around:f.x
 return tone(list,base+(at%(wide+1)===wide?-1.2:at%(wide+1)===0?.6:0)-(f.side===5?1.5:0))
}
// Pleated linen with soft vertical folds and a colored hem.
export const pleat=(list,hem,{base=3.6,wide=3,seed=7,foot=2}={})=>f=>{
 if(f.wall&&f.y>=f.h-foot&&hem)return hem(f)
 const c=(f.wall?f.around:f.x)%wide
 return tone(list,base+(c===0?-1.2:c===1?.7:0)+(f.noise(seed)>.8?.5:0)+(f.y===0&&f.wall?-.8:0)-(f.side===5?1.2:0))
}
// Stack several drawings or marks on one base rule.
export const marks=(base,...list)=>list.reduce((rule,add)=>add(rule),base)
