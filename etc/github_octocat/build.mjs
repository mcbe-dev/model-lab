import {writeMotionOnly} from '../../_motion/standalone-motion.mjs'
import {fall} from '../../_motion/fall.mjs'
import {locomotion,cycle} from '../../_motion/gaits.mjs'
import {separateFaces} from '../../_build/depth.mjs'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {PNG} from 'pngjs'
import {zipSync} from 'fflate'
process.chdir(import.meta.dirname)
const animationOnly=process.argv.includes('--animation-only')
const id='github_octocat', geo='geometry.modelling.'+id
const uuid=s=>createHash('sha256').update(id+s).digest('hex').slice(0,32).replace(/(.{8})(.{4}).(.{3}).(.{3})(.{12})/,'$1-$2-4$3-8$4-$5')
function save(path,data){
 if(animationOnly)return
 fs.mkdirSync('./'+path.substring(0,path.lastIndexOf('/')),{recursive:true})
 fs.writeFileSync(path,Buffer.isBuffer(data)?data:JSON.stringify(data,null,2)+'\n')
}
const img=n=>new PNG({width:n,height:n}),atlas=new PNG({width:128,height:64}),icon=img(16)
const colors='202738 323b4a 444d56 616e7a d7e0ec fafbfc 983349 eb5346 ff884c ffd081 11737f 18caaa 81ffdb ffffdf 080f22 34385c'.split(' ')
function paint(im,x,y,rows){
 rows.forEach((row,j)=>[...row].forEach((s,i)=>{
 if(s!=='.')im.data.writeUInt32BE(parseInt(colors[parseInt(s,16)]+'ff',16),4*((j+y)*im.width+i+x))
 }))
}
const bones=[],elements=[],groups=[]
function part(name,pivot){
 bones.push({name,pivot,cubes:[]})
 groups.push({name,origin:[-pivot[0],...pivot.slice(1)],uuid:uuid(name),children:[]})
}
function box(x,y,z,w,h,d,u,v,ramp,front,back){
 const origin=[x-w/2,y-h/2,z-d/2],size=[w,h,d],uv=[u,v]
 const name=bones.at(-1).name+'_'+elements.length
 bones.at(-1).cubes.push({origin,size,uv})
 const from=[-x-w/2,origin[1],origin[2]]
 elements.push({name,type:'cube',uuid:uuid(name),from,to:from.map((a,i)=>a+size[i]),origin:groups.at(-1).origin,box_uv:true,uv_offset:uv,faces:Object.fromEntries(['north','south','east','west','up','down'].map(f=>[f,{texture:0,uv:[0,0,1,1]}]))})
 groups.at(-1).children.push(uuid(name))
 for(const [a,b,W,H] of [[d,0,w,d],[w+d,0,w,d],[0,d,d,h],[d,d,w,h],[w+d,d,d,h],[w+2*d,d,w,h]]){
 const rows=Array.from({length:H},(_,j)=>Array.from({length:W},(_,i)=>ramp[j===H-1?0:j===0&&i<W-1?3:i===0||i===W-1?1:2]).join(''))
 paint(atlas,u+a,v+b,rows)
 }
 if(front)paint(atlas,u+d,v+d,front)
 if(back)paint(atlas,u+2*d+w,v+d,back)
 // Directional fur tufts on the crown and cheeks. Keep the white mask clean.
 if(name==='head_0'){
  paint(atlas,u+d,v,[
   '12223333332221','12333222223321','12222222222221','12332222332221','12233223322221',
   '12222222222221','12222222222321','12112222211221','11211122111211','01111111111110'])
  const cheek=['2333333221','1223322221','1222222221','1233222211','1223222111',
   '1222211221','1221122211','1212221111','1112111101','0111111000']
  paint(atlas,u,v+d,cheek)
  paint(atlas,u+d+w,v+d,cheek.map(r=>[...r].reverse().join('')))
 }
 if(name.startsWith('arm')&&h===5){
  const shift=Number(name[3])%2
  for(let f=0;f<4;f++)paint(atlas,u+f*2,v+d,['11',shift?'12':'22',f%2?'21':'22',shift?'22':'12','01'])
 }
 if(name.startsWith('crate')&&w===16){
  const lip=d===1?'7889888778899887':'1122211122211121'
  for(const [a,b] of d===1?[[d,0],[d+w,0]]:[[d,d],[w+2*d,d]])paint(atlas,u+a,v+b,[lip])
 }
 if(name.startsWith('crate')&&w===1&&d===10){
  const panel=['8998888998','7666666667','7887788877','7776777767','7888887787','7777776777','7887788887','6777777776']
  for(const a of [0,w+d])paint(atlas,u+a,v+d,panel)
 }
}
part('head',[0,6,0])
box(0,14,0,14,10,10,0,0,'0123',[
 '23333333333332','12222222222221','12225555552221','12555555555521','15552555525551',
 '15552555525551','15555522555551','14555555555541','11455555555411','01144444444110'],[
 '23333333333332','12223332223321','12222222222221','12222222222221','12222222222221',
 '12222222222221','12221122211221','12112211222121','11121222212111','01111111111110'])
