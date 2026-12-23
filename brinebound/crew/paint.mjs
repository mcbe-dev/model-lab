// Texture painter for the dock and quay creatures.
//
// Every texel knows where it sits on the resting model. Grain, coat patterns and contact shadows are sampled
// there, so a patch of fur or a stripe runs on across a seam between two boxes instead of restarting at every
// edge. Metal, enamel and wood keep the beveled finish of the machines.
import {PNG} from 'pngjs'
import {colors} from '../paint.mjs'
import {apply} from './kit.mjs'
import {matrix} from './kit.mjs'

const parse=map=>Object.fromEntries(Object.entries(map).map(([k,v])=>[k,v.split(' ').map(h=>parseInt(h+'ff',16))]))
// Six tones from shadow to highlight. These join the shared ramps in ../paint.mjs. Fur, feather and hide need
// closer steps than metal, so that a mottled coat stays calm next to brass and enamel.
export const ramps={...colors,...parse({
 white:'7f93a8 a9bac7 ccd8dd e3eae8 f3f5ee ffffff',
 slate:'2f3b4c 445467 5d6f82 7a8c9c 9aabb7 bfccd2',
 tar:'10151f 1a2130 262f40 353f51 485465 64707e',
 navy:'121a33 1b2748 27375f 36497a 4d6496 7389b3',
 sand:'8f5f45 b07f58 cda176 e2c094 f1d9b2 fbeed3',
 russet:'6e2f22 93452a b65f33 d17c42 e59b5b f3bd82',
 umber:'33201f 4a2d28 633d31 7d513c 98694b b68a62',
 coral:'8f2a3c b93b45 dd5650 f27a64 fb9f7f ffc6a2'
})}
const D={ink:['dark',1,'flat'],glass:['light',3,'glow'],light:['light',2,'glow'],shine:['shine',3,'flat']}
// Named paints: ramp, resting tone and grain. A creature adds its own with sculpt({paints}).
export const library={
 ...Object.fromEntries(['bronze','reef','rose','gold','dark','oak','pearl','cloth','foam','blush','pink'].map(k=>[k,[k,2,'cast']])),
 ...D,
 navy:['navy',2,'cloth'],canvas:['sand',3,'cloth'],red:['rose',2,'cloth'],rope:['sand',3,'rope'],
 plank:['oak',3,'plank'],steel:['slate',3,'cast'],
 sand:['sand',3,'fur'],russet:['russet',3,'fur'],umber:['umber',2,'fur'],slate:['slate',3,'fur'],white:['white',3,'fur'],tar:['tar',2,'fur'],
 down:['white',4,'feather'],mantle:['slate',3,'feather'],jet:['tar',2,'feather'],
 skin:['pink',3,'hide'],flesh:['coral',3,'hide'],hide:['umber',3,'hide']
}
// Pixel art letters. Dots leave the painted surface alone.
export const letters={K:['dark',0],k:['dark',2],W:['shine',3],w:['white',3],
 R:['rose',2],r:['rose',3],o:['rose',1],P:['pink',3],p:['pink',4],G:['gold',3],g:['gold',2],y:['gold',4],
 B:['bronze',3],b:['bronze',1],N:['navy',2],n:['navy',1],S:['sand',4],s:['sand',2],T:['reef',3],t:['reef',1],
 C:['coral',3],c:['coral',2],U:['umber',2],u:['umber',1],L:['light',3],Z:['slate',3],z:['slate',1],A:['tar',1],a:['tar',3]}

