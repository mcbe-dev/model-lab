// Optional regeneration from PixelFX 5294518ce7c72e48b6100a744596e0acf57f2826.
import {execFileSync} from 'node:child_process'
import fs from 'node:fs'
import {PNG} from 'pngjs'
process.chdir(import.meta.dirname)
execFileSync(process.execPath,['tools/render.mjs','fire/spirit-flame','--sheet'],{cwd:'../../pixelfx'})
const base='../../pixelfx/records/fire/spirit-flame/spirit-flame'
const frames=JSON.parse(fs.readFileSync(base+'.json')).frames
const image=PNG.sync.read(fs.readFileSync(base+'.png'))
const sheet=new PNG({width:288,height:24})
for(let f=0;f<12;f++){
 const {x,y}=frames[Math.floor(f*frames.length/12)].frame
 for(let j=0;j<24;j++)for(let i=0;i<24;i++){
  let peak=0,sum=0
  for(let dy=0;dy<3;dy++)for(let dx=0;dx<3;dx++){
   const k=4*((y+26+3*j+dy)*image.width+x+4+3*i+dx)
   sum+=image.data[k+1]*image.data[k+3]/2295;peak=Math.max(peak,image.data[k+1]*image.data[k+3]/255)
  }
  if(peak<82)continue
  peak=peak*.32+sum*.68-48*(1-j/24)
  const color=['025168','007784','00a3a5','02cdc2','4cf5d9','bdfff0'][Math.max(0,Math.min(5,Math.floor((peak-64)/34)))]
  sheet.data.writeUInt32BE(parseInt(color+'ff',16),4*(j*288+24*f+i))
 }
}
fs.writeFileSync('spirit_flame.png',PNG.sync.write(sheet))
