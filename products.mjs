import fs from 'node:fs'
import path from 'node:path'
const root=import.meta.dirname
// Each product belongs to a theme or the standalone collection in etc/.
const dirs=folder=>fs.readdirSync(path.join(root,folder),{withFileTypes:true})
 .filter(e=>e.isDirectory()&&!e.name.startsWith('.')&&!e.name.startsWith('_')&&e.name!=='node_modules')
 .map(e=>path.posix.join(folder,e.name))
export const products=dirs('').flatMap(dirs)
 .filter(dir=>fs.existsSync(path.join(root,dir,'RP/models')))
// Tide Lantern's original gallery uses the shorter "tide" filename prefix.
export const previewStem=id=>id+'/previews/'+(id==='tide_lantern'?'tide':id)
export function productPath(id){
 const matches=products.filter(dir=>path.posix.basename(dir)===id)
 if(matches.length!==1)throw Error('Expected one product directory for '+id)
 return matches[0]
}
