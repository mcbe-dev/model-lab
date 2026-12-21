import {vanillaDust} from './void_watcher/vanilla-source.mjs'

// Use the verified vanilla sheet already needed by the Void Hollow renders.
// Balloon gas shares that atlas; these curves match the v1.21.90.3 sample.
export async function drivePreview(){
 const dust=await vanillaDust(),{sheet}=dust
 function gas(origin,age,seed){
  const rng=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  const half=(rng()*.5+.5)*.2*16,life=.75+.15*rng()
  if(age<0||age>=life)return null
  const n=Math.min(7,Math.floor(8*age/life)),decay=Math.max(0,(age-life/2)/(life/2))
  const drag=.49,d=Math.max(0,16*.1*(age/drag-(1-Math.exp(-drag*age))/(drag*drag)))
  return {xyz:origin.map(x=>x+d),half,n,alpha:1-.6*decay}
 }
 function paintGas(particles,project,scale,im,zbuf){
  const {width:w,height:h,data}=im
  for(const {x:[cx,cy,z],half,n,alpha} of particles.map(p=>({...p,x:project(p.xyz)})).sort((a,b)=>a.x[2]-b.x[2])){
   const r=half*scale
   for(let y=Math.max(0,Math.floor(cy-r));y<Math.min(h,Math.ceil(cy+r));y++)for(let x=Math.max(0,Math.floor(cx-r));x<Math.min(w,Math.ceil(cx+r));x++){
    const k=y*w+x, u=.5+(x+.5-cx)/(2*r), v=.5+(y+.5-cy)/(2*r)
    if(z<zbuf[k]||u<0||u>=1||v<0||v>=1)continue
    const j=4*((88+Math.floor(8*v))*sheet.width+56-8*n+Math.floor(8*u))
    const a=alpha*sheet.data[j+3]/255
    for(let c=0;c<3;c++)data[k*4+c]=Math.round(data[k*4+c]*(1-a)+sheet.data[j+c]*a)
   }
  }
 }
 return function draw(events,t,length,origin,project,scale,im,zbuf,groundY){
  const motes=[],cloud=[]
  for(const [time,list] of Object.entries(events)){
   const birth=+time,age=t-birth
   const wrapped=age<0&&length?age+length:age
   if(wrapped<0||wrapped>1.5)continue
   for(const [i,e] of list.entries()){
    const at=origin(e.locator,birth),seed=Math.round(1000*birth)+i*181
    if(!at)continue
    if(e.effect==='tire_dust'){
     const p=dust.emit(at,e.pre_effect_script,seed).at(wrapped)
     if(p&&p.xyz[1]>=groundY)motes.push(p)
    }else if(e.effect==='starter_vapor'){
     const p=gas(at,wrapped,seed)
     if(p)cloud.push(p)
    }
   }
  }
  dust.draw(motes,project,scale,im,zbuf)
  paintGas(cloud,project,scale,im,zbuf)
 }
}
