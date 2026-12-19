import {rock,gem,ivory,membrane} from './void_watcher/palette.mjs'
import {PNG} from 'pngjs'
// Building blocks and inventory items for the Hollow. They reuse the Watcher
// ramps: basalt for masonry, violet energy for crystal light and ivory for trim.
const rgba=hex=>parseInt(hex+'ff',16)
const R=rock.map(rgba),G=gem.map(rgba),I=ivory.map(rgba),M=membrane.map(rgba)
// A repeatable per-texel hash keeps the masonry varied without random noise between builds.
const hash=(x,y,s=0)=>{let n=(x*374761393+y*668265263+s*2147483647)>>>0;n=(n^n>>>13)*1274126177>>>0;return (n^n>>>16)/4294967296}
const wrap=(n,m=16)=>(n%m+m)%m

// Every full-cube pattern repeats every 16 texels, so faces tile across blocks and around corners.
const styles={
 // Running bond of basalt bricks, four texels a course, with dark mortar.
 brick(side,x,y){
  const row=Math.floor(y/4),ty=y%4,bx=wrap(x+(row%2)*4,8),id=Math.floor(wrap(x+(row%2)*4)/8)+row*2
  if(ty===3||bx===7)return R[(hash(x,y,1)<.25)?0:1]
  const tone=hash(id,row,2)<.3?-1:hash(id,row,3)>.8?1:0
  if(ty===0)return R[Math.min(6,(bx<4?5:4)+tone)]
  if(bx===6||ty===2&&bx>3)return R[2+Math.max(0,tone)]
  const speck=hash(x,y,4)
  return R[3+tone+(speck>.9?1:speck<.06?-1:0)]
 },
 // Polished basalt crossed by a wandering crystal seam that joins its neighbors.
 vein(side,x,y){
  const a=7+Math.round(3*Math.sin(2*Math.PI*x/16)+Math.sin(4*Math.PI*x/16+1))
  const b=wrap(3+Math.round(2*Math.sin(2*Math.PI*y/16+2)))
  const d=Math.min(Math.abs(y-a),x===b&&y>a?0:9)
  if(d===0)return G[(x*5+y)%11===0?6:hash(x,y,5)>.6?5:4]
  if(d===1)return G[hash(x,y,6)>.5?1:0]
  const slab=(Math.floor(x/8)+Math.floor(y/8))%2,s=hash(x,y,7)
  if(x%8===0&&y%8===0)return R[1]
  return R[(slab?3:2)+(s>.88?1:s<.08?-1:0)]
 },
 // Garden soil under a violet moss cap that hangs a few texels over each side.
 moss(side,x,y){
  const spore=hash(x,y,8)
  const moss=()=>spore>.965?G[5]:spore>.94?G[3]:M[spore>.6?2:spore>.25?1:0]
  if(side===4)return (x*3+y*7)%16===5&&spore>.4?G[4]:moss()
  if(side===5)return soil(x,y)
  const hang=2+Math.round(1.2*Math.sin(2*Math.PI*x/16)+.8*Math.sin(6*Math.PI*x/16+.5))
  if(y<hang)return y===0?M[2]:moss()
  if(y===hang)return M[0]
  return soil(x,y)
 }
}
function soil(x,y){
 const s=hash(x,y,9)
 // Small basalt pebbles sit in a darker loam.
 const pebble=hash(Math.floor(x/3),Math.floor(y/3),10)>.78&&wrap(x,3)!==2&&wrap(y,3)!==2
 if(pebble)return R[wrap(y,3)===0?6:wrap(x,3)===0?5:4]
 return R[s>.85?3:s<.2?1:2]
}

