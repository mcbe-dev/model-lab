// Optional art rebuild. PixelFX 5294518ce7c72e48b6100a744596e0acf57f2826.
// Render only the transparent effect layer. See PIXELFX-LICENSE.txt.
import {loadEffect,renderFrames} from '../../pixelfx/tools/lib/fxlib.mjs'
import {PNG} from 'pngjs'
import fs from 'node:fs'
import {spells} from './spells.mjs'
process.chdir(import.meta.dirname)
const palettes={
 sun:'834324 c3712b f4a43d ffd463 fff3af fffce5 ffffff',
 mint:'054656 007574 00aba0 10debb 6bffcf c2fff0 ffffff',
 sky:'193b6f 1568b0 259ee6 30cce9 69f9fa baffff ffffff',
 dusk:'382869 6640ac 7861e2 809aff 69effa bffffa ffffff',
 flame:'053651 01566b 027d8b 09bdb8 29eede 84ffde edffef'
}
// Preset, anchor X/Y, square crop, first/last source seconds, palette, pixel size, frame count.
const recipes={
 lance:['holy/sunburst',64,64,112,0,3.7,'sun',48,12],
 pulse:['arcane/mana-burst',104,96,184,.225,1.4,'mint',64,14],
 trident:['arcane/arcane-orb',68,52,88,0,2.2,'sky',48,12],
 echo:['fire/flame-pillar',92,126,232,.75,2.1,'flame',64,12],
 stasis:['arcane/time-stop',98,76,94,.16,2.85,'dusk',64,24],
 cross:['holy/smite',112,84,168,.455,1.35,'sun',64,12],
 focus:['arcane/spell-charge',59,58,64,0,1.5,'mint',32,12],
 orbit:['arcane/rune-circle',68,75,112,0,3.65,'flame',48,12],
 ray:['arcane/arcane-beam',125,60,186,0,1.1,'sun',96,9],
 fork:['arcane/arcane-beam',125,60,186,0,1.1,'sky',96,9]
}
for(const [key,[preset,cx,cy,span,start,end,palette,size,count]] of Object.entries(recipes)){
 const {w,h,frames}=renderFrames(await loadEffect(preset),{actor:false,bg:'none'})
 const out=new PNG({width:size*count,height:size}),ramp=palettes[palette].split(' ')
 let min=Infinity,max=0
 for(let f=0;f<count;f++){
  const {clear}=frames[Math.round(30*(start+(end-start)*f/(count-1)))]
  let ink=0
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   let peak=0,mean=0
   for(let j=0;j<3;j++)for(let i=0;i<3;i++){
    const u=Math.floor(cx+span*((x+(i+.5)/3)/size-.5))
    const v=Math.floor(cy+span*((y+(j+.5)/3)/size-.5))
    if(u<0||v<0||u>=w||v>=h)continue
    const k=4*(u+w*v)
    const lum=(clear[k]*.3+clear[k+1]*.42+clear[k+2]*.28)*clear[k+3]/255
    peak=Math.max(peak,lum);mean+=lum/9
   }
   const value=peak*.6+mean*.4
   if(value<26)continue
   const color=ramp[Math.min(6,Math.floor((value-26)/35))]
   out.data.writeUInt32BE(parseInt(color+'ff',16),4*(y*out.width+size*f+x))
   ink++
  }
  min=Math.min(min,ink);max=Math.max(max,ink)
 }
 if(!min)throw Error('Empty frame in '+key)
 console.log(key,min,max)
 for(const [id,list] of Object.entries(spells)){
  if(!list.some(s=>s.key===key)&&!['ray',...id==='zenith_keeper'?['focus','fork']:['orbit','lance']].includes(key))continue
  const dir=id+'/RP/textures/particle/'
  fs.mkdirSync(dir,{recursive:true})
  fs.writeFileSync(dir+id+'_'+key+'.png',PNG.sync.write(out))
 }
}
