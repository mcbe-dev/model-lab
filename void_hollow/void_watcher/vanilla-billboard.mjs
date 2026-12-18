import assert from 'node:assert/strict'
import Molang from 'molangjs'

// This sampler covers single, camera-facing point emissions with constant
// acceleration. Refuse unsupported definitions instead of drawing substitutes.
export function billboardSampler(definition, sheet) {
 const {description,components}=definition.particle_effect
 const component=name=>components['minecraft:'+name]
 assert.equal(description.basic_render_parameters.material,'particles_alpha')
 assert.equal(component('emitter_rate_instant').num_particles,1)
 assert(component('emitter_shape_point'))
 const billboard=component('particle_appearance_billboard')
 assert.equal(billboard.facing_camera_mode,'lookat_xyz')
 const {texture_width:tw,texture_height:th,flipbook:book}=billboard.uv
 const [w,h]=book.size_UV
 const count=book.max_frame
 const cells=Array.from({length:count},(_,i)=>{
  const [x,y]=book.base_UV.map((v,j)=>v+i*book.step_UV[j])
  assert(x>=0&&x+w<=tw&&y>=0&&y+h<=th)
  return {x,y}
 })
 const molang=new Molang()
 const evaluate=(expression,vars)=>{
  const value=typeof expression==='number'?expression:molang.parse(expression,vars)
  assert(Number.isFinite(value),'Invalid particle expression: '+expression)
  return value
 }
 function emit(origin,script,seed){
  const vars={}
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  for(let n=1;n<=4;n++)vars['variable.particle_random_'+n]=random()
  for(const assignment of script.split(';').map(s=>s.trim()).filter(Boolean)){
   const parts=/^(variable\.color\.[rgba])\s*=\s*([\d.]+)$/.exec(assignment)
   assert(parts,'Expected a numeric color assignment')
   vars[parts[1]]=Number(parts[2])
  }
  // Supply a reproducible draw for the lifetime expression without changing
  // Math.random globally or evaluating JavaScript from a resource pack.
  const lifetime=component('particle_lifetime_expression').max_lifetime
  const life=evaluate(String(lifetime).replace(/math\.random\(([\d.]+),\s*([\d.]+)\)/ig,
   (_,a,b)=>String(Number(a)+(b-a)*random())),vars)
  assert(life>0)
  vars['variable.particle_lifetime']=life
  const speed=component('particle_initial_speed')
  const acceleration=component('particle_motion_dynamic').linear_acceleration
  const tint=component('particle_appearance_tinting').color
  assert(Array.isArray(tint))
  return {life,at(age){
   if(age<0||age>=life)return null
   vars['variable.particle_age']=age
   const index=Math.floor(book.stretch_to_lifetime?count*age/life:age*book.frames_per_second)
   const cell=book.loop?index%count:Math.min(index,count-1)
   const xyz=origin.map((x,i)=>x+16*(speed[i]*age+.5*acceleration[i]*age*age))
   const angle=evaluate(component('particle_motion_parametric').rotation,vars)*Math.PI/180
   const half=billboard.size.map(v=>16*evaluate(v,vars))
   return {xyz,cell,half,angle,tint:tint.map(v=>evaluate(v,vars))}
  }}
 }
 function draw(particles,project,scale,im,zbuf){
  const {width,height,data}=im
  const sorted=particles.map(p=>({...p,point:project(p.xyz)})).sort((a,b)=>a.point[2]-b.point[2])
  for(const {point:[cx,cy,z],half,angle,cell,tint} of sorted){
   const {x:u0,y:v0}=cells[cell],c=Math.cos(angle),s=Math.sin(angle)
   const rx=half[0]*scale,ry=half[1]*scale,r=Math.hypot(rx,ry)
   if(!rx||!ry)continue
   for(let y=Math.max(0,Math.floor(cy-r));y<Math.min(height,cy+r);y++)
    for(let x=Math.max(0,Math.floor(cx-r));x<Math.min(width,cx+r);x++){
     const idx=y*width+x
     if(zbuf[idx]>z)continue
     const dx=x+.5-cx,dy=y+.5-cy
     const u=.5+(dx*c-dy*s)/(2*rx),v=.5+(dx*s+dy*c)/(2*ry)
     if(u<0||u>=1||v<0||v>=1)continue
     const sx=Math.floor((u0+u*w)*sheet.width/tw)
     const sy=Math.floor((v0+v*h)*sheet.height/th)
     const offset=4*(sy*sheet.width+sx)
     if(sheet.data[offset+3]*tint[3]<128)continue
     for(let k=0;k<3;k++)data[idx*4+k]=Math.round(sheet.data[offset+k]*tint[k])
    }
  }
 }
 return {emit,draw,cells}
}
