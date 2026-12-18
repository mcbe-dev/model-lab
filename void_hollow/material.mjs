import {gem} from './void_watcher/palette.mjs'

export const material='entity_emissive_alpha'
const ramp=gem.map(hex=>parseInt(hex+'ff',16))

// Resolve semantic regions before tinting. Reject conflicting UV reuse.
export function regions(im,bones){
 const accents=new Map(),iris=new Map(),open=new Map(),excluded=new Set()
 for(const {name,cubes} of bones){
  const effect=/^(portal|bolt|fx_)/.test(name),eye=name.startsWith('lid_')
  for(const {uv:[u,v],size:[w,h,d]} of cubes){
   for(let j=0;j<h+d;j++)for(let i=j<d?d:0;i<(j<d?d+2*w:2*(d+w));i++){
    const pos=4*((j+v)*im.width+i+u)
    const tone=ramp.indexOf(im.data.readUInt32BE(pos))
    if(tone<0)continue
    if(effect)excluded.add(pos)
    else if(eye){
     iris.set(pos,tone)
     if(name==='lid_0')open.set(pos,tone)
    }else accents.set(pos,tone)
   }
  }
 }
 if(!accents.size||!open.size)throw Error('Missing iris or energy pixels')
 for(const pos of excluded)if(iris.has(pos)||accents.has(pos))throw Error('Shared effect UV')
 for(const pos of iris.keys())if(accents.has(pos))throw Error('Shared iris UV')
 return {accents,iris,live:new Map([...accents,...open])}
}

// Alpha zero is a hole. Keep a nonzero floor even at peak charge.
export function encodeEmission(data,regions,amount,fade){
 for(const [map,strength] of [[regions.accents,amount],[regions.iris,fade?1:amount]]){
  for(const [pos,tone] of map){
   const emission=Math.min(.96,(.72+tone*.035)*strength)
   data[pos+3]=Math.round(255*(1-emission))
  }
 }
}

// Recover the opaque editor artwork without filling cutouts.
export function editorArt(im){
 const data=Buffer.from(im.data)
 for(let i=3;i<data.length;i+=4)if(data[i])data[i]=255
 return {...im,data}
}

// Offline lighting estimate, using the actual exported channel.
export function shadePixel(alpha,diffuse,night){
 const reflected=diffuse*(night ? .23 : 1)
 return reflected+(1-reflected)*(1-alpha/255)
}
