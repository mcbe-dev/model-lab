import fs from 'node:fs'
import assert from 'node:assert/strict'
import {zipSync,unzipSync} from 'fflate'

// A motion-only rebuild never replaces existing artwork, geometry or gameplay files.
export function writeMotionOnly(id,animations,clips){
 const motion='RP/animations/'+id+'.animation.json',editorFile=id+'.bbmodel',packFile=id+'.mcaddon'
 const editor=JSON.parse(fs.readFileSync(editorFile))
 const pack=unzipSync(fs.readFileSync(packFile))
 assert.deepEqual(Object.keys(animations),editor.animations.map(clip=>clip.name))
 assert(pack[motion],motion)
 const encode=o=>Buffer.from(JSON.stringify(o,null,2)+'\n')
 for(const [path,bytes] of Object.entries(pack))if(path!==motion)assert(fs.readFileSync(path).equals(bytes),path)
 editor.animations=clips
 const data=pack[motion]=encode({format_version:'1.8.0',animations})
 const zip=zipSync(pack,{mtime:new Date(2025,0,1)})
 fs.writeFileSync(editorFile,encode(editor))
 fs.writeFileSync(motion,data)
 fs.writeFileSync(packFile,zip)
}
