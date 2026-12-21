import {products,previewStem} from './products.mjs'
import { gallery as clipGallery, collectionPreview } from './_motion/catalog.mjs'
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'

process.chdir(import.meta.dirname)
const files = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], {encoding:'utf8', maxBuffer:16 * 1024 * 1024}).split('\0').filter(Boolean)
const tracked = new Set(files)
let clips = 0, docs = 0, examples = 0, images = 0, links = 0
for (const file of files.filter(f => f.endsWith('.md'))) {
  docs++
  const source = fs.readFileSync(file, 'utf8')
  assert(!/\p{Script=Hangul}/u.test(source), file + ' contains Korean text')
  for (const [, json] of source.matchAll(/^```json\r?\n([\s\S]*?)^```/gm)) {
    try { JSON.parse(json) } catch (error) { throw new Error(file + ' ' + error.message) }
    examples++
  }
  const gallery = new Set()
  for (const [tag, href] of source.matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)) {
    if (/^(https?:|#)/.test(href)) continue
    const target = path.posix.join(path.posix.dirname(file), href.split('#')[0])
    assert(tracked.has(target) || files.some(f => f.startsWith(target.replace(/\/$/, '') + '/')), file + ' missing ' + target)
    assert(fs.existsSync(target), target)
    links++
    if (tag.startsWith('!')) {
      assert(fs.statSync(target).size > 0, target)
      gallery.add(target)
      images++
    }
  }
  if (file === 'README.md') {
    for (const dir of products) {
      assert(source.includes('](' + dir + '/)'), 'Missing product link ' + dir)
      const [theme, id] = dir.split('/')
      const cover = theme === 'etc' ? theme + '/' + previewStem(id) + '-3d.png'
        : theme + '/previews/' + theme + '.png'
      assert(gallery.has(cover), 'Missing cover ' + cover)
    }
  }
  if (file.endsWith('/README.md') && !file.startsWith('.')) {
    const folder = path.posix.dirname(file)
    const id = path.posix.basename(folder)
    const members = products.filter(dir => path.posix.dirname(dir) === folder)
    if (members.length) {
      const heading = '| Name | Static image | Full animation GIF |'
      const start = source.indexOf(heading)
      assert(start > 0 && (folder === 'etc' || source.slice(0,start).includes('![')), file + ' needs a concept image and product table')
      const rows = source.slice(start).split('\n\n')[0].split('\n').slice(2)
      assert.equal(rows.length, members.length, file)
      for (const dir of members) {
        const name = path.posix.basename(dir)
        const row = rows.find(line => line.includes('](' + name + '/)'))
        assert(row, 'Missing collection member ' + name)
        const stem = previewStem(name)
        const still = stem + '-3d.png', motion = collectionPreview(stem, file => tracked.has(folder + '/' + file))
        const images = [...row.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)].map(match => match[1])
        assert.deepEqual(images, [still, motion], name)
      }
    }
    const animations = new Set()
    const read = f => JSON.parse(fs.readFileSync(f, 'utf8'))
    for (const f of files.filter(f => f.startsWith(folder + '/RP/animations/') && f.endsWith('.json'))) {
      for (const [name, clip] of Object.entries(read(f).animations)) {
        if (clip.animation_length > 0) animations.add(name)
      }
    }
    for (const f of files.filter(f => path.posix.dirname(f) === folder && f.endsWith('.bbmodel'))) {
      for (const clip of read(f).animations ?? []) animations.add(clip.name)
    }
    if (animations.size) {
      assert(gallery.has(folder + '/previews/' + id + '-all.gif'), file + ' missing continuous reel')
      assert(source.includes(clipGallery(id)), file + ' has a stale animation gallery')
      for (const name of animations) {
        const key = name.split('.').at(-1)
        const gif = folder + '/previews/' + id + '-' + key + '.gif'
        assert(gallery.has(gif), file + ' missing clip ' + name)
        clips++
      }
    }
    for (const preview of files.filter(f => f.startsWith(folder + '/previews/') && /\.(png|gif)$/i.test(f))) {
      assert(gallery.has(preview), 'Missing gallery image ' + preview)
    }
  }
}
for (const file of files.filter(f => /^[^/.][^/]*\/.*\.bbmodel$/.test(f))) {
  const product = path.posix.dirname(file)
  assert(tracked.has(product + '/README.md'), product + ' needs a README')
}
console.log({docs, examples, images, links, clips})
