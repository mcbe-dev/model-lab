import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {PNG} from 'pngjs'
import {zipSync} from 'fflate'
process.chdir(import.meta.dirname)
const id='void_watcher', ns='modelling:'+id, geo='geometry.modelling.'+id
const uuid=s=>createHash('sha256').update(id+s).digest('hex').slice(0,32).replace(/(.{8})(.{4}).(.{3}).(.{3})(.{12})/,'$1-$2-4$3-8$4-$5')
const save=(file,data)=>{fs.mkdirSync(file.slice(0,file.lastIndexOf('/'))||'.',{recursive:true});fs.writeFileSync(file,data)}
const json=(file,data)=>save('./'+file,JSON.stringify(data,null,2)+'\n')
const img=n=>new PNG({width:n,height:n}), atlas=img(64)
function pixel(im,x,y,hex){let i=(y*im.width+x)*4;im.data.writeUInt32BE(parseInt(hex+'ff',16),i)}
const rock=['090810','100d19','181421','201a2b','272136','342a46','463655']
const gem=['401352','662078','872798','a633bd','ca39ec','ec55ff','fc97ff','ffdcff']
const eye=[
'122334443322','234454345432','245322123542','343105501343',
'3520....0253','4315....5134','4414....4144','3520....0253',
'343104401343','245321123542','234454345432','122334443322']
let seed=369
const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
function tile(u,v,n,kind){
 for(let f=0;f<6;f++){
  const ox=u+(f<4?f:f-3)*n,oy=v+(f<4?n:0)
  const pits=Array.from({length:n===16?8:3},()=>[Math.floor(rnd()*(n-2)),Math.floor(rnd()*(n-2)),1+Math.floor(rnd()*3),1+Math.floor(rnd()*3)])
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const edge=Math.min(x,y,n-1-x,n-1-y),k=rnd()
   let c=rock[edge===0?(y===0?5:x===0?4:1):k<.04?2:k>.935?4:3]
   for(const [a,b,w,h] of pits)if(x>=a&&x<a+w&&y>=b&&y<=b+h&&edge>0)c=rock[y===b+h?4:y===b?0:1]
   if(kind==='body'&&f===1){
    if(edge===1)c=rock[0]
    if(edge>=2){let z=eye[y-2][x-2];c=z==='.'?'080411':gem[+z+(x<8&&y<8?1:0)]}
   }
   if(kind==='moon'&&f===1&&edge>=1){
    c=edge===1?'10091b':gem[['2464','3575','6423','5312'][y-2][x-2]]
   }
   if(kind==='orb')c=gem[edge===0?(x+y<5?3:1):x===1&&y===1?7:x+y<5?6:edge===2?5:4]
   if(kind==='spark')c=gem[f%2?6:4]
   pixel(atlas,ox+x,oy+y,c)
  }
 }
}
tile(0,0,16,'body');tile(0,33,8,'moon');tile(32,33,8,'moon');tile(0,50,5,'orb');tile(26,50,1,'spark')

