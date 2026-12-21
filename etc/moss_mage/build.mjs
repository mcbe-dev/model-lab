import {writeMotionOnly} from '../../_motion/standalone-motion.mjs'
import {fall} from '../../_motion/fall.mjs'
import {locomotion,cycle} from '../../_motion/gaits.mjs'
import {animateWard,wardPivotY} from './wards.mjs'
import {separateFaces} from '../../_build/depth.mjs'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {PNG} from 'pngjs'
import {zipSync} from 'fflate'
process.chdir(import.meta.dirname)
const animationOnly=process.argv.includes('--animation-only')
const id='moss_mage', ns='modelling:'+id, geo='geometry.modelling.'+id
const uuid=s=>createHash('sha256').update(id+s).digest('hex').slice(0,32).replace(/(.{8})(.{4}).(.{3}).(.{3})(.{12})/,'$1-$2-4$3-8$4-$5')
const save=(file,data)=>{if(animationOnly)return;fs.mkdirSync(file.slice(0,file.lastIndexOf('/'))||'.',{recursive:true});fs.writeFileSync(file,data)}
const json=(file,data)=>save('./'+file,JSON.stringify(data,null,2)+'\n')
const img=n=>new PNG({width:n,height:n}), atlas=new PNG({width:128,height:96})
function pixel(im,x,y,hex){let i=(y*im.width+x)*4;im.data.writeUInt32BE(parseInt(hex+'ff',16),i)}

import {paint,ink,sprite,spriteColor} from './paint.mjs'
const bones=[],groups=[],elements=[]
function bone(name,pivot){
 const cubes=[],children=[]
 bones.push({name,pivot,cubes})
 const origin=[-pivot[0],...pivot.slice(1)]
 groups.push({name,uuid:uuid(name),origin,children})
 return (label,x,y,z,w,h,d,u,v,c,inflate=0)=>{
 const size=[w,h,d],o=[x-w/2,y,z-d/2]
 cubes.push({origin:o,size,uv:[u,v],...(inflate?{inflate}:{})})
 const key=uuid(name+label)
 children.push(key)
 elements.push({name:label,type:'cube',uuid:key,from:[-o[0]-w,y,o[2]],to:[-o[0],y+h,o[2]+d],origin,inflate,box_uv:true,uv_offset:[u,v],faces:Object.fromEntries(['north','south','east','west','up','down'].map(f=>[f,{texture:0,uv:[0,0,1,1]}]))})
 for(const [face,X,Y,W,H] of [[0,0,d,d,h],[1,d,d,w,h],[2,d+w,d,d,h],[3,2*d+w,d,w,h],[4,d,0,w,d],[5,w+d,0,w,d]]){
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
 const value=paint(label,i,j,face,W,H,u)
 pixel(atlas,u+X+i,v+Y+j,typeof value==='number'?ink(c,value):value)
 }}
 }
}

const hat=bone('hat',[0,23,0])
hat('brim',0,23,0,18,1,16,0,0,'p')
hat('crown',0,24,0,12,4,10,68,0,'p')
hat('fold',-.5,28,0,9,3,8,0,17,'p')
hat('bend',-2,31,0,6,3,6,34,17,'p')
hat('tip',-4,34,0,5,2,4,58,17,'p')
hat('hook',-7,33,0,2,2,2,76,17,'p')
hat('bell',-7,31,0,2,2,2,84,17,'g')
hat('setting',0,24,-5.5,4,4,1,92,17,'g')
hat('crystal',0,25,-6.5,2,2,1,102,17,'t')
const head=bone('mask',[0,19,0])
head('moss',0,15,0,12,8,10,0,28,'m')
for(const s of [-1,1]){
 head('leaf'+s,s*7,18,0,2,4,3,44,28,'m')
 head('bud'+s,s*8.5,20,0,1,2,2,54,28,'m')
}
const coat=bone('coat',[0,10,0])
coat('neck',0,14,0,6,2,5,98,28,'m')
coat('cloak',0,6,0,8,9,6,60,28,'p')
coat('scarf',0,13,0,10,2,8,0,46,'t',.22)
coat('clasp',0,12.8,-4.65,3,3,1,44,46,'g')
const legs=[]
for(const x of [-3,3])for(const z of [-3.5,3.5]){
 const name='paw'+legs.length
 legs.push(name)
 bone(name,[x,6,z])('boot',x,0,z,4,6,4,52+16*(legs.length-1),46,'m')
}
const orb=bone('orb',[15,18,-4])

