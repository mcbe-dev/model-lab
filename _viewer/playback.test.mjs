import assert from 'node:assert/strict'
import {GifReader} from 'omggif'
import {playlist,sampleReel} from '../_motion/playlist.mjs'
import {header,headerHeight,reelHeader,remaining} from '../_motion/header.mjs'
import {encodeGif} from './gif.mjs'

const clips={walk:{loop:true,animation_length:.5},idle:{loop:true,animation_length:4}}
const reel=playlist(clips)
assert.deepEqual(reel.entries.map(e=>[e.key,e.repeats]),[['idle',1],['walk',5]])
assert.equal(reel.frames,139)
assert.equal(sampleReel(reel,80).previous.key,'idle')
assert.equal(sampleReel(reel,82).blend,2/3)
assert.equal(sampleReel(reel,83).time,0)
assert.equal(sampleReel(reel,93).time,0)
assert.equal(sampleReel(reel,138).time,.5)
assert.equal(remaining(reel.entries[1],123),1)
assert.equal(playlist(clips,{walk:2}).frames,109)
assert.throws(()=>playlist(clips,{walk:6}),/Invalid pass count/)

// A 352px collection reel uses 14px clocks even when the browser fits
// the same timestamps into 7px glyphs. Check both independently of the GIF.
const strip={width:352,height:0,data:Buffer.alloc(0)}
const clockRows=draw=>{
 const {data}=draw(strip,reel.entries,0,254)
 return Array.from({length:14},(_,i)=>data.subarray((46+i)*352*4,(47+i)*352*4).includes(Buffer.from([119,238,217,255]))).filter(Boolean).length
}
assert.equal(clockRows(reelHeader),14)
assert.equal(clockRows(header),7)

const size=256,height=size+headerHeight(size)
const square={width:size,height:size,data:new Uint8Array(size*size*4).fill(255)}
const steps=[]
const gif=new GifReader(await encodeGif({size,height,duration:.15,
 draw:t=>header(square,reel.entries,Math.round(t*20),reel.frames).data,
 progress:(i,n)=>steps.push([i,n])}))
assert.deepEqual(steps,[[1,3],[2,3],[3,3]])
assert.equal(gif.height,height)
assert.equal(gif.width,size)
assert.equal(gif.numFrames(),3)
assert.equal(gif.frameInfo(0).delay,5)
console.log('Reel playback, repeat counts, header and GIF progress passed')