function hash(a,b,c,d=0){
 let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647)^Math.imul(d|0,1274126177)
 h=Math.imul(h^h>>>13,1274126177);h=Math.imul(h^h>>>15,2246822519)
 return ((h^h>>>16)>>>0)/4294967296
}
// Smooth value noise, 0 to 1.
export function noise(x,y,z,seed=0){
 const [a,b,c]=[x,y,z].map(Math.floor),s=[x-a,y-b,z-c].map(t=>t*t*(3-2*t))
 let sum=0
 for(let i=0;i<8;i++){
  const [u,v,w]=[i&1,i>>1&1,i>>2]
  sum+=hash(a+u,b+v,c+w,seed)*(u?s[0]:1-s[0])*(v?s[1]:1-s[1])*(w?s[2]:1-s[2])
 }
 return sum
}
const step=(v,low,high)=>v>high?1:v<low?-1:0
// Each grain returns a tone offset for a texel. `a` runs along the face and `b` down it, both in model units.
const grains={
 flat:()=>0,
 // Short staggered tufts over broad soft patches.
 fur({x,y,z,a,b,seed}){
  const patch=step(noise(x/3.1,y/4.2,z/3.1,seed),.3,.7),column=Math.floor(a)
  const tuft=hash(column,Math.floor((b+3*hash(column,7,seed))/3),seed,3)
  return patch||(tuft>.84?1:tuft<.13?-1:0)
 },
 // Wet skin: larger, quieter patches.
 hide:({x,y,z,seed})=>step(noise(x/3.8,y/3,z/3.8,seed),.27,.72),
 // Overlapping rows with a darker lower edge on every other feather.
 feather({x,y,z,a,b,seed,top}){
  const row=Math.floor(b/3),col=Math.floor((a+(row&1?1.5:0))/3),low=b-3*row>2
  const n=hash(col,row,seed,5)
  if(top)return step(noise(x/3,y/3,z/4,seed),.3,.72)
  return low?(n>.35?-1:0):n>.78?1:0
 },
 // Long folds.
 cloth({x,y,z,a,b,seed}){
  const fold=hash(Math.floor(a/2),Math.floor(b/7),seed,2)
  return fold>.74?1:fold<.26?-1:step(noise(x/2.4,y/4,z/2.4,seed),.2,.84)
 },
 rope:({a,b,seed})=>((Math.floor(a)+Math.floor(b))%3+3)%3===0?-1:hash(Math.floor(a),Math.floor(b),seed)>.8?1:0,
 // Boards along the longer side of the face, with seams, nicks and long streaks.
 plank({i,j,W,H,seed}){
  const [along,across,wide]=W>=H?[i,j,H]:[j,i,W],board=Math.floor(across/3)
  if(wide>3&&across%3===2)return -2
  const streak=hash(Math.floor((along+5*hash(board,1,seed))/4),across,seed,4)
  return streak>.76?1:streak<.22?-1:0
 }
}
const beveled=new Set(['cast','plank'])
const faces={left:[[-1,0,0],[0,0,-1],[0,-1,0]],front:[[0,0,-1],[1,0,0],[0,-1,0]],right:[[1,0,0],[0,0,1],[0,-1,0]],back:[[0,0,1],[-1,0,0],[0,-1,0]],top:[[0,1,0],[1,0,0],[0,0,-1]],bottom:[[0,-1,0],[1,0,0],[0,0,1]]}
// Directions over a hemisphere, as [along, down, out].
const rays=[[0,0,1]]
for(const [tilt,count,turn] of [[35,5,0],[65,8,.4]])for(let i=0;i<count;i++){
 const a=2*Math.PI*(i+turn)/count,t=tilt*Math.PI/180
 rays.push([Math.sin(t)*Math.cos(a),Math.sin(t)*Math.sin(a),Math.cos(t)])
}
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const reach=3.4
function solid(cube){
 const center=cube.origin.map((v,i)=>v+cube.size[i]/2),turn=matrix((cube.rotation??[0,0,0]).map((v,i)=>i===1?v:-v))
 const half=cube.size.map(v=>v/2+(cube.inflate??0))
 return {cube,center,turn,axes:[0,1,2].map(i=>turn.map(r=>r[i])),half,far:Math.hypot(...half)}
}
const inside=(b,p)=>b.axes.every((axis,i)=>Math.abs(dot(p.map((v,k)=>v-b.center[k]),axis))<b.half[i]-1e-6)
// Distance along a ray to a box, or infinity.
function hit(b,p,d){
 let near=-Infinity,far=Infinity
 const o=p.map((v,k)=>v-b.center[k])
 for(let i=0;i<3;i++){
  const at=dot(o,b.axes[i]),v=dot(d,b.axes[i])
  if(Math.abs(v)<1e-9){if(Math.abs(at)>b.half[i])return Infinity;continue}
  const [s,e]=[(-b.half[i]-at)/v,(b.half[i]-at)/v].sort((m,n)=>m-n)
  near=Math.max(near,s);far=Math.min(far,e)
 }
 return near>far||far<0?Infinity:Math.max(0,near)
}
export function paintCrew(p){
 const cubes=p.bones.flatMap(b=>b.cubes),boxes=cubes.slice().sort((a,b)=>b.size[1]+b.size[2]-a.size[1]-a.size[2])
 let width=64,height
 do{
  width*=2
  let x=0,y=0,line=0
  for(const c of boxes){
   const [w,h,d]=c.size
   if(x+2*(w+d)>width){x=0;y+=line;line=0}
   c.uv=[x,y];x+=2*(w+d);line=Math.max(line,h+d)
  }
  height=2**Math.ceil(Math.log2(y+line))
 }while(height>width)
 const im=new PNG({width,height}),paints={...library,...p.crew.paints},inks={...letters,...p.crew.inks}
 const solids=cubes.map(solid)
 for(const [index,b] of solids.entries()){
  const {cube}=b,[w,h,d]=cube.size,[u,v]=cube.uv,own=paints[cube.paint]
  if(!own)throw Error(p.id+' has no paint named '+cube.paint)
  const near=solids.filter(o=>o!==b&&!o.cube.quiet&&Math.hypot(...o.center.map((n,i)=>n-b.center[i]))<o.far+b.far+reach)
  const seed=Array.isArray(own)?[...own[0]].reduce((n,c)=>n*31+c.charCodeAt(0)|0,7)&1023:77
  for(const [name,[normal,along,down]] of Object.entries(faces)){
   const [W,H,a0,b0]={left:[d,h,0,d],front:[w,h,d,d],right:[d,h,d+w,d],back:[w,h,2*d+w,d],top:[w,d,d,0],bottom:[w,d,d+w,0]}[name]
   const [N,A,V]=[normal,along,down].map(k=>apply(b.turn,k)),k=normal.findIndex(Boolean),top=N[1]>.7,under=N[1]<-.7
   const art=cube.art?.[name]
   if(art&&(art.length!==H||art.some(r=>r.length!==W)))throw Error(p.id+' '+cube.paint+' '+name+' art must be '+W+' x '+H)
   const plain=new Set(),free=(q,far)=>{const o=q.map((n,i)=>n+N[i]*far);return !near.some(s=>inside(s,o))}
   for(let j=0;j<H;j++)for(let i=0;i<W;i++){
    const q=b.center.map((n,m)=>n+N[m]*b.half[k]+A[m]*(i+.5-W/2)+V[m]*(j+.5-H/2)),[x,y,z]=q
    const letter=art?.[j][i]
    let color
    if(letter&&letter!=='.'&&letter!==' '){
     const pick=inks[letter]
     if(!pick)throw Error(p.id+' has no ink '+letter)
     color=ramps[pick[0]][pick[1]]
    }else{
     const wobble=noise(x/1.7,y/1.7,z/1.7,seed+9)*2-1
     let [ramp,tone,grain]=typeof own==='function'?own({x,y,z,side:name,normal:N,n:wobble,i,j,W,H,s:Math.sign(x)}):own
     grain??='fur';tone??=3
     const ctx={x,y,z,i,j,W,H,top:top||under,seed,a:top||under?x+32:Math.abs(N[0])>Math.abs(N[2])?z+32:x+32,b:top||under?z+32:32-y}
     if(beveled.has(grain)){
      // The machines' finish: a lit upper and leading edge, a dark lower and trailing edge.
      if(grain==='cast'){
       const X=i+a0+u+index*5,Y=j+b0+index*3,n=Math.sin(X*.89+Math.floor(Y/2)*1.2)+Math.cos(Y*1.7+Math.floor(X/3))
       tone+=n>.78?1:n<-.98?-1:0
       if(ramp==='reef'&&n<-1.36)ramp='bronze'
       if(ramp==='oak'&&i%4===0)tone--
      }else tone+=grains.plank(ctx)
      if(!j&&H>1)tone+=ramp==='bronze'?2:1
      if(j===H-1&&H>2)tone--
      if(!i&&W>1)tone++
      if(i===W-1&&W>2)tone--
     }else if(grain==='glow'){
      const edge=Math.min(i,j,W-1-i,H-1-j)
      tone+=edge>0||Math.min(W,H)<3?1:-1
     }else if(grain!=='flat'){
      tone+=grains[grain](ctx)
      // Soft parts light up only on a free upper edge and darken only at a free hem.
      if(!top&&!under&&H>1){
       const up=V.map(n=>-n)
       if(!j&&free(q.map((n,m)=>n+up[m]),.3)&&free(q.map((n,m)=>n+up[m]),-.5)&&hash(i,index,name.length)>.3)tone++
       if(j===H-1&&H>2&&free(q.map((n,m)=>n-up[m]),-.5)&&hash(i,index,name.length,8)>.25)tone--
      }
     }
     if(top)tone++
     if(under)tone--
     if(grain!=='flat'&&grain!=='glow'){
      // Contact shadow: how much of the open hemisphere another part covers.
      let shade=0
      const from=q.map((n,m)=>n+N[m]*.06)
      if(near.length)for(const [r,s,o] of rays){
       const dir=[0,1,2].map(m=>A[m]*r+V[m]*s+N[m]*o)
       let t=Infinity
       for(const other of near)t=Math.min(t,hit(other,from,dir))
       if(t<reach)shade+=(1-t/reach)*(.4+.6*o)
      }
      tone-=shade>3.6?2:shade>1.7?1:0
     }
     color=ramps[ramp][Math.max(0,Math.min(5,Math.round(tone)))]
    }
    plain.add(color)
    im.data.writeUInt32BE(color,4*((v+b0+j)*width+u+a0+i))
   }
   // Deep shade can level a covered face to one tone. A few nicks keep it alive when a joint opens.
   if(plain.size===1&&W*H>=9){
    const [color]=plain,ramp=Object.values(ramps).find(r=>r.includes(color)),tone=ramp.indexOf(color)
    const nick=(i,j)=>hash(i>>1,j>>1,index,name.length)>.72,spots=[...Array(W*H).keys()].map(k=>[k%W,Math.floor(k/W)])
    const worn=spots.filter(([i,j])=>nick(i,j)),marks=worn.length||W*H<16?worn:spots.filter(([i,j])=>i>>1===W>>2&&j>>1===H>>2)
    for(const [i,j] of marks)im.data.writeUInt32BE(ramp[tone<5?tone+1:4],4*((v+b0+j)*width+u+a0+i))
   }
  }
 }
 for(const c of cubes){delete c.art;delete c.quiet}
 return im
}
