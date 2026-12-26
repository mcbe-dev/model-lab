import {owners,parallel,run,json} from './common.mjs'
import assert from 'node:assert/strict'
const names=process.argv.slice(2)
for(const name of names)assert(owners.includes(name),'Unknown collection '+name)
const tasks=(names.length?names:owners).map(dir=>async()=>{
 const commands=dir==='etc/tide_lantern'?['node check.mjs']:json(dir+'/package.json').scripts.test.split(' && ')
 for(const cmd of commands){
  if(cmd==='npm --prefix void_watcher test'){
   for(const file of ['check-billboard','check','horns'])await run(dir+'/void_watcher/'+file+'.mjs')
  }else{
   assert(/^node [\w-]+\.mjs$/.test(cmd),cmd)
   await run(dir+'/'+cmd.slice(5))
  }
 }
})
await parallel(tasks)
await parallel(['check-docs.mjs','check-textures.mjs','_motion/check.mjs','_motion/voxel-thrust.test.mjs','_build/audit.mjs','_build/check.mjs','_build/texture-atlas.test.mjs','_build/game.mjs','_motion/reels.mjs','_viewer/particles.test.mjs'].map(file=>()=>run(file,['--check'])))
console.log('PASS workspace and shared checks')