const icon=img(16)
const rows=['................','..xxx......xxx..','..xPx......xpx..','..xxx######xxx..','...#bbbbbbbb#...','...#bPPppPPb#...','...#bPpvvpPb#...','...#bpvxxvpb#...','...#bpvxxvpb#...','...#bPpvvpPb#...','...#bPPppPPb#...','...#bbbbbbbb#...','..xxx######xxx..','..xpx......xPx..','..xxx......xxx..','................']
rows.forEach((r,y)=>[...r].forEach((c,x)=>{if(c!=='.')pixel(icon,x,y,({x:'100b1d','#':'0c0914',b:'332742',P:'fb93ff',p:'d443ed',v:'73258c'})[c])}))
save('./void_watcher.png',PNG.sync.write(icon))
const bones=[],groups=[],elements=[]
function cube(name,center,n,uv){
 const origin=center.map(a=>a-n/2),size=[n,n,n],pivot=[-center[0],...center.slice(1)]
 bones.push({name,pivot:center,cubes:[{origin,size,uv}]})
 const from=pivot.map(a=>a-n/2),to=pivot.map(a=>a+n/2)
 elements.push({name,type:'cube',uuid:uuid('cube'+name),from,to,origin:pivot,box_uv:true,uv_offset:uv,faces:Object.fromEntries(['north','south','east','west','up','down'].map(f=>[f,{texture:0,uv:[0,0,1,1]}]))})
 groups.push({name,origin:pivot,uuid:uuid(name),children:[uuid('cube'+name)]})
}
cube('core',[0,18,0],16,[0,0])
const moons=[[-13,10,-5],[13,10,6],[13,-10,-5],[-13,-10,6]]
moons.forEach(([x,y,z],i)=>cube('satellite_'+i,[x,18+y,z],8,[i%2*32,33]))
cube('bolt',[0,18,0],5,[0,50])
// Three perpendicular volumes share one rotating pivot and form a stepped orb.
for(let axis=0;axis<3;axis++){
 const size=[4,4,4];size[axis]=6
 const origin=size.map((v,k)=>(k===1?18:0)-v/2)
 const uv=[31,50]
 const name='shell_'+axis
 const e={...elements.at(-1),name,uuid:uuid(name),from:origin,to:origin.map((v,i)=>v+size[i]),uv_offset:uv}
 elements.push(e)
 groups.at(-1).children.push(e.uuid)
 bones.at(-1).cubes.push({origin,size,uv})
}
for(let y=50;y<60;y++)for(let x=31;x<51;x++){
 pixel(atlas,x,y,gem[(x+y)%7===0?7:(y<54||x%5===1?5:4)])
}
for(let i=0;i<8;i++)cube('mote_'+i,[0,18,0],1,[26,50])
const png=PNG.sync.write(atlas)
save('RP/textures/entity/'+id+'.png',png)
json('RP/models/entity/'+id+'.geo.json',{format_version:'1.16.0','minecraft:geometry':[{description:{identifier:geo,texture_width:64,texture_height:64,visible_bounds_width:8,visible_bounds_height:4,visible_bounds_offset:[0,1.125,-1]},bones}]})
const animations={},clips=[]
const round=v=>v.map(x=>+x.toFixed(4)),uniform=x=>[x,x,x]
function clip(type,length,loop){
 const name='animation.modelling.'+id+'.'+type, tracks={},animators={}
 animations[name]={loop,animation_length:length,bones:tracks}
 clips.push({name,uuid:uuid(type),loop:loop?'loop':'once',length,snapping:20,animators})
 return (bone,channel,keys)=>{
  const a=animators[uuid(bone)]??={name:bone,type:'bone',keyframes:[]}
  const values=(tracks[bone]??={})[channel]={}
  for(const [t,raw] of keys){
   const v=round(raw);values[t.toFixed(2)]=v
   a.keyframes.push({channel,time:t,uuid:uuid(name+bone+channel+t),interpolation:'linear',data_points:[{x:String(v[0]),y:String(v[1]),z:String(v[2])}]})
  }
 }
}
const idle=clip('idle',4,true),attack=clip('attack',1.6,false)
const wave=fn=>Array.from({length:17},(_,i)=>[i/4,fn(Math.PI*i/8)])
idle('core','position',wave(t=>[0,1.3*Math.sin(2*t),0]))
idle('core','rotation',wave(t=>[3*Math.sin(2*t),6*Math.sin(t),2*Math.sin(t*2)]))
attack('core','position',[[0,[0,0,0]],[.35,[0,-1,2]],[.65,[0,-1.3,3]],[.8,[0,.6,-2]],[.9,[0,1,4]],[1.15,[0,.5,1]],[1.4,[0,-.3,-.5]],[1.6,[0,0,0]]])
attack('core','rotation',[[0,[0,0,0]],[.65,[-10,0,-8]],[.8,[8,0,3]],[.95,[-12,0,0]],[1.3,[3,0,0]],[1.6,[0,0,0]]])
moons.forEach(([x,y,z],i)=>{
 const b='satellite_'+i,s=Math.sign(x),h=Math.sign(y)
 idle(b,'position',wave(t=>{
  const a=.24*Math.sin(t),r=1+.045*Math.sin(2*t+i)
  return [r*(x*Math.cos(a)-y*Math.sin(a))-x,r*(x*Math.sin(a)+y*Math.cos(a))-y+1.25*Math.sin(t*2+i),5*Math.sin(t+i*1.57)]
 }))
 idle(b,'rotation',wave(t=>[8*Math.sin(t+i),18*Math.sin(t+i*2),10*Math.sin(t*2+i)]))
 const move=(X,Y,Z)=>[s*X-x,h*Y-y,Z-z]
 attack(b,'position',[[0,[0,0,0]],[.25,move(15,12,-1)],[.55,move(11,10,-14)],[.75,move(8,8,-16)],[.85,move(10,10,-12)],[1.05,move(16,13,2)],[1.35,move(14,11,z+2)],[1.6,[0,0,0]]])
 attack(b,'rotation',[[0,[0,0,0]],[.4,[0,s*23,h*s*18]],[.75,[0,0,0]],[1.05,[h*24,-s*35,-s*h*25]],[1.6,[0,0,0]]])
})
attack('bolt','position',[[0,[0,0,0]],[.25,[0,-1,-7]],[.55,[0,-1,-12]],[.75,[0,0,-17]],[.85,[0,0,-21]],[1.25,[0,-2,-49]],[1.3,[0,-2,-52]],[1.35,[0,0,0]],[1.6,[0,0,0]]])
attack('bolt','scale',[[0,1],[.2,.01],[.4,.42],[.7,1.15],[.8,1.4],[.9,1],[1.2,.85],[1.3,0],[1.35,0],[1.6,1]].map(([t,n])=>[t,uniform(n)]))
attack('bolt','rotation',[[0,[0,0,0]],[.8,[32,45,135]],[1.3,[96,135,360]],[1.6,[0,0,360]]])
for(let i=0;i<8;i++){
 const b='mote_'+i,a=i*Math.PI/4
 const point=(r,ang,z)=>[r*Math.cos(ang),r*Math.sin(ang),z]
 idle(b,'position',wave(t=>point(20+1.5*Math.cos(t*2+a),a+t,-5+5*Math.cos(t+a))))
 idle(b,'scale',wave(t=>uniform(.65+.35*Math.sin(3*t+2*a))))
 attack(b,'position',[[0,point(20,a,-5)],[.3,point(17,a+.5,-9)],[.65,point(7,a+1.4,-16)],[.8,point(3,a+1.9,-20)],[1.15,point(20,a+2,-26-i%3*4)],[1.4,point(23,a+2,-30)],[1.45,point(20,a,-5)],[1.6,point(20,a,-5)]])
 attack(b,'scale',[[0,.6],[.65,1.35],[.8,.45],[.95,1.65],[1.35,0],[1.45,0],[1.6,.6]].map(([t,n])=>[t,uniform(n)]))
}
json('RP/animations/'+id+'.animation.json',{format_version:'1.8.0',animations})
json(id+'.bbmodel',{meta:{format_version:'4.10',model_format:'bedrock',box_uv:true},name:id,model_identifier:'modelling.'+id,visible_box:[8,4,1.125],resolution:{width:64,height:64},elements,outliner:groups,textures:[{name:id+'.png',id:'0',uuid:uuid('tex'),mode:'bitmap',source:'data:image/png;base64,'+png.toString('base64')}],animations:clips})

