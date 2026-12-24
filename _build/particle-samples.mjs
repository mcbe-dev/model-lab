import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
import {PNG} from 'pngjs'

// Mojang/bedrock-samples v1.21.90.3. Keep the optional atlas out of packs and Git.
const revision='d2c831e6028b60bb6bf19bc45de10b77df6eb8f0'
const url='https://raw.githubusercontent.com/Mojang/bedrock-samples/'+revision+'/resource_pack/textures/particle/particles.png'
export const atlasPath=path.join(import.meta.dirname,'.cache','particles',revision,'particles.png')
function decode(bytes){
 if(createHash('sha256').update(bytes).digest('hex')!=='8246ad0a10f517a390ef07581eeea62ac1af0fa02e35c8f8511a340f424c1077')
  throw Error('Unexpected particle atlas. Run npm run samples to replace it.')
 return PNG.sync.read(bytes)
}
export function particleAtlas(file=atlasPath){
 return fs.existsSync(file)?decode(fs.readFileSync(file)):null
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const response=await fetch(url,{signal:AbortSignal.timeout(30000)})
 if(!response.ok)throw Error('Could not fetch particle atlas. HTTP '+response.status)
 const bytes=Buffer.from(await response.arrayBuffer())
 decode(bytes)
 fs.mkdirSync(path.dirname(atlasPath),{recursive:true})
 fs.writeFileSync(atlasPath,bytes)
 console.log('Verified particle atlas:',atlasPath)
}