for(const [i,s] of [-1,1].entries()){
 box(4.5*s,20,-1,5,2,5,i*20,20,'0123',['12321','12221'])
 box(5*s,22,-1,2,2,4,i*12,27,'0123')
 box(8.5*s,13,-4,3,1,1,i*8,33,'1222')
 box(8*s,11,-4,2,1,1,i*6,35,'1222')
}
part('body',[0,6,0])
box(0,7,0,7,5,6,0,37,'0122',['1111111','1222221','1222221','1222221','1122211'])
// Eight arms around the underside, ordered clockwise from the front.
const ring=[[-1,-2],[1,-2],[2,-1],[2,1],[1,2],[-1,2],[-2,1],[-2,-1]]
for(const [i,[dx,dz]] of ring.entries()){
 const side=Math.abs(dx)===2
 const x=side?dx*1.8:dx*1.25,z=side?dz*1.25:dz*1.35
 part('arm'+i,[0,6,0])
 box(x,3.5,z,2,5,2,i*8,48,'0122')
 box(x+(side?dx:0),1,z+(side?0:dz),2,2,2,i*8,56,'0122',['22','11'])
}
for(const [i,s] of [-1,1].entries()){
 part(i?'main':'branch',[2*s,14,0])
 box(2*s,14,0,4,4,4,40,i*8+20,i?'abcd':'6789',i?['cddc','deec','ceec','bccb']:['8998','9ee8','8ee8','7887'])
}
part('merge',[0,14,0])
box(0,14,0,4,4,4,48,0,'789d',['9dd9','dddd','dddd','9dd9'])
// Park the summon rig beside the character for editing.
const stage=32, summonLength=3.4
const props={}
function prop(name,x,y,z,keys){
 part(name,[stage+x,y,z])
  props[name]=keys.map(([t,k,rx=0])=>{
  // Grow each part from its attachment point, then retract the assembly together.
  const retract=t>=2.35
  return [t,-stage+(retract?x*(k-1):0),(retract?y:name==='lid'?9:0)*(k-1),z*(k-1),rx,0,0,k]
 })
}
const sprout=(a,b)=>[[0,0],[a,0],[b,1],[2.4,1],[2.6,0],[summonLength,0]]
const nodeArt=['8998','9ee9','9ee9','7887']
prop('root_node',0,0,0,sprout(.05,.25))
box(stage,2,0,4,4,3,86,18,'6789',nodeArt,nodeArt)
prop('stem',0,4,0,sprout(.2,.65))
box(stage,7.5,0,2,7,2,100,18,'6789')
prop('tip_node',0,13,0,sprout(.55,.75))
box(stage,13,0,4,4,3,86,25,'6789',nodeArt,nodeArt)
prop('fork',-1,6,0,sprout(.4,.8))
box(stage-4,6,0,6,2,2,108,18,'abcd')
box(stage-8,7,0,2,4,2,108,22,'abcd')
prop('fork_node',-8,11,0,sprout(.75,.95))
const mint=['cddc','deed','deed','bccb']
box(stage-8,11,0,4,4,3,26,37,'abcd',mint,mint)
const growth=[[0,0],[1.05,0],[1.25,.45],[1.5,1.06],[1.6,1],[1.85,1]]
const shrink=[[2.4,1],[2.6,0],[summonLength,0]]
prop('crate',0,15,0,[...growth,...shrink])
const plank=['8999999999999998','7211111111111127','7211cc1111cc1127','7211bb1111bb1127','7211bbbbbbbb1127','7211bb1111111127','7211cc1111111127','6777777777777776']
box(stage,20,-5.5,16,8,1,64,0,'6789',plank)
box(stage,20,5.5,16,8,1,64,9,'6789',null,plank)
box(stage-7.5,20,0,1,8,10,98,0,'6789')
box(stage+7.5,20,0,1,8,10,64,18,'6789')
box(stage,15.5,0,16,1,12,64,36,'0123')
prop('lid',0,24,6,[...growth,[1.95,1,20],[2.15,1,114],[2.25,1,99],[2.4,1,105],[2.6,0,105],[summonLength,0]])
box(stage,25,0,16,2,12,64,49,'6789',['8999999999999998','6777777dd7777776'])
for(let j=0;j<12;j++)paint(atlas,76,49+j,[j===5||j===6?'dddddddddddddddd':['7998888dd8888997','7888877dd7888887','7887788dd8887787','7788888dd8878887'][j%4]])


