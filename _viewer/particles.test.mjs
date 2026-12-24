import assert from 'node:assert/strict'
import fs from 'node:fs'
import {tracked} from '../_build/files.mjs'
import {createRig} from './rig.mjs'
import {cueList,spawn,vanilla} from './particles.mjs'

const read=file=>JSON.parse(fs.readFileSync(file))
let count=0
for(const file of tracked('*.bbmodel')){
 const model=read(file)
 if(!model.animations?.length)continue
 const root=file.slice(0,file.lastIndexOf('/'))+'/RP/'
 const list=folder=>fs.existsSync(root+folder)?fs.readdirSync(root+folder)
  .filter(f=>f.endsWith('.json')).map(f=>read(root+folder+'/'+f)):[]
 const aliases=Object.assign({},...list('entity').map(e=>e['minecraft:client_entity']?.description?.particle_effects))
 const files=new Map(list('particles').map(d=>[d.particle_effect.description.identifier,d]))
 const {locators}=createRig(model)
 for(const clip of model.animations)for(const cue of cueList(clip)){
  count++
  const id=aliases[cue.effect]
  const key=file+' '+clip.name+' '+cue.effect
  assert(id,key)
  if(cue.locator)assert(locators.has(cue.locator),key+' missing '+cue.locator)
  const def=files.get(id)??vanilla(id)
  const sim=spawn(def,cue,count)
  for(let i=0;i<5;i++)sim.step()
  for(const p of sim.sprites())assert([...p.size,...p.rect,...p.position,...p.color].every(Number.isFinite),key)
 }
}
const sample=()=>spawn(vanilla('minecraft:falling_dust'),{script:'v.color.r = 0.6;'},10).sprites()[0]
assert(Math.abs(sample().color[0]-.6)<1e-8)
assert.deepEqual(sample().position,sample().position)
assert(count>0)
console.log('PASS',count,'particle cues, aliases, locators and simulation')
