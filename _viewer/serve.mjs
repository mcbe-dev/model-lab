import fs from 'node:fs'
import path from 'node:path'
import http from 'node:http'
import {fileURLToPath} from 'node:url'
import {bundle,dist} from './build.mjs'

export async function serve(port=0){
 const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.wasm':'application/wasm','.json':'application/json','.gif':'image/gif','.png':'image/png'}
 const server=http.createServer((req,res)=>{
  try{
   const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
   const file=path.resolve(dist,'.'+(name==='/'?'/index.html':name))
   if(!file.startsWith(dist+path.sep)||!fs.statSync(file).isFile())throw Error()
   res.setHeader('Content-Type',types[path.extname(file)]??'application/octet-stream')
   fs.createReadStream(file).pipe(res)
  }catch{res.writeHead(404).end()}
 })
 await new Promise((ok,fail)=>server.once('error',fail).listen(port,'127.0.0.1',ok))
 const url='http://127.0.0.1:'+server.address().port+'/'
 console.log(url)
 return {server,url}
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 await bundle()
 await serve(Number(process.env.PORT||4173))
}