paint(icon,0,0,['...22......22...','..2332....2332..','..222222222222..','.12225555552221.','.12555555555521.','.15552555525551.','2215525555255122','.15555522555551.','2214555555554122','..114444444411..','.....12221......','....1222221.....','...2222222222...','..221221122122..','.221.22..22.122.','.....21..12.....'])
// Scaled props and commit cubes only meet the body while hidden.
for(const test of [b=>/^(head|body|arm)/.test(b.name),b=>b.pivot[0]>=stage-8]){
 separateFaces(id,bones.filter(test))
}
for(const [i,{inflate}] of bones.flatMap(b=>b.cubes).entries())if(inflate)elements[i].inflate=inflate
const png=PNG.sync.write(atlas)
save('RP/textures/entity/'+id+'.png',png)
save(id+'.png',PNG.sync.write(icon))
save('RP/models/entity/'+id+'.geo.json',{format_version:'1.16.0','minecraft:geometry':[{description:{identifier:geo,texture_width:128,texture_height:64,visible_bounds_width:6,visible_bounds_height:5,visible_bounds_offset:[0,1,0]},bones}]})
const clips=[],animations={},aliases={}
function clip(type,length,loop,fn){
 const name='animation.modelling.'+id+'.'+type,tracks={},animators={}
 aliases[type]=name
 animations[name]={loop,animation_length:length,bones:tracks}
 clips.push({name,uuid:uuid(type),loop:loop===true?'loop':loop?'hold':'once',length,snapping:20,animators})
 for(const [i,{name:bone}] of bones.entries()){
 const keys=fn(bone)
 const a=animators[uuid(bone)]={name:bone,type:'bone',keyframes:[]}
 const track=tracks[bone]={position:{},rotation:{},scale:{}}
 for(const [t,x=0,y=0,z=0,rx=0,ry=0,rz=0,k=1] of keys){
 for(const [channel,v] of Object.entries({position:[x,y,z],rotation:[-rx,ry,-rz],scale:[k,k,k]})){
 track[channel][t.toFixed(2)]=v
 const [X,Y,Z]=channel==='rotation'?[rx,-ry,-rz]:channel==='position'?[-x,y,z]:v
 a.keyframes.push({channel,time:t,uuid:uuid(name+bone+channel+t),interpolation:'linear',data_points:[{x:String(X),y:String(Y),z:String(Z)}]})
 }
 }
 }
}
// Both commit cubes rest inside the head in Edit mode.
function motion(type,length,loop,body){
 clip(type,length,loop,bone=>{
 if(props[bone])return type==='summon'?props[bone]:[[0,-stage,0,0,0,0,0,0],[length,-stage,0,0,0,0,0,0]]
 const s=bone==='main'?1:bone==='branch'?-1:0
 if(bone==='merge'){
 const pulse=(t,k,angle=0)=>[t,0,-4,-19,0,0,angle,k]
 return type==='attack'?[pulse(0,0),pulse(.5,0),pulse(.55,2,0),pulse(.6,1.65,20),pulse(.75,0,135),pulse(1,0)]:[pulse(0,0),pulse(length,0)]
 }
 if(!s)return body(bone,bone.startsWith('arm')?Number(bone.at(-1)):-1)
 const off=t=>[t,0,0,0,0,0,0,0]
 return type==='attack'?[off(0),[.1,3*s,-9,-5,0,0,0,.45],[.25,9*s,-6,-7,0,0,45*s,1],[.35,10*s,-4,-10,0,0,90*s,1.15],[.5,.5*s,-4,-19,0,0,180*s,1.25],[.55,-2*s,-4,-19,0,0,180*s,0],[.7,-2*s,-4,-20,0,0,225*s,0],off(1)]:[off(0),off(length)]
 })
}
// Let individual tentacles read as weight shifts without lifting the whole rig.
motion('idle',2,true,(bone,i)=>cycle(2,a=>{
 if(i>=0){
  const [dx,dz]=ring[i],flex=Math.max(0,Math.cos(a-i*Math.PI/4))**4
  return [0,.25*flex,0,-dz*.75*flex,0,dx*.75*flex]
 }
 if(bone==='head'){
  const focus=(1-Math.cos(a))/2
  return [0,.18*focus,0,.9*focus,2.8*Math.sin(a),.8*Math.sin(a+.3)]
 }
 return [0,0,0,0,0,0]
}).map(([t,v])=>[t,...v]))
motion('summon',summonLength,'hold_on_last_frame',(bone,i)=>{
 const spread=i<0?0:ring[i][0]*8
 return [[0,0,13,0,0,0,0,0],[1.85,0,13,0,0,0,0,0],[2.05,0,13,0,0,0,0,.25],
 [2.2,0,16,-.5,0,0,0,.44],[2.4,0,22,-1,0,0,spread,.6],[2.55,0,23,-2,0,0,spread,.72],
 [2.7,0,21,-2,0,0,spread,1],[2.9,0,11,-1,0,0,spread*.4,1],[3.05,0,-.9,0,0,0,0,1],
 [3.2,0,.7,0,0,0,0,1],[summonLength]]
})
motion('attack',1,'hold_on_last_frame',(bone,i)=>{
 const s=i<0?0:ring[i][0]/2, reach=i<0?-14:ring[i][1]<0?52:-12
 return [[0],[.2,0,1,1,i<0?9:-9,0,25*s],[.35,0,2,2,i<0?16:-16,0,28*s],[.5,0,1,-4,reach,0,12*s],[.6,0,1,-4,reach,0,12*s],[.8,0,.5,-1,0,0,8*s],[1]]
})
motion('hit',.4,'hold_on_last_frame',(bone,i)=>[[0],[.1,0,2,4,18,0,i>=0?ring[i][0]*9:12],[.25,0,1,1,-5,0,-4],[.4]])
const topple=fall(bones.filter(b=>/^(arm|body|head)/.test(b.name)),.9)
motion('death',.9,'hold_on_last_frame',bone=>topple[bone])
for(const [type,length] of [['walk',.8],['run',.5]]){
 const fast=type==='run'
 motion(type,length,true,(bone,i)=>cycle(length,a=>{
  const bob=(fast?.48:.22)*(1-Math.cos(2*a))
  if(i<0)return [0,bob,0,fast?-9:-2,bone==='head'?4*Math.sin(a):0,(fast?1.4:.8)*Math.cos(a)]
  // Wave travels from the front pair to the back, alternating left and right.
  const [x,z]=ring[i],phase=a+(x<0?Math.PI:0)-z*.56
  const swing=Math.cos(phase),lift=Math.max(0,Math.sin(phase))**2
  return [0,(fast?2.1:1.25)*lift,(fast?1.5:1)*swing,(fast?18:9)*swing*lift,0,x*lift*3]
 }).map(([t,v])=>[t,...v]))
}
motion('jump',.5,'hold_on_last_frame',(bone,i)=>{
 const [x,z]=ring[i]??[0,0]
 return [[0],[.1,0,0,0,i<0?-9:8*z,0,-4*x],[.25,0,i<0?.5:2,0,-13*z,0,12*x],[.5,0,i<0?0:1,0,i<0?8:-6*z,0,6*x]]
})
if(animationOnly){writeMotionOnly(id,animations,clips);process.exit(0)}
save('RP/animations/'+id+'.animation.json',{format_version:'1.8.0',animations})
save(id+'.bbmodel',{meta:{format_version:'4.10',model_format:'bedrock',box_uv:true},name:id,model_identifier:'modelling.'+id,visible_box:[6,5,1],resolution:{width:128,height:64},elements,outliner:groups,textures:[{name:id+'.png',id:'0',uuid:uuid('tex'),mode:'bitmap',source:'data:image/png;base64,'+png.toString('base64')}],animations:clips})
const controller='controller.animation.modelling.'+id
const die={death:'!query.is_alive'},hurt={hit:'variable.hurt'},strike={attack:'query.is_delayed_attacking'},done={idle:'query.all_animations_finished'}
const states={}
for(const [key,transitions] of Object.entries({
 summon:[die,hurt,strike,done],idle:[die,hurt,strike],attack:[die,hurt,{idle:'query.all_animations_finished && !query.is_delayed_attacking'}],
 hit:[die,{idle:'query.all_animations_finished && !query.is_delayed_attacking'}],death:[]
}))states[key]={animations:[key],blend_transition:key==='summon'?0:.05,blend_via_shortest_path:true,...(transitions.length?{transitions}:{})}
Object.assign(states,locomotion(id,states.idle))
save('RP/animation_controllers/'+id+'.json',{format_version:'1.10.0',animation_controllers:{[controller]:{initial_state:'summon',states}}})
for(const pet of [true,false]){
 const key=id+(pet?'_pet':'_monster'),identifier='modelling:'+key
 save('RP/entity/'+key+'.entity.json',{format_version:'1.10.0','minecraft:client_entity':{description:{
 identifier,materials:{default:'entity_alphatest'},textures:{default:'textures/entity/'+id},geometry:{default:geo},animations:{...aliases,motion:controller},scripts:{pre_animation:['v.hurt = (v.hp ?? q.health) > q.health; v.hp = q.health;'],animate:['motion']},render_controllers:['controller.render.default'],spawn_egg:{base_color:'#292942',overlay_color:pet?'#81ffdb':'#ff884c'}
 }}})
 const components={
 'minecraft:type_family':{family:[pet?'merge_pet':'monster','mob']},
 'minecraft:health':{value:20,max:20},'minecraft:collision_box':{width:1,height:1.45},
 'minecraft:physics':{},'minecraft:movement':{value:.28},'minecraft:movement.basic':{},
 'minecraft:navigation.walk':{can_path_over_water:true},'minecraft:jump.static':{},
 'minecraft:attack':{damage:pet?4:6},
 'minecraft:behavior.delayed_attack':{priority:3,attack_duration:1,hit_delay_pct:.5,track_target:true,reach_multiplier:1.5,speed_multiplier:1.2},
 'minecraft:behavior.random_stroll':{priority:7,speed_multiplier:.8},
 'minecraft:behavior.look_at_player':{priority:8,look_distance:6}
 }
 const entity={description:{identifier,is_spawnable:true,is_summonable:true,is_experimental:false},components}
 if(pet){
 entity.component_groups={
 'modelling:wild':{'minecraft:tameable':{probability:1,tame_items:['minecraft:redstone'],tame_event:{event:'modelling:tamed',target:'self'}}},
 'modelling:companion':{'minecraft:is_tamed':{},'minecraft:behavior.owner_hurt_by_target':{priority:1},'minecraft:behavior.owner_hurt_target':{priority:2},'minecraft:behavior.follow_owner':{priority:4,speed_multiplier:1.2,start_distance:5,stop_distance:2}}
 }
 entity.events={'minecraft:entity_spawned':{add:{component_groups:['modelling:wild']}},'modelling:tamed':{remove:{component_groups:['modelling:wild']},add:{component_groups:['modelling:companion']}}}
 }else components['minecraft:behavior.nearest_attackable_target']={priority:2,must_see:true,entity_types:[{filters:{test:'is_family',subject:'other',value:'player'},max_dist:16}]}
 // Keep locomotion and target acquisition off until the landing.
 const active={}
 for(const key of Object.keys(components))if(key.startsWith('minecraft:behavior.')||key==='minecraft:movement'){
  active[key]=components[key]
  delete components[key]
 }
 const groups=entity.component_groups??={},events=entity.events??={}
 groups['modelling:emerging']={'minecraft:timer':{time:summonLength,looping:false,time_down_event:{event:'modelling:land',target:'self'}}}
 groups['modelling:active']=active
 events['minecraft:entity_spawned']={add:{component_groups:['modelling:emerging']}}
 events['modelling:land']={remove:{component_groups:['modelling:emerging']},add:{component_groups:pet?['modelling:active','modelling:wild']:['modelling:active']}}
 save('BP/entities/'+key+'.json',{format_version:'1.21.90','minecraft:entity':entity})
}
save('RP/texts/languages.json',['en_US'])
fs.writeFileSync('RP/texts/en_US.lang',['pet','monster'].flatMap(role=>{
 const key='modelling:'+id+'_'+role,label='Octocat '+(role==='pet'?'Companion':'Monster')
 return ['entity.'+key+'.name='+label,'item.spawn_egg.entity.'+key+'.name=Spawn '+label]
}).join('\n')+'\n')
const version=[1,1,0],files={}
for(const p of ['RP','BP']){
 save(p+'/manifest.json',{format_version:2,header:{name:'GitHub Octocat '+p,description:'Branch and merge with a redstone companion',uuid:uuid(p),version,min_engine_version:[1,21,90]},modules:[{type:p==='BP'?'data':'resources',uuid:uuid(p+'module'),version}],...(p==='BP'?{dependencies:[{uuid:uuid('RP'),version}]}:{})})
 save(p+'/pack_icon.png',PNG.sync.write(icon))
 for(const f of fs.readdirSync(p,{recursive:true,withFileTypes:true}))if(f.isFile()){
 const path=f.parentPath.replaceAll('\\','/')+'/'+f.name
 files[path]=fs.readFileSync(path)
 }
}
save(id+'.mcaddon',Buffer.from(zipSync(files)))
