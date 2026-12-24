import * as gifenc from 'gifenc'
const {GIFEncoder, quantize, applyPalette} = gifenc.default ?? gifenc

// Render from the exact same camera and scene used for scrubbing. Never
// accumulate wall clock drift while a slow machine is encoding a frame.
export async function encodeGif({size, height=size, duration, draw, progress=()=>{}, repeat=0}) {
 if (!Number.isInteger(size) || size < 32 || size > 1024) throw Error('Invalid resolution')
 const ticks = Math.round(duration * 20)
 if (ticks < 1 || ticks > 12000 || !Number.isFinite(ticks)) throw Error('Use 0.05 to 600 seconds')
 const encoder = GIFEncoder()
 let previous, delay = 0
 function flush() {
  const palette = quantize(previous, 256)
  encoder.writeFrame(applyPalette(previous, palette), size, height, {palette, delay, repeat})
 }
 for (let i=0; i<ticks; i++) {
  const rgba = await draw(i/20)
  if (rgba.length !== size*height*4) throw Error('Unexpected frame dimensions')
  if (previous && !rgba.every((v,k)=>v===previous[k])) {
   flush()
   delay = 0
  }
  previous = rgba.slice()
  delay += 50
  if(i+1<ticks)await progress(i+1,ticks)
 }
 flush()
 encoder.finish()
 await progress(ticks,ticks)
 return encoder.bytes()
}