orb('charge',15,12,-4,12,12,12,0,58,'g',-3.5)
orb('fuse',15,20.5,-4,1,1,1,48,58,'p')
orb('spark',15,21.5,-4,1,1,1,52,58,'r')
const bolt=bone('bolt',[0,11,0])
bolt('flare',0,9,0,4,4,4,56,58,'r')
for(let k=0;k<3;k++){
 const x=0,y=11,z=0
 const ward=bone('ward'+k,[x,wardPivotY,z])
 ward('shield',x,y-3,z,7,7,1,72,58,'b')
 ward('point',x,y-4,z,5,1,1,88,58,'b')
 ward('end',x,y-5,z,3,1,1,100,58,'b')
 const heal=bone('heal'+k,[x,y,z])
 heal('bar',x,y-.5,z,3,1,1,108,58,'h')
 for(const s of [-1,1])heal('stem'+s,x,y+s-.5,z,1,1,1,116,58,'h')
}
// The bolt, wards and charms stay at zero scale outside their own spells.
separateFaces(id,bones.filter(b=>!/^(bolt|ward|heal)/.test(b.name)))
for(const [i,{inflate}] of bones.flatMap(b=>b.cubes).entries())if(inflate)elements[i].inflate=inflate
const png=PNG.sync.write(atlas)
save('RP/textures/entity/'+id+'.png',png)
const icon=img(16)
sprite.forEach((row,y)=>[...row].forEach((v,x)=>{if(v!=='.')pixel(icon,x,y,spriteColor(v))}))
save('./moss_mage.png',PNG.sync.write(icon))
const animations={},clips=[]
const round=v=>v.map(x=>+x.toFixed(4)),uniform=x=>[x,x,x]
function clip(type,length,loop){
 const name='animation.modelling.'+id+'.'+type, tracks={},animators={}
 animations[name]={loop,animation_length:length,bones:tracks}
 clips.push({name,uuid:uuid(type),loop:loop===true?'loop':loop?'hold':'once',length,snapping:20,animators})
 return (bone,channel,keys)=>{
  const a=animators[uuid(bone)]??={name:bone,type:'bone',keyframes:[]}
  const values=(tracks[bone]??={})[channel]={}
  for(const [t,raw] of keys){
   const v=round(channel==='position'&&/^(bolt|heal)/.test(bone)?raw.map((a,i)=>a+[15,7,-4][i]):channel==='rotation'?raw.map((a,i)=>i===1?a:-a):raw);values[t.toFixed(2)]=v
   a.keyframes.push({channel,time:t,uuid:uuid(name+bone+channel+t),interpolation:'linear',data_points:[{x:String(channel==='scale'?v[0]:-v[0]),y:String(channel==='rotation'?-v[1]:v[1]),z:String(v[2])}]})
  }
 }
}


