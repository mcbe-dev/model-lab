import {rock,gem,ivory,membrane} from './void_watcher/palette.mjs'
import {violet} from './rigs/paints.mjs'
import {PNG} from 'pngjs'
// Building blocks and inventory items for the Hollow. They reuse the Watcher
// ramps: basalt for masonry, violet energy for crystal light and ivory for trim.
const rgba=hex=>parseInt(hex+'ff',16)
const R=rock.map(rgba),G=gem.map(rgba),I=ivory.map(rgba),M=membrane.map(rgba),V=violet.map(rgba)
// A repeatable per-texel hash keeps the masonry varied without random noise between builds.
const hash=(x,y,s=0)=>{let n=(x*374761393+y*668265263+s*2147483647)>>>0;n=(n^n>>>13)*1274126177>>>0;return (n^n>>>16)/4294967296}
const wrap=(n,m=16)=>(n%m+m)%m

// Every full-cube pattern repeats every 16 texels, so faces tile across blocks and around corners.
// Blocks use the upper half of the basalt ramp so masonry reads beside the darker creature shells.
// Patterns are built from 2 to 4 texel clusters. Mortar and recesses use the second step, never pure black.
// The hash is signed. Shift it to 0..1 for thresholds.
const unit=(x,y,s)=>hash(x,y,s)+.5
const cell=(x,y,n,s)=>unit(Math.floor(x/n),Math.floor(y/n),s)
// Crystal chunks for the ore-like vein: h highlight, l light, m mid, d shade, e dark lower-right edge.
const chunks=[
 ['.hl..','lllm.','.mmdd','..dde'],
 ['hl.','lmd','.de'],
 ['lm','de']
]
const styles={
 // Running bond of dressed basalt bricks, four texels a course. Each brick has a lit upper
 // edge, a quiet body with one darker patch and a shaded lower row. One brick per tile is cracked.
 brick(side,x,y){
  const row=Math.floor(y/4),ty=y%4,shift=(row%2)*4,bx=wrap(x+shift,8),id=Math.floor(wrap(x+shift)/8)+row*2
  if(ty===3||bx===7)return R[1]
  const tone=unit(id,row,2)<.3?-1:unit(id,row,3)>.8?1:0
  if(id===5&&ty===1&&bx>1&&bx<5)return R[2]
  if(ty===0)return R[bx===0?6:5+Math.min(0,tone)]
  if(ty===2)return R[3+Math.max(0,tone)]
  if(bx===0)return R[5+Math.min(0,tone)]
  const patch=unit(id,row,4),at=Math.floor(patch*4)+1
  return R[4+tone-(bx>=at&&bx<at+2?1:0)]
 },
 // Dressed basalt cut by a dark seam. Star crystal sets in four clusters of different sizes along
 // the seam, like an ore. The seam meets the next block at the same height on every edge.
 vein(side,x,y){
  for(const [cx,cy,shape] of [[1,3,0],[8,8,1],[12,2,2],[4,12,1],[13,13,2]]){
   const c=chunks[shape][y-cy]?.[x-cx]
   if(c&&c!=='.')return G[{e:1,d:2,m:4,l:5,h:7}[c]]
  }
  const a=7+Math.round(2*Math.sin(2*Math.PI*x/16))
  if(y===a)return R[1]
  if(y===a+1)return R[2]
  const slab=cell(x+3,y+1,4,7),p=slab<.3?3:slab>.75?5:4
  return R[y===0||x===0?Math.min(6,p+1):p]
 },
 // Garden loam under a cap of violet duskmoss that hangs a few texels over each side.
 moss(side,x,y){
  const clump=cell(x+1,y,2,8)
  const moss=()=>cell(x,y+1,2,11)>.94&&wrap(x+y,2)===0?G[4]:M[clump>.66?2:clump>.25?1:0]
  if(side===4)return moss()
  if(side===5)return soil(x,y)
  const hang=2+Math.round(1.2*Math.sin(2*Math.PI*x/16)+.8*Math.sin(6*Math.PI*x/16+.5))
  if(y<hang)return y===0?M[2]:moss()
  if(y===hang)return R[2]
  return soil(x,y)
 },
 // Dressed basalt for the decorative blocks. Tall faces split into staggered courses of cut
 // stone. Each stone has a lit upper and left edge, a shaded lower row, mottled 2 to 3 texel
 // patches in three close tones, chipped corners and now and then a crack with a violet glint.
 ashlar(side,x,y,w,h){
  const seed=w*31+h*7+side*3
  const mottle=(i,j)=>{const m=cell(i+seed,j+2*seed,2,12),n=cell(i+1+seed,j+seed,3,14);return m<.3?3:m>.78?5:n>.82?5:4}
  if(side>=4){
   if(side===5)return R[x===0||y===0?3:mottle(x,y)-1]
   if(x===0||y===0)return R[5]
   if(x===w-1||y===h-1)return R[3]
   return R[mottle(x,y)]
  }
  // Courses four or five texels tall, with vertical joints offset by half a stone.
  const course=h>=6?(h%5===0||h>=10?5:4):h,row=Math.floor(y/course),ty=y%course
  const len=w>=8?Math.max(4,Math.round(w/2)):w,shift=row%2?Math.floor(len/2):0,sx=wrap(x+shift,len),stone=Math.floor((x+shift)/len)
  const joint=h>=6&&(ty===course-1&&y<h-1||w>=8&&sx===len-1&&x<w-1)
  if(joint)return R[2]
  if(y===h-1)return R[x%3===1?3:2]
  const id=unit(stone,row,seed+15)
  // A crack runs down from the top edge of one stone in five.
  if(id>.8&&h>=4){
   const cx=Math.floor(len*.4)+(ty>>1)%2
   if(sx===cx&&ty>0&&ty<course-2)return ty===2&&id>.9?G[2]:R[1]
   if(sx===cx+1&&ty>0&&ty<course-2)return R[5]
  }
  if(ty===0)return R[(sx===0||sx===len-2)&&id<.35?4:6]
  if(sx===0&&w>3)return R[5]
  if(ty===course-2&&h>=6)return R[3]
  return R[mottle(x,y)]
 },
 // A ledge or cornice: a bright lip with nicks over a mottled band and a shaded underside,
 // with a sunk dish on top for anything set in it.
 ledge(side,x,y,w,h){
  const seed=w*17+h*5+side
  const mottle=(i,j)=>{const m=cell(i+seed,j+seed,2,16);return m<.3?3:m>.75?5:4}
  if(side===5)return R[x===0||y===0?3:mottle(x,y)-1]
  if(side===4){
   const X=Math.abs(x+.5-w/2),Y=Math.abs(y+.5-h/2),edge=Math.min(x,y,w-1-x,h-1-y)
   if(w>=12&&X<4&&Y<4)return R[X<3&&Y<3?(cell(x,y,2,17)>.7?2:1):2]
   if(edge===0)return R[unit(x+y,seed,18)>.85?4:6]
   if(edge===1)return R[mottle(x,y)-1]
   return R[mottle(x,y)]
  }
  if(y===0)return R[unit(x,seed,19)>.86?4:unit(x>>1,seed,21)>.6?5:6]
  if(y===h-1&&h>1)return R[mottle(x,y)-1]
  return R[mottle(x,y)]
 },
 // Owlet feather: a bare quill, a violet shaft and plates with slanted barb lines.
 calamus(side,x,y,w,h){return I[side>=4?1:(y===0?1:y<h-1?3:2)-(side%2?0:1)]},
 shaft(side,x,y,w,h){return V[side>=4?4:side%2?(y===h-1?3:4):x===0?3:2]},
 barb_left:(...at)=>barb(R,[6,5,4],-1,...at),
 barb_right:(...at)=>barb(R,[6,5,4],1,...at),
 band_left:(...at)=>barb(V,[4,3,3],-1,...at),
 band_right:(...at)=>barb(V,[4,3,3],1,...at),
 tip(side,x,y,w,h){return G[side===4?6:side===5?3:y===0?(x?6:7):x?4:5]},
 // Matte violet metal: a lit left edge, a broad mid tone and a shaded foot.
 metal(side,x,y,w,h){
  if(side>=4)return V[side===4?4:1]
  const tone=y===0?4:y===h-1?2:x===0&&w>1?4:3
  return V[Math.max(1,tone-(side%2?0:1))]
 },
 collar(side,x,y,w,h){return side===5?V[x===0||y===0?2:1]:side===4?V[x===0||y===0||x===w-1||y===h-1?4:2]:V[x===w-1?2:x===0?4:3]},
 ivorytip(side,x,y){return I[side===4?5:side===5?2:side%2?4:3]},
 // Glass flask: empty glass with a glint above, the bright surface of the nectar, deeper color below.
 flask(side,x,y,w,h){
  if(side===4)return V[x===0||y===0?3:x===w-1||y===h-1?1:2]
  if(side===5)return G[x===0||y===0||x===w-1||y===h-1?0:1]
  if(y<2)return x===1&&w>2||x===2&&y===0?V[4]:V[y?0:1]
  if(y===2)return G[x===w-1?5:x<2?7:6]
  if(y===3)return G[x===1?6:x>=w-2?3:4]
  return G[x===3?5:x>=w-2?2:3]
 },
 glass(side,x,y,w,h){
  if(side===4)return V[x===0||y===0?4:2]
  if(side===5)return V[x===0||y===0?1:0]
  return V[x===1?(y===h-1?3:4):x===w-1?1:2]
 },
 rib(side,x,y,w,h){return R[side===4?6:side===5?2:y===0?6:y===h-1?3:side%2?5:4]},
 cork(side,x,y,w,h){return I[side===4?(x+y?3:4):side===5?1:y===0?(x?3:4):2]},
 wrap(side,x,y,w,h){
  if(side>=4)return R[side===4?(x===0||y===0?6:5):2]
  return h===1?R[x===w-1?4:5+(x===0?1:0)]:(x+y)%3===0?V[2]:R[y===0?6:y===h-1?3:5]
 },
 // Roasted Duskcap: matte violet skin with scorched rims and a few pale spots, over quiet gills.
 pick(side,x,y,w,h){return I[side>=4?3:Math.max(1,(y<2?4:y%5===4?1:2)+(side%2?0:-1))]},
 gills(side,x,y,w,h){return side>=4?((x+y)%2?I[0]:V[0]):x%2?V[1]:I[side%2?1:0]},
 roast(side,x,y,w,h){
  if(side===5)return V[(Math.min(x,y,w-1-x,h-1-y))?1:0]
  if(side===4){
   const edge=Math.min(x,y,w-1-x,h-1-y)
   return V[edge?2:unit(x,y,w)>.7?2:4]
  }
  // One pale spot on two of the four sides, a dark scorch and a shaded lower row.
  if(side!==2&&side!==3&&y===0&&x===(side?w-2:1))return I[3]
  const scorch=x===(side*2+2)%w
  return V[Math.max(0,(y===h-1&&h>1?2:3)-(scorch?1:0)-(side%2?0:1))]
 },
 crown(side,x,y,w,h){
  if(side===4)return w>2&&x===1&&y===1?I[4]:V[(x*2+y)%5===4?2:x===w-1||y===h-1?3:4]
  if(side===5)return V[x===0?0:1]
  return V[side%2?4-(x===w-1?1:0):3-(x===w-1?1:0)]
 },
 // The Reliquary die: a framed field with the Sentinel's eye cut in as a groove and a
 // set star crystal for a pupil. The groove has a lit lower-right edge, like real carving.
 glyph(side,x,y,w,h){
  if(side>=4)return R[x===0||y===0?4:3]
  if(y===0||x===0)return R[6]
  if(y===h-1||x===w-1)return R[3]
  const mark=['...oooo...','.oo....oo.','o...pq...o','o...qr...o','.oo....oo.','...oooo...']
  const gx=x-1,gy=y-1,at=(i,j)=>mark[j]?.[i]??'.'
  const c=at(gx,gy)
  if(c==='o')return R[1]
  if(c==='p')return G[7]
  if(c==='q')return G[5]
  if(c==='r')return G[3]
  if(at(gx-1,gy-1)==='o'||at(gx-1,gy)==='o'||at(gx,gy-1)==='o')return R[6]
  const m=cell(x,y,2,13)
  return R[m<.3?4:m>.85?6:5]
 }
}
// Barb lines that rise away from the quill, which lies left (`out` 1) or right (-1) of the plate.
function barb(ramp,[lit,mid,low],out,side,x,y,w,h){
 if(side===4)return ramp[lit]
 if(side===5)return ramp[low-1]
 if(side%2===0)return ramp[y===0?mid:low]
 const away=(side===1)===(out>0)?x:w-1-x
 return ramp[y===0&&away===w-1?lit:[mid,low,lit][(y+away)%3]]
}
function soil(x,y){
 // Basalt pebbles, each a lit 2x2 cluster, sit in a loam of three close tones.
 const px=x+Math.floor(y/3)%2*2
 if(cell(px,y,3,10)>.6&&wrap(px,3)!==2&&wrap(y,3)!==2)return R[wrap(y,3)===0&&wrap(px,3)===0?6:5]
 const s=cell(x+1,y+2,2,9)
 return R[s>.6?3:2]
}

