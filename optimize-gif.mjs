import {tracked} from './_build/files.mjs'
import {gifTicks} from './_motion/gif-ticks.mjs'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {createRequire} from 'node:module'
import {execFile, execFileSync} from 'node:child_process'
import {promisify} from 'node:util'

process.chdir(import.meta.dirname)
const {GifReader} = createRequire(import.meta.url)('omggif')
const run = promisify(execFile)
const local = path.resolve('_build/.cache/gifsicle.exe')
const tool = process.env.GIFSICLE || (process.platform === 'win32' && fs.existsSync(local) ? local : 'gifsicle')
const files=tracked('*.gif')
const requested = new Set(process.argv.slice(2))
if (requested.size) {
  for (const name of requested) if (!files.includes(name)) throw Error('Unknown tracked GIF: ' + name)
}
console.log(execFileSync(tool, ['--version'], {encoding:'utf8'}).split('\n')[0])

// omggif blits changed rectangles onto persistent canvases. Only accept
// retain-frame disposal and opaque first canvases so looping is unambiguous.
function compare(a, b) {
  if (a.width !== b.width || a.height !== b.height ||
      a.loopCount() !== b.loopCount()) return 'dimensions or loop count'
  const left = Buffer.alloc(a.width * a.height * 4)
  const right = Buffer.alloc(left.length)
  let original, candidate
  try {
    original = gifTicks(a)
    candidate = gifTicks(b, original.length)
  } catch (error) {
    return error.message
  }
  for (let i = 0; i < original.length; i++) {
    if (original[i] !== original[i-1]) a.decodeAndBlitFrameRGBA(original[i], left)
    if (candidate[i] !== candidate[i-1]) b.decodeAndBlitFrameRGBA(candidate[i], right)
    if (!left.equals(right)) return 'pixels at tick ' + i
    if (!i) for (let k = 3; k < left.length; k += 4) {
      if (left[k] !== 255) return 'transparent first frame'
    }
  }
}

const totals = {checked:0, changed:0, skipped:0, verifiedTicks:0, before:0, after:0}
const targets = requested.size ? [...requested] : files
const jobs = targets.entries()
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'model-gif-'))
async function worker() {
  for (const [index,file] of jobs) {
    const source = fs.readFileSync(file)
    const output = path.join(temp, index + '.gif')
    await run(tool, ['-O3', '--careful', '-o', output, file])
    let candidate = fs.readFileSync(output)
    const original = new GifReader(source)
    // A merged hold can cost more than a tiny delta frame. Compare both
    // encodings when the default optimization actually removes frames.
    if (new GifReader(candidate).numFrames() < original.numFrames()) {
      await run(tool, ['-O3', '--optimize=keep-empty', '--careful', '-o', output, file])
      const kept = fs.readFileSync(output)
      if (kept.length < candidate.length) candidate = kept
    }
    fs.unlinkSync(output)
    let size = source.length
    if (candidate.length < source.length) {
      const mismatch = compare(original, new GifReader(candidate))
      if (mismatch) {
        console.warn('Kept', file, mismatch)
        totals.skipped++
      } else {
        const staged = file + '.tmp-' + process.pid
        fs.writeFileSync(staged, candidate, {flag:'wx'})
        try {
          if (!fs.readFileSync(file).equals(source)) throw Error('Changed during compression: ' + file)
          fs.renameSync(staged, file)
        } finally {
          if (fs.existsSync(staged)) fs.unlinkSync(staged)
        }
        totals.changed++
        totals.verifiedTicks += gifTicks(original).length
        size = candidate.length
      }
    }
    totals.before += source.length
    totals.after += size
    if (++totals.checked % 50 === 0) console.log(totals.checked, '/', targets.length)
  }
}
try {
  const workers = Array.from({length:Math.min(5, os.availableParallelism())}, worker)
  const results = await Promise.allSettled(workers)
  console.log(totals)
  for (const result of results) if (result.status === 'rejected') throw result.reason
} finally {
  fs.rmSync(temp, {recursive:true, force:true})
}