const spells=['idle','attack','defense','healing','defense_idle','defense_attack','defense_end'],zero=[0,0,0]
const states={},aliases={},ctl='controller.animation.modelling.moss_mage'
// Per-tick Hermite keys ease through the wind-up, release and recovery without changing cast timing.
function eased(keys){
 const end=keys.at(-1)[0]
 return Array.from({length:Math.round(end*20)+1},(_,i)=>{
  const t=i/20,j=keys.findIndex(([at])=>at>=t)
  const [a,from]=keys[Math.max(0,j-1)],[b,to]=keys[j]
  const u=b===a?1:(t-a)/(b-a),w=u*u*(3-2*u)
  return [t,from.map((x,k)=>x+(to[k]-x)*w)]
 })
}
for(const [i,key] of spells.entries()){
 const length=i===6?.8:2
 const put=clip(key,length,i===0||i===4||'hold_on_last_frame')
 const scale=(b,pairs)=>put(b,'scale',pairs.map(([t,x])=>[t,uniform(x)]))
 const casting=[1,2,3,5].includes(i)
 if(i===6){
  for(const b of ['orb','hat','mask'])put(b,'position',[[0,zero],[.3,[0,b==='orb'?.8:.25,0]],[.8,zero]])
 }else{

 if(casting){
  const release=i===1||i===5
  put('orb','position',eased([[0,zero],[.4,[0,2.3,1.1]],[.8,[0,1.05,release?-4.2:-.8]],[1.05,[0,-.38,.45]],[1.65,zero],[2,zero]]))
  put('orb','rotation',eased([[0,zero],[.4,[-4,12,4]],[.8,[10,-11,-6]],[1.15,[-2,4,1]],[1.65,zero],[2,zero]]))
  put('orb','scale',eased([[0,uniform(1)],[.45,uniform(1.16)],[.8,uniform(.91)],[1.2,uniform(1)],[2,uniform(1)]]))
  put('mask','position',eased([[0,zero],[.35,[0,.28,.1]],[.80,[0,.44,-.22]],[1.15,zero],[2,zero]]))
  put('hat','position',eased([[0,zero],[.40,[0,.32,.1]],[.85,[0,.48,-.19]],[1.2,zero],[2,zero]]))
 }else{
  put('orb','position',cycle(2,a=>[.22*Math.sin(a),.62*(1-Math.cos(a))/2,.22*Math.sin(a)]))
  put('orb','rotation',cycle(2,a=>[1.6*Math.sin(a),4.5*Math.sin(a),2.1*Math.sin(a)]))
  put('mask','position',cycle(2,a=>[0,.12*(1-Math.cos(a))/2,0]))
  put('hat','position',cycle(2,a=>[0,.13*(1-Math.cos(a-.28))/2-.13*(1-Math.cos(.28))/2,0]))
 }
 }
 for(const b of bones.map(b=>b.name).filter(n=>/^(bolt|ward|heal)/.test(n))){
 const k=+b.at(-1)||0
 if((i===1||i===5)&&b==='bolt'){
 scale(b,[[0,0],[.45,0],[.65,1.5],[1,1],[1.15,0]])
 put(b,'position',[[0,zero],[.45,[0,3,-1]],[.65,[-3,2,-7]],[1.15,[-15,0,-32]]])
 put(b,'rotation',[[0,zero],[1.15,[180,90,45]]])
 }else if(key.startsWith('defense')&&b.startsWith('ward')){
 animateWard(put,b,k,key)
 }else if(i===3&&b.startsWith('heal')){
 const t=.3+k*.2
 scale(b,[[0,0],[t,0],[t+.25,1.35],[t+.9,1],[t+1.2,0]])
 const x=[-23,-15,-7][k]
 put(b,'position',[[0,zero],[t,[0,2,-1]],[t+.35,[x,-7,-4]],[t+1.2,[x,7,-4]]])
 }else scale(b,[[0,0],[length,0]])
 }
 states[key]={animations:[key],transitions:spells.flatMap((s,j)=>i===j?[]:[{[s]:"q.property('modelling:spell') == "+j}])}
 aliases[key]=clips.at(-1).name
}
const walk=clip('walk',.8,true)
legs.forEach((b,i)=>walk(b,'position',Array.from({length:9},(_,k)=>{
 const a=k*Math.PI/4+(i===1||i===2?Math.PI:0)
 return [k/10,[0,Math.max(0,Math.sin(a)),1.2*Math.cos(a)]]
})))
aliases.walk=clips.at(-1).name
function extra(key,length,loop){
 const put=clip(key,length,loop)
 aliases[key]=clips.at(-1).name
 return put
}
const run=extra('run',.5,true),jump=extra('jump',.5,'hold_on_last_frame')
legs.forEach((b,i)=>{
 const sign=i===1||i===2?-1:1,front=i%2===0
 run(b,'position',cycle(.5,a=>[0,2*Math.max(0,sign*Math.sin(a)),1.45*sign*Math.cos(a)]))
 jump(b,'position',[[0,zero],[.1,[0,front?1:0,0]],[.25,[0,2,front?-1:1]],[.5,[0,.6,0]]])
 jump(b,'rotation',[[0,zero],[.25,[front?16:-16,0,0]],[.5,[5,0,0]]])
})
const hit=extra('hit',.4,'hold_on_last_frame'),death=extra('death',.95,'hold_on_last_frame')
for(const b of ['hat','mask','coat','orb']){
 const delay=b==='hat'||b==='orb'?.05:0
 run(b,'position',cycle(.5,a=>[0,.85*Math.sin(a-delay*6)**2,0]))
 jump(b,'rotation',[[0,zero],[.15,[-7,0,0]],[.5,[5,0,0]]])
 hit(b,'position',[[0,zero],[.1+delay,[0,.6,1.5]],[.3,[0,0,-.25]],[.4,zero]])
 hit(b,'rotation',[[0,zero],[.1+delay,[8,0,6]],[.4,zero]])
}
const topple=fall(bones.filter(b=>/^(paw|mask|hat|coat)/.test(b.name)),.95)
for(const {name:b} of bones){
 if(/^(bolt|heal|ward)/.test(b)){
  death(b,'scale',[[0,zero],[.95,zero]])
 }else if(b==='orb'){
  death(b,'position',[[0,zero],[.15,[0,1,0]],[.35,[0,-2,0]],[.55,[0,-10,0]],[.65,[0,-15.5,0]],[.75,[0,-13.5,0]],[.85,[0,-15.5,0]],[.95,[0,-15.5,0]]])
 }else{
  death(b,'position',topple[b].map(([t,x,y,z])=>[t,[x,y,z]]))
  death(b,'rotation',topple[b].map(([t,,,,x,y,z])=>[t,[x,y,z]]))
 }
}
for(const state of Object.values(states))state.transitions.unshift({death:'!q.is_alive'})
states.death={animations:['death']}
const movement=locomotion(id,{transitions:[{stop:'!q.is_alive'}]})
movement.stop={}
const reaction={
 ready:{transitions:[{hurt:'v.hurt && q.is_alive'}]},
 hurt:{animations:['hit'],blend_transition:.08,blend_via_shortest_path:true,transitions:[{ready:'!q.is_alive || q.all_animations_finished'}]}
}
if(animationOnly){writeMotionOnly(id,animations,clips);process.exit(0)}
json('RP/models/entity/moss_mage.geo.json',{format_version:'1.16.0','minecraft:geometry':[{description:{identifier:geo,texture_width:128,texture_height:96,visible_bounds_width:6,visible_bounds_height:3,visible_bounds_offset:[0,1,-.75]},bones}]})
json('RP/animations/moss_mage.animation.json',{format_version:'1.8.0',animations})
json(id+'.bbmodel',{meta:{format_version:'4.10',model_format:'bedrock',box_uv:true},name:id,model_identifier:'modelling.'+id,visible_box:[6,3,1],resolution:{width:128,height:96},elements,outliner:groups,textures:[{name:id+'.png',id:'0',uuid:uuid('tex'),mode:'bitmap',source:'data:image/png;base64,'+png.toString('base64')}],animations:clips})
json('RP/animation_controllers/moss_mage.json',{format_version:'1.10.0',animation_controllers:{
 [ctl]:{initial_state:'idle',states},
 [ctl+'.movement']:{initial_state:'idle',states:movement},
 [ctl+'.reaction']:{initial_state:'ready',states:reaction}
}})
json('RP/entity/moss_mage.entity.json',{format_version:'1.10.0','minecraft:client_entity':{description:{
 identifier:ns,materials:{default:'entity_alphatest'},textures:{default:'textures/entity/'+id},geometry:{default:geo},
 animations:{...aliases,state:ctl,movement:ctl+'.movement',reaction:ctl+'.reaction'},scripts:{pre_animation:['v.hurt = (v.hp ?? q.health) > q.health; v.hp = q.health;'],animate:['state','movement','reaction']},render_controllers:['controller.render.default'],spawn_egg:{base_color:'#463478',overlay_color:'#fbd43a'}
}}})
json('BP/entities/moss_mage.json',{format_version:'1.21.90','minecraft:entity':{
 description:{identifier:ns,is_spawnable:true,is_summonable:true,is_experimental:false,properties:{'modelling:spell':{type:'int',range:[0,spells.length-1],default:0,client_sync:true}}},
 components:{'minecraft:type_family':{family:['moss_mage','monster','mob']},'minecraft:collision_box':{width:.85,height:2},'minecraft:physics':{},'minecraft:health':{value:28,max:28},'minecraft:movement':{value:.18},'minecraft:movement.basic':{},'minecraft:navigation.walk':{avoid_water:true},'minecraft:jump.static':{},'minecraft:behavior.float':{priority:0},'minecraft:behavior.look_at_player':{priority:1,look_distance:12,probability:1,look_time:[2,4]},'minecraft:behavior.random_stroll':{priority:4,speed_multiplier:.8}}
}})
const version=[1,1,1],pack={}
for(const p of ['BP','RP']){
 const bp=p==='BP'
 json(p+'/manifest.json',{format_version:2,header:{name:'Moss Mage '+p,description:'A woodland caster with a golden charge',uuid:uuid(p),version,min_engine_version:[1,21,90]},modules:[{type:bp?'data':'resources',uuid:uuid(p+'module'),version},...(bp?[{type:'script',language:'javascript',entry:'scripts/main.js',uuid:uuid('script'),version}]:[])],...(bp?{dependencies:[{uuid:uuid('RP'),version},{module_name:'@minecraft/server',version:'2.0.0'}]}:{})})
 save(p+'/texts/en_US.lang','entity.modelling:moss_mage.name=Moss Mage\nitem.spawn_egg.entity.modelling:moss_mage.name=Spawn Moss Mage\n')
 json(p+'/texts/languages.json',['en_US'])
 save(p+'/pack_icon.png',fs.readFileSync('moss_mage.png'))
 for(const f of fs.readdirSync(p,{recursive:true}))if(fs.statSync(p+'/'+f).isFile())pack[p+'/'+f.replaceAll('\\','/')]=fs.readFileSync(p+'/'+f)
}
save('./moss_mage.mcaddon',zipSync(pack,{mtime:new Date(2025,0,1)}))