export function repaint(im,p){
 const seen=new Set()
 for(const c of p.bones.flatMap(b=>b.cubes)){
  const style=styles[c.paint]
  if(!style||seen.has(c.uv.join()))continue
  seen.add(c.uv.join())
  const [w,h,d]=c.size,[u,v]=c.uv
  const face=(fu,fv,fw,fh,side)=>{for(let j=0;j<fh;j++)for(let i=0;i<fw;i++)im.data.writeUInt32BE(style(side,i,j,fw,fh,c.size),4*((fv+j)*im.width+fu+i))}
  face(u,v+d,d,h,0);face(u+d,v+d,w,h,1);face(u+d+w,v+d,d,h,2);face(u+2*d+w,v+d,w,h,3);face(u+d,v,w,d,4);face(u+d+w,v,w,d,5)
 }
}
// Stack the parts of a crystal along a lean of `lean` degrees about Z or, with `axis` 0, about X.
// Each part turns about its own center, so the stack stays joined without a shared pivot.
export function spire(push,x,y,z,parts,lean=0,axis=2){
 const a=lean*Math.PI/180
 let along=0
 for(const [w,h,paint] of parts){
  const mid=along+h/2,off=Math.sin(a)*mid,cy=y+Math.cos(a)*mid
  const cx=axis===2?x+off:x,cz=axis===0?z-off:z
  const origin=[cx-w/2,cy-h/2,cz-w/2].map(v=>+v.toFixed(3))
  const cube={origin,size:[w,h,w],paint}
  if(lean){
   cube.rotation=axis===2?[0,0,lean]:[lean,0,0]
   cube.pivot=[cx,cy,cz].map(v=>+v.toFixed(3))
  }
  push(cube)
  along+=h
 }
}

