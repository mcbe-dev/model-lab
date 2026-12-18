import fs from 'node:fs'
import {execFileSync} from 'node:child_process'

export function tracked(...patterns){
 const list=process.env.MODEL_FILES
 if(list)return JSON.parse(fs.readFileSync(list)).filter(f=>patterns.some(p=>f.endsWith(p.slice(1))))
 return execFileSync('git',['ls-files','-z','--',...patterns],{encoding:'utf8'}).split('\0').filter(Boolean)
}
