// Optional art regeneration. The regular build uses the checked-in sheet.
// PixelFX 5294518ce7c72e48b6100a744596e0acf57f2826, see PIXELFX-LICENSE.txt.
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import {PNG} from 'pngjs'
import {gem} from './void_watcher/palette.mjs'
process.chdir(import.meta.dirname)
const cwd='../../pixelfx',sheet=new PNG({width:384,height:64})
for(const [row,id] of ['portal','spell-charge'].entries()){
 const palette=['090810','21102e','401352','872798','a633bd','ec55ff','fc97ff','ffdcff'].map(c=>'#'+c)
 execFileSync(process.execPath,['tools/render.mjs','arcane/'+id,'--sheet','--opts',JSON.stringify(row?{palette}:{palette,width:26,height:26})],{cwd})
 const file=cwd+'/records/arcane/'+id+'/'+id
 const image=PNG.sync.read(fs.readFileSync(file+'.png')),frames=JSON.parse(fs.readFileSync(file+'.json')).frames
 for(let i=0;i<12;i++){
  const {x,y}=frames[i*(row?4:6)].frame
  for(let j=0;j<32;j++)for(let k=0;k<32;k++){
   const r=Math.hypot(j-15.5,k-15.5)
   if(r>16)continue
   let peak=0,sum=0
   for(let dy=0;dy<2;dy++)for(let dx=0;dx<2;dx++){
    const px=x+(row?59:76)+2*k-32+dx,py=y+(row?58:75)+2*j-32+dy
    const off=4*(py*image.width+px),v=(image.data[off]+image.data[off+1]+image.data[off+2])/3*image.data[off+3]/255
    sum+=v/4;peak=Math.max(peak,v)
   }
   const value=.55*peak+.45*sum
   if(row&&(r<3||value<15))continue
   if(!row&&r>14&&(value<42||j>29))continue
   const color=value<18?'10091b':gem[Math.min(7,Math.floor(row?value/27:Math.pow(value/255,1.55)*7.8))]
   sheet.data.writeUInt32BE(parseInt(color+'ff',16),4*((row*32+j)*384+i*32+k))
  }
 }
}
fs.writeFileSync('pixelfx.png',PNG.sync.write(sheet))

const orb=new PNG({width:384,height:32})
execFileSync(process.execPath,['tools/render.mjs','arcane/arcane-orb','--sheet','--opts',JSON.stringify({palette:gem.map(c=>'#'+c)})],{cwd})
const prefix=cwd+'/records/arcane/arcane-orb/arcane-orb'
const image=PNG.sync.read(fs.readFileSync(prefix+'.png')),frames=JSON.parse(fs.readFileSync(prefix+'.json')).frames
for(let f=0;f<12;f++){
 const {x,y}=frames[f*6].frame
 for(let j=0;j<32;j++)for(let i=0;i<32;i++){
  let max=0,mean=0
  for(let a=0;a<2;a++)for(let b=0;b<2;b++){
   const k=4*((y+20+j*2+a)*image.width+x+36+i*2+b)
   const v=(image.data[k]+image.data[k+1]+image.data[k+2])/3*image.data[k+3]/255
   max=Math.max(max,v);mean+=v/4
  }
  const value=.5*(mean+max),r=Math.hypot(i-15.5,j-15.5)
  if(r>8.5&&value<38)continue
  const tone=Math.min(7,Math.floor(7.7*Math.pow(value/255,1.5)))
  orb.data.writeUInt32BE(parseInt(gem[tone]+'ff',16),4*(j*orb.width+32*f+i))
 }
}
fs.writeFileSync('orb.png',PNG.sync.write(orb))
