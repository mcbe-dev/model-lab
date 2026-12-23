import {PNG} from 'pngjs'
import fs from 'node:fs'

// Each flame stands on the foot of its billboard and goes out this many seconds into the death clip.
export const flames=[
 {alias:'wick',bone:'mask',point:[0,49.4,0],foot:44.4,size:15,out:1.3},
 {alias:'left_ember',bone:'censer1',point:[-12.3,11.7,-9.8],foot:8.8,size:9,out:.6},
 {alias:'right_ember',bone:'censer3',point:[12.3,11.7,-9.8],foot:8.8,size:9,out:.9}
]

// Keep the three moving pivots on the physical wick and the coals of both censers.
// Each frame uses the same atlas cell for all three flames.
export function fireAtlas(base){
 const sheet=PNG.sync.read(fs.readFileSync('spirit_flame.png'))
 const atlas=new PNG({width:base.width,height:base.height+72})
 PNG.bitblt(base,atlas,0,0,base.width,base.height,0,0)
 for(let i=0;i<12;i++)PNG.bitblt(sheet,atlas,i*24,0,24,24,...cell(atlas.height,i))
 return atlas
}
function cell(height,i){return [i%4*26+1,height-72+Math.floor(i/4)*24]}

export function installFire({id,bones,elements,groups,uuid,files,client,height}){
 const tracks={},visibility=[]
 for(const {alias,bone,point:[x,y,z],foot,size,out} of flames){
  const pivot=[x,foot,z],origin=[-x,pivot[1],z]
  const group={name:alias,origin,uuid:uuid(id+alias),children:[]}
  groups.get(bone).children.push(group)
  bones.push({name:alias,parent:bone,pivot,cubes:[]})
  tracks[alias]={relative_to:{rotation:'entity'},
   rotation:['q.camera_rotation(0)','q.camera_rotation(1) - q.body_y_rotation',0]}
  for(let i=0;i<12;i++){
   const name=alias+'_frame_'+i,key=uuid(id+name+'.face')
   const [u,v]=cell(height,i)
   const uv={north:{uv:[u,v],uv_size:[24,24]},south:{uv:[u+24,v],uv_size:[-24,24]}}
   bones.push({name,parent:alias,pivot,cubes:[{origin:[x-size/2,y-size/2,z],size:[size,size,0],uv}]})
   visibility.push({[name]:'(v.dying_at == 0.0 || q.life_time - v.dying_at < '+out+') && math.mod(math.floor(q.life_time * 10), 12) == '+i})
   group.children.push({name,uuid:uuid(id+name),origin,children:[key],visibility:i===0})
   elements.push({name,uuid:key,type:'cube',box_uv:false,origin,
    from:[-x-size/2,y-size/2,z],to:[-x+size/2,y+size/2,z],
    faces:{north:{uv:[u,v,u+24,v+24],texture:0},south:{uv:[u+24,v,u,v+24],texture:0},
     ...Object.fromEntries(['east','west','up','down'].map(k=>[k,{texture:null,uv:[0,0,0,0]}]))}})
  }
 }
 const rc=files['RP/render_controllers/'+id+'.json'].render_controllers[client.render_controllers[0]]
 rc.part_visibility=visibility
 // Apply the same camera transform in every state, including reactions.
 const file=files['RP/animations/'+id+'.animation.json']
 file.format_version='1.10.0'
 for(const clip of Object.values(file.animations))Object.assign(clip.bones,tracks)
}
