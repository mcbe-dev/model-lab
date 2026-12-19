import {PNG} from 'pngjs'
import {palette} from './blocks.mjs'
// Inventory items drawn on a 16 px grid. Each icon is a filled mask with
// per-pixel shading, then a one-pixel ink outline on the silhouette edge.
const {ink,gold,bronze,ivory,wax,teal,jade,star}=palette
const outline='1e192e'
export const items=[]
function item(id,story,options,draw){
 const title=id.split('_').map(w=>w[0].toUpperCase()+w.slice(1)).join(' ')
 items.push({id,title,story,...options,draw})
}
const {hypot,atan2,cos,sin,abs,round}=Math

item('brass_cog','A spare escapement wheel from the vault clocks. Crabs trade them like coins.',{kind:'material',category:'items',stack:64},(x,y)=>{
 const dx=x-7.5,dy=y-7.5,r=hypot(dx,dy),a=atan2(dy,dx)
 let reach=4.3
 for(let k=0;k<8;k++){
  const c=cos(k*Math.PI/4),n=sin(k*Math.PI/4),along=dx*c+dy*n,across=abs(dy*c-dx*n)
  if(along>3&&along<7.6&&across<1.6)reach=7.6
 }
 if(r>reach)return null
 if(r<1.2)return jade[3]
 if(r<2.3)return bronze[2]
 const lit=dx+dy<-1
 return r>reach-1?(lit?gold[5]:gold[2]):lit?gold[4]:dx+dy>2?gold[2]:gold[3]
})
item('star_chart_vellum','A sheet of vellum pricked with the positions of the summer stars. Scribes copy it into new ledgers.',{kind:'material',category:'items',stack:64},(x,y)=>{
 if((y===2||y===13)&&x>=1&&x<=14)return x===1||x===14?gold[3]:x<5?bronze[4]:bronze[2]
 if(y===1||y===14)return x>=2&&x<=13?(x<6?bronze[3]:bronze[1]):null
 if(y<3||y>12||x<2||x>13)return null
 const stars=[[4,5],[7,4],[10,6],[12,9],[5,10],[8,8]]
 if(stars.some(([a,b])=>a===x&&b===y))return teal[3]
 if([[5,5],[6,4],[8,5],[9,5],[11,7],[11,8],[6,9],[7,9]].some(([a,b])=>a===x&&b===y))return teal[5]
 return y===3?wax[5]:x===13?wax[1]:(x+y)%7===0?wax[2]:wax[3]
})
item('starglass_shard','A splinter of the lens that focuses the blue fire. It stays cool and faintly bright.',{kind:'material',category:'items',stack:64},(x,y)=>{
 // A slanted rhombus from the lower left to the upper right.
 const u=(x-y)/2,v=(x+y-15)/2
 const along=(x+(15-y))/2-7.5,across=(x-(15-y))/2
 if(abs(across)+abs(along)*.42>2.6)return null
 if(across<-.8)return along<-2?jade[2]:jade[4]
 if(across>1)return teal[2]
 if(abs(across)<.6&&along>1)return star[3]
 return u+v>0?jade[3]:jade[2]
})
item('hourglass_cordial','A phial of the tea the custodians pour at the turning of the year. It tastes of cold brass and mint.',{kind:'drink',category:'equipment',stack:16},(x,y)=>{
 if(y<=2)return x>=6&&x<=9?(x===6?bronze[4]:bronze[2]):null
 if(y<=5)return x>=6&&x<=9?(y===5?gold[3]:x===6?ivory[5]:ivory[3]):null
 const r=hypot(x-7.5,y-10)
 if(r>5.2)return null
 if(r>4.3)return y<9?ivory[4]:ivory[2]
 if(y<8)return x<7?ivory[5]:ivory[3]
 if(x===5&&y<11)return star[1]
 return y===8?jade[4]:y>12?teal[3]:jade[3]
})
item('pocket_astrolabe','A brass astrolabe on a chain. Hold it up to find true north and the hour of the vault.',{kind:'trinket',category:'equipment',stack:1,hand:true},(x,y)=>{
 if(y<=2)return (x===7||x===8)&&y===0||(x===6||x===9)&&y>0?gold[3]:null
 const dx=x-7.5,dy=y-9,r=hypot(dx,dy)
 if(r>6.4)return null
 if(r>5.3)return dx+dy<0?gold[5]:gold[2]
 if(r>4.6)return bronze[1]
 // The rete: a pointer to the upper right and a bright star at the hub.
 if(abs(dx-dy*-1)<.8&&dx>0&&dy<0)return gold[4]
 if(r<1.1)return star[3]
 if(abs(r-3.2)<.5)return round(atan2(dy,dx)*4/Math.PI)%2?teal[4]:teal[2]
 return (x+y)%5===0?ink[3]:ink[2]
})

export function icon({draw}){
 const im=new PNG({width:16,height:16}),fill=[]
 for(let y=0;y<16;y++)for(let x=0;x<16;x++)fill.push(draw(x,y))
 const at=(x,y)=>x>=0&&y>=0&&x<16&&y<16?fill[y*16+x]:null
 for(let y=0;y<16;y++)for(let x=0;x<16;x++){
  const hex=at(x,y)
  if(!hex)continue
  const edge=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>!at(x+a,y+b))
  im.data.writeUInt32BE(parseInt((edge?outline:hex)+'ff',16),4*(y*16+x))
 }
 return im
}

export function itemFiles(p,files){
 const ns='modelling:'+p.id
 const components={
  'minecraft:icon':'modelling_'+p.id,
  'minecraft:display_name':{value:'item.'+ns+'.name'},
  'minecraft:max_stack_size':p.stack
 }
 if(p.hand)components['minecraft:hand_equipped']=true
 if(p.kind==='drink')Object.assign(components,{
  'minecraft:food':{nutrition:4,saturation_modifier:.6,can_always_eat:true},
  'minecraft:use_animation':'drink',
  'minecraft:use_modifiers':{use_duration:1.6,movement_modifier:.35}
 })
 files['BP/items/'+p.id+'.json']={format_version:'1.21.90','minecraft:item':{description:{identifier:ns,menu_category:{category:p.category}},components}}
 files['RP/textures/items/'+p.id+'.png']=PNG.sync.write(icon(p))
}