export function repaint(im,p){
 const seen=new Set()
 for(const c of p.bones.flatMap(b=>b.cubes)){
  const style=styles[c.paint]
  if(!style||seen.has(c.uv.join()))continue
  seen.add(c.uv.join())
  const [w,h,d]=c.size,[u,v]=c.uv
  const face=(fu,fv,fw,fh,side)=>{for(let j=0;j<fh;j++)for(let i=0;i<fw;i++)im.data.writeUInt32BE(style(side,i,j),4*((fv+j)*im.width+fu+i))}
  face(u,v+d,d,h,0);face(u+d,v+d,w,h,1);face(u+d+w,v+d,d,h,2);face(u+2*d+w,v+d,w,h,3);face(u+d,v,w,d,4);face(u+d+w,v,w,d,5)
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
  const [b]=block('crystal_lantern','A cut star crystal held between four basalt posts under a stepped cap. Owlets roost on these lanterns along the garden paths.',13)
  b(0,0,0,12,2,12,'plate')
  b(0,2,0,10,1,10,'trim')
  b(0,3.5,0,6,8,6,'crystal')
  for(const x of [-4,4])for(const z of [-4,4])b(x,3,z,2,9,2,'rock')
  b(0,12,0,12,2,12,'trim')
  b(0,14,0,7,1,7,'plate')
  b(0,15,0,2,1,2,'ivory')
 }
 {
  const [b]=block('basalt_planter','A basalt trough filled with duskmoss, sprouting crystal shoots and two button Duskcaps. Line them along terraces to edge the garden.',3)
  b(0,0,0,14,2,14,'trim')
  for(const s of [-1,1]){
   b(s*6,2,0,2,7,14,'plate')
   b(0,2,s*6,10,7,2,'plate')
  }
  b(0,7,0,10,1,10,'moss')
  for(const [x,z,h] of [[-2.5,-2.5,5],[-.5,-3.5,3],[2.5,2.5,4]])b(x,8,z,1,h,1,'crystal')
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
 basalt_planter:{collision:{origin:[-7,0,-7],size:[14,9,14]},selection:{origin:[-7,0,-7],size:[14,12,14]},seconds:1}
}

// 16x16 icons drawn at native resolution with a one-texel basalt outline.
const ink={o:R[0],1:R[1],2:R[2],3:R[3],4:R[4],5:R[5],6:R[6],A:G[0],B:G[1],C:G[2],D:G[3],E:G[4],F:G[5],H:G[6],W:G[7],p:I[0],q:I[1],r:I[2],s:I[3],t:I[4],u:I[5],m:M[0],n:M[1],w:M[2]}
export const items=[
 {id:'star_shard',title:'Star Shard',category:'items',stack:64,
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
  '............oo..',
  '...........oFEo.',
  '..........oFEDo.',
  '.........o6EDCo.',
  '........o65DCBo.',
  '.......o654CBo..',
  '......o65s43o...',
  '.....o65s543o...',
  '....o65s543o....',
  '....o6s543o.....',
  '...o5s543o......',
  '...os443o.......',
  '..ors3oo........',
  '.or.oo..........',
  '.o..............']},
 {id:'duskcap_skewer',title:'Duskcap Skewer',category:'equipment',stack:16,
  description:'Three Duskcap slices roasted on an ivory pick with a basalt grip until the gills stop glowing.',
  use:'Food. Restores 6 hunger points (3 shanks).',
  food:{nutrition:6,saturation_modifier:.6},anim:'eat',
  art:[
  '................',
  '............ot..',
  '..........oooto.',
  '.........oEDDoo.',
  '........oEuDCBo.',
  '........oDDCBAo.',
  '......ooooBAoo..',
  '.....oEDDooso...',
  '....oEuDCBo.....',
  '....oDDCBAo.....',
  '..oooooBAoo.....',
  '.oEDDooso.......',
  'oEuDCBo.........',
  'oDDCBAo.........',
  '.ooo3o..........',
  '...o1o..........']},
 {id:'gloom_nectar',title:'Gloom Nectar',category:'equipment',stack:16,
  description:'Glowing nectar that Gloom Moths sip from Duskcap gills, sealed in a glass vial inside a basalt cage and stoppered with ivory.',
  use:'Drink. Restores 2 hunger points and can be drunk at any time.',
  food:{nutrition:2,saturation_modifier:.3,can_always_eat:true},anim:'drink',
  art:[
  '................',
  '......oooo......',
  '......otso......',
  '.....outtso.....',
  '.....oooooo.....',
  '......o43o......',
  '...oooo21oooo...',
  '...o54444321o...',
  '...o4BCCCBA1o...',
  '...o4HWWWHF1o...',
  '...o4FHHHFE1o...',
  '...o4EFFFED1o...',
  '...o4DEEEDC1o...',
  '...o54333221o...',
  '...oooooooooo...',
  '................']},
 {id:'crystal_tuning_fork',title:'Crystal Tuning Fork',category:'equipment',stack:1,hand:true,
  description:'An ivory fork with a star crystal set in its basalt grip. Struck against a Rift Cluster, it rings the note the Eye Reliquary is missing.',
  use:'A held trinket. It is carried like a tool and does not stack.',
  art:[
  '....oo....oo....',
  '...outo..otso...',
  '...otso..otro...',
  '...otso..osro...',
  '...osro..osro...',
  '...osro..orqo...',
  '...osro..orqo...',
  '...osroooorqo...',
  '...ottsssrrqo...',
  '...orsssrrqpo...',
  '.....o5443o.....',
  '......o4Ho......',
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
   im.data.writeUInt32BE(ink[c],4*(16*y+x))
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