export function addBlocks(product){
 const block=(id,description,light,extra)=>{
  const bone=product(id,description,8,23,null,light)
  return [bone('base',0,0,0),extra]
 }
 const solid={collision:{origin:[-8,0,-8],size:[16,16,16]},dampen:15}
 const cube=(id,style,description,light=0)=>{
  const [b]=block(id,description,light)
  b(0,0,0,16,16,16,style)
 }
 cube('hollow_basalt_bricks','brick','Dark basalt bricks laid in a running bond, the masonry of the shrine paths and owlet columns.')
 cube('starvein_basalt','vein','Polished basalt split by a thin seam of singing crystal. The seams join from block to block and give off a faint violet light.',4)
 cube('duskmoss_soil','moss','Garden loam under a cap of violet duskmoss. Spores glitter in the moss where Duskcaps take root.')
 {
  // Lamp profile: a stepped base, four posts around a cut crystal and a cornice cap.
  const [b]=block('crystal_lantern','A cut star crystal held between four basalt posts under a stepped cap. Owlets roost on these lanterns along the garden paths.',13)
  b(0,0,0,12,2,12,'ledge')
  b(0,2,0,10,1,10,'ashlar')
  // A stepped bipyramid reads as a cut gem rather than a glowing slab.
  b(0,3,0,4,2,4,'crystal')
  b(0,5,0,6,4,6,'crystal')
  b(0,9,0,4,2,4,'crystal')
  b(0,11,0,2,1,2,'pink')
  for(const x of [-4,4])for(const z of [-4,4])b(x,3,z,2,9,2,'ashlar')
  b(0,12,0,12,2,12,'ledge')
  b(0,14,0,7,1,7,'ashlar')
  b(0,15,0,2,1,2,'ivory')
 }
 {
  // A trough with a lit rim. The moss sits one texel below the rim, and the shoots lean apart.
  const [b]=block('basalt_planter','A basalt trough filled with duskmoss, sprouting crystal shoots and two button Duskcaps. Line them along terraces to edge the garden.',3)
  b(0,0,0,14,2,14,'ledge')
  for(const s of [-1,1]){
   b(s*6,2,0,2,7,14,'ashlar')
   b(0,2,s*6,10,7,2,'ashlar')
  }
  b(0,7,0,10,1,10,'moss')
  for(const [x,z,h,lean,axis] of [[-2.5,-2.5,4,-12,2],[.5,-3,3,18,0],[2.5,2.5,3,14,2]])spire(b,x,8,z,[[2,h,'crystal'],[1,1,'spark']],lean,axis)
  for(const [x,z,h] of [[2.5,-2,2],[-2,2,3]]){
   b(x,8,z,1,h,1,'stem')
   b(x,8+h,z,3,1,3,'cap')
  }
 }
}
export const blockRules={
 hollow_basalt_bricks:{collision:true,seconds:1.5},
 starvein_basalt:{collision:true,seconds:1.5},
 duskmoss_soil:{collision:true,seconds:.8},
 crystal_lantern:{collision:{origin:[-6,0,-6],size:[12,16,12]},selection:{origin:[-6,0,-6],size:[12,16,12]},seconds:.8},
 basalt_planter:{collision:{origin:[-7,0,-7],size:[14,9,14]},selection:{origin:[-7,0,-7],size:[14,12,14]},seconds:1},
 eye_reliquary:{collision:{origin:[-8,0,-8],size:[16,13,16]},selection:{origin:[-8,0,-8],size:[16,16,16]},seconds:1.5}
}