const ctl='controller.animation.modelling.'+id,flag='modelling:attacking',test="q.property('"+flag+"')"
json('RP/animation_controllers/'+id+'.json',{format_version:'1.10.0',animation_controllers:{[ctl]:{initial_state:'idle',states:{
 idle:{animations:['idle'],blend_transition:.15,transitions:[{attack:test}]},
 attack:{animations:['attack'],blend_transition:.15,transitions:[{idle:'!'+test}]}
}}}})
json('RP/entity/'+id+'.entity.json',{format_version:'1.10.0','minecraft:client_entity':{description:{identifier:ns,materials:{default:'entity_alphatest'},textures:{default:'textures/entity/'+id},geometry:{default:geo},animations:{idle:clips[0].name,attack:clips[1].name,state:ctl},scripts:{animate:['state']},render_controllers:['controller.render.default'],spawn_egg:{base_color:'#20182e',overlay_color:'#d839ee'}}}})
json('BP/entities/'+id+'.json',{format_version:'1.21.90','minecraft:entity':{description:{identifier:ns,is_spawnable:true,is_summonable:true,is_experimental:false,properties:{[flag]:{type:'bool',default:false,client_sync:true}}},
 components:{'minecraft:collision_box':{width:1,height:1.65},'minecraft:physics':{has_gravity:false,has_collision:true},'minecraft:health':{value:20,max:20}},
 component_groups:{'modelling:charge':{'minecraft:timer':{looping:false,time:1.6,time_down_event:{event:'modelling:reset',target:'self'}}}},
 events:{'modelling:attack':{add:{component_groups:['modelling:charge']},set_property:{[flag]:true}},'modelling:reset':{remove:{component_groups:['modelling:charge']},set_property:{[flag]:false}}}}})
const version=[1,0,0],pack={}
for(const p of ['BP','RP']){
 json(p+'/manifest.json',{format_version:2,header:{name:'Void Watcher '+p,description:'Floating eye with a charged attack',uuid:uuid(p),version,min_engine_version:[1,21,90]},modules:[{type:p==='BP'?'data':'resources',uuid:uuid(p+'module'),version}],...(p==='BP'?{dependencies:[{uuid:uuid('RP'),version}]}:{})})
 fs.mkdirSync(p+'/texts',{recursive:true})
 save(p+'/texts/en_US.lang','entity.modelling:void_watcher.name=Void Watcher\nitem.spawn_egg.entity.modelling:void_watcher.name=Spawn Void Watcher\n')
 json(p+'/texts/languages.json',['en_US'])
 for(const f of fs.readdirSync(p,{recursive:true}))if(fs.statSync(p+'/'+f).isFile())pack[p+'/'+f.replaceAll('\\','/')]=fs.readFileSync(p+'/'+f)
}
save('./void_watcher.mcaddon',zipSync(pack,{mtime:new Date(2025,0,1)}))
