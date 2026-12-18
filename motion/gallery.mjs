import {productPath} from '../products.mjs'
import fs from 'node:fs'
import {createRequire} from 'node:module'
const require=createRequire(new URL('../github_octocat/package.json',import.meta.url))
const {PNG}=require('pngjs'),{GifReader}=require('omggif'),gif=require('gifenc')
process.chdir(import.meta.dirname)
fs.mkdirSync('previews',{recursive:true})
const ids=["github_octocat","moss_mage","rift_skitter","hollow_sentinel","gloom_moth","void_watcher"]
const source=(id,name)=>fs.readFileSync('../'+productPath(id)+'/previews/'+id+'-'+name)
function grid(images,size){
 const out=new PNG({width:size*2,height:size*3})
 for(const [i,{width:w,height:h,data}] of images.entries()){
  const scale=(size-4)/Math.max(w,h)
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   const a=Math.floor((x+.5-size/2)/scale+w/2),b=Math.floor((y+.5-size/2)/scale+h/2)
   const color=a>=0&&a<w&&b>=0&&b<h?data.readUInt32BE(4*(a+b*w)):0
   out.data.writeUInt32BE(color&255?color:0x18182aff,4*(x+i%2*size+(y+Math.floor(i/2)*size)*out.width))
  }
 }
 return out
}
for(const [type,size] of [['3d',384],['texture',516],['icon',196]]){
 const im=grid(ids.map(id=>PNG.sync.read(source(id,type+'.png'))),size)
 fs.writeFileSync('previews/'+type+'.png',PNG.sync.write(im))
}
for(const mode of ['movement','death']){
const readers=ids.map((id,i)=>new GifReader(source(id,mode==='death'?'death.gif':(['fly','glide'][i-4]??'walk')+'.gif')))
const encoder=gif.GIFEncoder()
let palette
for(let t=0;t<(mode==='death'?26:96);t++){
 const im=grid(readers.map(r=>{
  const {width,height}=r,data=Buffer.alloc(width*height*4)
  r.decodeAndBlitFrameRGBA(mode==='death'?Math.min(t,r.numFrames()-1):t%r.numFrames(),data)
  return {width,height,data}
 }),288)
 if(!palette||mode==='death')palette=gif.quantize(im.data,256)
 encoder.writeFrame(gif.applyPalette(im.data,palette),im.width,im.height,{palette,delay:50,repeat:0})
}
encoder.finish()
fs.writeFileSync('previews/'+mode+'.gif',encoder.bytes())
}