// 16x16 icons drawn at native resolution with a one-texel outline in a dark tone of the
// item's main material: violet for the shard, ivory for the fork and basalt for the rest.
const ink={o:R[0],1:R[1],2:R[2],3:R[3],4:R[4],5:R[5],6:R[6],A:G[0],B:G[1],C:G[2],D:G[3],E:G[4],F:G[5],H:G[6],W:G[7],p:I[0],q:I[1],r:I[2],s:I[3],t:I[4],u:I[5],m:M[0],n:M[1],w:M[2],a:V[0],b:V[1],c:V[2],d:V[3],e:V[4]}
export const items=[
 {id:'star_shard',title:'Star Shard',category:'items',stack:64,outline:'A',
  description:'A splinter of the fallen star. It hums a single note when two shards touch.',
  use:'A crafting material. The Rift Skitter hides these under its shelves.',
  art:[
  '................',
  '.......oo.......',
  '......oWWo......',
  '......oHFo......',
  '.....oHFEDo.....',
  '.....oFEDCo.....',
  '..o..oFEDCo..o..',
  '.oHo.oEEDCo.oHo.',
  '.oFEooEDCBooFEo.',
  '..oEDoEDCBoDCo..',
  '..oDCoDCBAoCBo..',
  '...oCBCBBAABo...',
  '.o655544443321o.',
  '.o433333222211o.',
  '..oooooooooooo..',
  '................']},
 {id:'owlet_feather',title:'Owlet Feather',category:'items',stack:64,
  description:'A soft basalt-grey flight feather with a violet tip, shed by a Moon Owlet on its high column.',
  use:'A crafting material for fletching and garden charms.',
  art:[
  '................',
  '...........oooo.',
  '.........ooFHWo.',
  '........odceHFo.',
  '.......ocdcecbo.',
  '......o6dcedc4o.',
  '.....o65cedcbo..',
  '.....o54edcb3o..',
  '....o65e54ooo...',
  '....o5e6543o....',
  '...o5e6543o.....',
  '...oe543o.......',
  '..ot4oo.........',
  '.oto............',
  'oso.............',
  '.o..............']},
 {id:'duskcap_skewer',title:'Duskcap Skewer',category:'equipment',stack:16,
  description:'Three Duskcaps of different sizes, roasted on a thin ivory pick with a wrapped grip until the gills stop glowing.',
  use:'Food. Restores 6 hunger points (3 shanks).',
  food:{nutrition:6,saturation_modifier:.6},anim:'eat',
  art:[
  '...........oooot',
  '..........oeteto',
  '..........oeddto',
  '.......ooooqdcbo',
  '......oeeeospcbo',
  '......oeddeoooo.',
  '...ooooqddceo...',
  '..oeeeooqccbo...',
  '..oedteropcbo...',
  '..oqdddtoooo....',
  '..oqqdcceo......',
  '...oqpccbo......',
  '..oc4ppcbo......',
  '.o54ooooo.......',
  'or4o............',
  'roo.............']},
 {id:'gloom_nectar',title:'Gloom Nectar',category:'equipment',stack:16,
  description:'Glowing nectar that Gloom Moths sip from Duskcap gills, sealed in a round glass flask inside a basalt cage and stoppered with ivory.',
  use:'Drink. Restores 2 hunger points and can be drunk at any time.',
  food:{nutrition:2,saturation_modifier:.3,can_always_eat:true},anim:'drink',
  art:[
  '......oooo......',
  '......otso......',
  '.....o6543o.....',
  '.....oedcbo.....',
  '......odco......',
  '....oo5dc4oo....',
  '...o55edcb44o...',
  '..o5aebaaaab4o..',
  '..o5becbbbba4o..',
  '..o5HWWWHHHF3o..',
  '..o5FHFFFEFE3o..',
  '..o4EEFEEEED3o..',
  '..o4DEEEHEDC3o..',
  '..oo4DDDDDC3oo..',
  '....o543322o....',
  '....oooooooo....']},
 {id:'crystal_tuning_fork',title:'Crystal Tuning Fork',category:'equipment',stack:1,hand:true,outline:'a',
  description:'A violet metal fork with ivory tips and a star crystal set in its basalt grip. Struck against a Rift Cluster, it rings the note the Eye Reliquary is missing.',
  use:'A held trinket. It is carried like a tool and does not stack.',
  art:[
  '....oo....oo....',
  '...outo..outo...',
  '...osro..osro...',
  '...oedo..oedo...',
  '...oedo..oedo...',
  '...oeco..oeco...',
  '...oedo..oedo...',
  '...oedcoocddo...',
  '...ocedccdcbo...',
  '....oocedboo....',
  '.....obdcbo.....',
  '......o5Ho......',
  '.....oHFEDo.....',
  '......oDCo......',
  '.....o5432o.....',
  '.....oooooo.....']}
]
export function itemIcon(item){
 const im=new PNG({width:16,height:16})
 item.art.forEach((row,y)=>{
  if(row.length!==16)throw Error(item.id+' row '+y)
  ;[...row].forEach((c,x)=>{
   if(c==='.')return
   if(!(c in ink))throw Error(item.id+' ink '+c)
   im.data.writeUInt32BE(ink[c==='o'?item.outline??c:c],4*(16*y+x))
  })
 })
 return im
}
export function enlargeIcon(src,n=16){
 const im=new PNG({width:src.width*n,height:src.height*n})
 for(let y=0;y<im.height;y++)for(let x=0;x<im.width;x++){
  const c=src.data.readUInt32BE(4*(Math.floor(y/n)*src.width+Math.floor(x/n)))
  im.data.writeUInt32BE((c&255)?c:((x>>4^y>>4)&1?0xaca6caff:0xbcb7d6ff),4*(y*im.width+x))
 }
 return im
}
