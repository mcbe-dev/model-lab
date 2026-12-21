import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {PNG} from 'pngjs'

const commit='d2c831e6028b60bb6bf19bc45de10b77df6eb8f0'
const source='resource_pack/textures/particle/particles.png'
const sampleDir=path.join(process.env.LOCALAPPDATA??'', 'ModellingBlockbench','bedrock-samples','v1.21.90.3')
let texture
try {
 const listing=JSON.parse(fs.readFileSync(path.join(sampleDir,'catalog.json'),'utf8'))
 const bytes=fs.readFileSync(path.join(sampleDir,commit,source))
 if(listing.commit===commit&&listing.files.find(([name])=>name===source)?.[1]===createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex'))texture=PNG.sync.read(bytes)
} catch(e) {
 if(e.code!=='ENOENT')throw e
}
const profile={
 // Visual recipes from the pinned vanilla atlas; deterministic velocity estimates, not engine captures.
 tire_dust:{count:7,life:[.35,.70],size:[.165,.165],uv:i=>[56-8*i,0],color:[159,152,166]},
 tire_smoke:{count:1,life:[.75,.9],size:[.10,.20],uv:i=>[56-8*i,88],color:[246,245,242]},
 tire_spark:{count:1,life:[.15,.25],size:[.1,.2],uv:()=>[16,48],color:[255,229,255]},
 tire_debris:{count:1,life:[.22,.5],size:[.1,.15],uv:i=>[8*i,72],color:[226,157,112]}
}
const random=(seed,k)=>{const n=Math.sin(seed*97.43+k*39.17)*47187.313;return n-Math.floor(n)}
const mix=(a,b,t)=>a+(b-a)*t
function mask(cell,u,v,spark){
 if(u<0||v<0||u>=1||v>=1)return 0
 const x=Math.floor(8*u),y=Math.floor(8*v)
 if(texture)return texture.data[4*((cell[1]+y)*texture.width+cell[0]+x)+3]/255
 // If the official local atlas is absent, use a simple pixel silhouette only for offline previews.
 return spark ? +(x===4||y===4||(Math.abs(x-4)===Math.abs(y-4)&&x>1&&x<7)) : +(Math.abs(x-3.5)+Math.abs(y-3.5)<5)
}
export function previewTires(events,time,origin){
 const out=[]
 for(const [key,list] of Object.entries(events??{})){
  const birth=+key,age=time-birth
  if(age< -1e-6||age>=1.4)continue
  for(const [n,{effect,locator}] of list.entries()){
   const f=profile[effect]
   if(!f)continue
   const point=origin(locator,birth)
   for(let i=0;i<f.count;i++){
    const seed=1024*birth+n*17+i*.43, r=k=>random(seed,k), life=mix(...f.life,r(1))
    if(age>=life)continue
    const u=Math.max(0,age)/life, cell=f.uv(Math.min(7,Math.floor(8*u))), spark=/spark|debris/.test(effect)
    const speed=effect==='tire_dust'?mix(1.5,3,r(2)):effect==='tire_smoke'?1:spark?2:1
    const x=(r(3)-.5)*(spark?.9:.8), y=spark?.35:.9, z=(r(4)-.5)*.8+(spark?.75:0)
    const d=effect==='tire_smoke'?0:16*speed*(1-Math.exp(-(spark?4:1.45)*age))/(spark?4:1.45)
    const rise=spark?-20*age*age:effect==='tire_smoke'?1.8*age*age:-7*age*age
    out.push({xyz:[point[0]+x*d,point[1]+Math.max(.08-point[1],y*d+rise),point[2]+z*d],
     forward:[1,0,0],radius:16*mix(...f.size,r(5)),stretch:1,spark,alpha:effect==='tire_smoke'?1-1.2*Math.max(0,u-.5):1,rgb:f.color,
     mask:(u,v)=>mask(cell,u,v,spark)})
   }
  }
 }
 return out
}
