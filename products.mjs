import fs from 'node:fs'
import path from 'node:path'
const root=import.meta.dirname
// Products can be standalone or direct children of a collection.
const dirs=folder=>fs.readdirSync(path.join(root,folder),{withFileTypes:true})
 .filter(e=>e.isDirectory()&&!e.name.startsWith('.')&&e.name!=='node_modules')
 .map(e=>path.posix.join(folder,e.name))
export const products=dirs('').flatMap(dir=>[dir,...dirs(dir)])
 .filter(dir=>fs.existsSync(path.join(root,dir,'RP/models')))
export function productPath(id){
 const matches=products.filter(dir=>path.posix.basename(dir)===id)
 if(matches.length!==1)throw Error('Expected one product directory for '+id)
 return matches[0]
}
