import fs from 'node:fs'
import {spawn} from 'node:child_process'
import os from 'node:os'
import path from 'node:path'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'

process.chdir(path.join(import.meta.dirname,'..'))
export const config=JSON.parse(fs.readFileSync('package.json'))
export const owners=config.workspaces.filter(x=>x!=='void_hollow/void_watcher').concat('etc/tide_lantern')
export const digest=value=>createHash('sha256').update(value).digest('hex')
export const hash=file=>fs.existsSync(file)?digest(fs.readFileSync(file)):null
export const json=file=>JSON.parse(fs.readFileSync(file))
export function run(file,args=[],env={}){
 return new Promise((resolve,reject)=>{
  const child=spawn(process.execPath,[file,...args],{stdio:'inherit',env:{...process.env,...env}})
  child.once('error',reject)
  child.once('exit',code=>code===0?resolve():reject(Error(file+' exited '+code)))
 })
}
export async function parallel(tasks){
 const n=Number(process.env.MODEL_JOBS??Math.min(4,os.availableParallelism()))
 assert(Number.isInteger(n)&&n>=1&&n<=16,'Set MODEL_JOBS between 1 and 16')
 const queue=tasks.values()
 let error
 async function worker(){
  for(const job of queue){
   if(error)return
   try{await job()}catch(e){error??=e}
  }
 }
 await Promise.all(Array.from({length:n},worker))
 if(error)throw error
}
