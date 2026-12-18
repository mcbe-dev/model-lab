import assert from 'node:assert/strict'

// GIF delays are in hundredths of a second. Return the encoded frame to
// display on each 50 ms animation tick, including holds collapsed by Gifsicle.
export function gifTicks(reader, expected) {
  const ticks = []
  for (let frame = 0; frame < reader.numFrames(); frame++) {
    const {delay, disposal} = reader.frameInfo(frame)
    assert(disposal <= 1, 'Only retain-frame GIFs support incremental blitting')
    assert(delay > 0 && delay % 5 === 0, 'GIF delay must be a positive multiple of 50 ms')
    for (let t = 0; t < delay; t += 5) ticks.push(frame)
  }
  if (expected !== undefined) assert.equal(ticks.length, expected, 'GIF playback duration')
  return ticks
}
