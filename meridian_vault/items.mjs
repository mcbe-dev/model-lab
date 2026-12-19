import {PNG} from 'pngjs'
import {palette,styles,metal,hash,pick} from './blocks.mjs'
// Held props of the vault. Each item is a small Box UV model bound to the
// hand through a grip_root bone, painted with the block styles, plus a 16 px
// inventory icon drawn as a filled mask with a one-pixel outline in a dark
// tone of the item's own hue.
const {ink,robe,gold,bronze,ivory,wax,teal,jade,star}=palette
const outline='1e192e',seal='b74932',sealDark='963b33',sealLight='d85637'
const {hypot,atan2,cos,sin,abs,round,PI}=Math
const x0=v=>round(v+4.5)
export const binding='q.item_slot_to_bone_name(c.item_slot)'
export const items=[]
// grip: the point held in the fist, in model coordinates before the shift.
// hold: [position, rotation] of grip_root per camera.
function item(id,story,options,model,draw){
 const title=id.split('_').map(w=>w[0].toUpperCase()+w.slice(1)).join(' ')
 const cubes=[]
 const [gx,gy,gz]=options.grip
 model(function box(paint,x,y,z,w,h,d,{pitch=0,yaw=0,roll=0}={}){
  cubes.push({paint,origin:[x-gx-w/2,y-gy-h/2,z-gz-d/2],size:[w,h,d],...(pitch||yaw||roll?{rotation:[-pitch,yaw,-roll],pivot:[x-gx,y-gy,z-gz]}:{})})
 })
 const bones=[{name:'grip_root',pivot:[0,0,0],binding},{name:'prop',parent:'grip_root',pivot:[0,0,0],cubes}]
 const hold={first:[[-4,0,-2],[10,-60,-20]],third:[[0,-1,1],[0,0,0]],...options.hold}
 items.push({id,title,story,yaw:.62,pitch:.3,span:22,...options,hold,bones,draw})
}

// Shared item materials on top of the block styles. Sides 0-3 wrap the box,
// side 1 faces north (the front), 4 is the top and 5 the bottom.
Object.assign(styles,{
 brass:f=>metal(gold,3,f),
 cogface:f=>face(f,(px,py,r)=>{
  // Four spokes over dark recessed windows around a jade hub.
  if(r<1)return px<0&&py<0?jade[4]:jade[3]
  if(r<1.6)return px+py<0?bronze[4]:bronze[2]
  if(abs(px)<1||abs(py)<1)return px<0||py<0?gold[4]:gold[3]
  return hash(x0(px),x0(py),83)<.25?bronze[1]:bronze[0]
 }),
 astroface:f=>face(f,(px,py,r)=>{
  // The tympan: a navy sky engraved with the tropic and a few stars.
  if([[-1.5,-.5],[1.5,-2.5],[.5,1.5],[-2.5,1.5]].some(([a,b])=>a===px&&b===py))return star[1]
  if(abs(r-2.3)<.5)return teal[2]
  return hash(x0(px),x0(py),81)<.2?robe[3]:robe[2]
 }),
 tooth(f){
  const {x,y,W,H,side}=f
  if(side===1||side===3)return y===0?gold[4]:y===H-1?gold[2]:x===0?gold[4]:gold[3]
  return side===4?gold[5]:metal(gold,2,f)
 },
 hub(f){
  const {x,y,W,H,side}=f
  if(side===1||side===3){
   if(x===0||y===0)return gold[4]
   if(x===W-1||y===H-1)return gold[1]
   return bronze[2]
  }
  return metal(gold,3,f)
 },
 gem(f){
  const {side}=f
  return side===4?jade[5]:side===1?star[2]:side===5?teal[2]:jade[3]
 },
 roller(f){
  const {x,y,W,H,side}=f
  if(side===0||side===2)return x===y?bronze[3]:x+y===1?wax[4]:wax[2]
  if(side===4)return x===2||x===W-3?seal:hash(x,y,41)<.2?wax[3]:wax[4]
  if(side===5)return x===2||x===W-3?sealDark:hash(x,y,43)<.3?wax[0]:wax[1]
  if(x===2||x===W-3)return y?sealDark:seal
  return y===0?pick(wax,hash(x,side,45)<.25?3:4):pick(wax,hash(x,side,47)<.3?1:2)
 },
 knob(f){
  const {x,y,W,H,side}=f
  if((side===0||side===2)&&W===3&&H===3){
   if(x===1&&y===1)return jade[4]
   return x+y<2?gold[5]:x+y>2?gold[2]:gold[4]
  }
  return metal(gold,3,f)
 },
 chart(f){
  const {x,y,W,H,side}=f
  if(side===1){
   if(x===0||x===W-1)return wax[1]
   if(y===H-1)return wax[2]
   // Two pricked constellations and a brass meridian line across the sheet.
   const stars=[[2,2],[4,1],[6,3],[8,2],[2,5],[4,6],[7,6]]
   if(stars.some(([a,b])=>a===x&&b===y))return (x+y)%3?teal[4]:star[1]
   const joined=[[3,1],[3,2],[5,2],[7,2],[3,5],[3,6],[5,6],[6,6]]
   if(joined.some(([a,b])=>a===x&&b===y))return teal[1]
   if(y===4)return x%2?bronze[3]:bronze[4]
   return pick(wax,4-(hash(x>>1,y,51)<.1?1:0)-(y===0?1:0))
  }
  if(side===3)return pick(wax,2+(hash(x,y,53)<.3?1:0)-(y===H-1?1:0))
  return pick(wax,1+(hash(x,y,side+55)<.4?1:0))
 },
 ribbon(f){
  const {x,y,H,side}=f
  if(side===1)return y===H-1?sealDark:x%2?sealDark:seal
  return y%2?sealDark:seal
 },
 seal(f){
  const {x,y,side}=f
  if(side===1)return x===0&&y===0?sealLight:x===1&&y===1?sealDark:gold[4]
  return side===4?sealLight:sealDark
 },
 crystal(f){
  const {x,y,W,H,side}=f
  if(side===4)return x+y===0?star[3]:jade[4]
  if(side===5)return teal[1]
  // Light falls from the tip: pale glass above, deep teal at the base.
  let t=3-2.4*y/Math.max(1,H-1)+(side===1||side===0?1:0)
  if(x===0)t+=1
  if(x===W-1)t-=1
  if(hash(x,y,side+61)<.12)t-=1
  if(W>1&&x===1&&y<H-2&&(side===1||side===0))return y<2?star[3]:star[1]
  return t>=4.5?jade[5]:t>=3.5?jade[4]:t>=2.5?jade[3]:t>=1.5?teal[5]:t>=.5?teal[3]:teal[1]
 },
 mount(f){
  const {x,y,W,H,side}=f
  if(side<4&&y===1&&x%2===1)return x%4===1?teal[4]:jade[3]
  if(side===4&&(x===0||y===0||x===W-1||y===H-1))return gold[5]
  if(side===4)return (x+y)%3?bronze[2]:bronze[3]
  return metal(gold,3,f)
 },
 claw:f=>f.y===0?gold[5]:metal(gold,4,f),
 glass(f,full){
  const {x,y,W,H,side}=f
  if(side===4)return x===0||y===0||x===W-1||y===H-1?ivory[3]:full?jade[4]:ivory[5]
  if(side===5)return (x+y)%3===0?(full?jade[2]:ivory[3]):full?jade[1]:ivory[2]
  const rim=x===0||x===W-1
  if(full){
   // The lower bulb holds the cordial up to a bright meniscus.
   if(y===0)return x===1?star[3]:ivory[4]
   if(y===1)return rim?teal[4]:jade[4]
   if(x===1&&side%2===1&&y===2)return star[1]
   return rim?teal[3]:y===H-1?jade[2]:jade[3]
  }
  if(y===H-1)return rim?teal[3]:jade[3]
  if(x===1&&y<H-2)return ivory[5]
  return rim?ivory[2]:pick(ivory,3+(hash(x,y,side+71)<.25?1:0))
 },
 neck(f){
  const {x}=f
  return x===0?jade[4]:jade[2]
 },
 cork(f){
  const {x,y,W,side}=f
  if(side===4)return x===y?bronze[5]:bronze[4]
  return y===0?bronze[4]:(x+y)%2?bronze[2]:bronze[3]
 },
 post(f){
  const {y,H,side}=f
  if(side===4||side===5)return gold[4]
  if(y%3===1)return gold[5]
  return side===1||side===0?gold[3]:gold[2]
 },
 rete:f=>f.side===1?(f.y%3===0?gold[5]:gold[4]):metal(gold,3,f),
 point(f){
  return f.side===1?star[2]:f.side===4?jade[5]:jade[3]
 },
 alidade:f=>metal(bronze,3,f)
})

// Eight tangent bars. Every other bar is one unit deeper, so the corners
// where neighbours overlap never share a face plane.
// A hand-drawn 16 px sprite: one character per pixel, '.' is empty and 'o' is ink.
function sprite(rows,colors){
 if(rows.length!==16||rows.some(r=>r.length!==16))throw Error('Sprites are 16 by 16')
 return (x,y)=>{const c=rows[y][x];return c==='.'?null:c==='o'?outline:colors[c]}
}
// A round brass face as three stacked boxes (10x4, 8x8, 4x10) with visible
// stepped corners. Every box paints from the shared centre, so the overlaps
// carry the same texels.
const disc=(box,paint,cx,cy,z=0)=>{
 for(const [w,h] of [[10,4],[8,8],[4,10]])box(paint,cx,cy,z,w,h,2)
}
const within=(px,py)=>{
 const ax=abs(px)+.5,ay=abs(py)+.5
 return ax<=5&&ay<=2||ax<=4&&ay<=4||ax<=2&&ay<=5
}
// Rim shading for a disc face: lit upper-left edge, dark lower-right edge.
function face(f,inner){
 const {x,y,W,H,side}=f
 if(side!==1&&side!==3)return metal(gold,2,f)
 const px=x-(W-1)/2,py=y-(H-1)/2,r=hypot(px,py)
 if(!within(px,py-1)||!within(px-1,py))return px+py<-4?gold[5]:gold[4]
 if(!within(px,py+1)||!within(px+1,py))return gold[2]
 // Brushed brass: scattered darker and brighter 1-2 texel marks on the rim.
 if(r>=3.4)return pick(gold,3+(hash(x,y,side+90)<.22?-1:hash(x,y,side+91)<.12?1:0))
 return inner(px,py,r)
}

item('brass_cog','A spare escapement wheel from the vault clocks. Crabs trade them like coins.',{
 ink:gold[0],kind:'material',category:'items',stack:64,grip:[0,1.4,0],span:20,center:6.8,yaw:.4,
 hold:{first:[[-3,1,-2],[0,-35,-15]],third:[[0,-1,1],[0,0,0]]},
 shape:'a stepped brass disc with eight teeth, four spokes over recessed windows and a jade hub stone',
 pose:'pinched upright by its lowest tooth, with the rim facing forward'
},box=>{
 const c=7.8
 disc(box,'cogface',0,c)
 // Each tooth is rooted one unit deep in the rim so the diagonal teeth do not float off the stepped corners.
 for(let k=0;k<8;k++){const r=k%2?5.4:5.3;box('tooth',r*cos(k*PI/4),c+r*sin(k*PI/4),0,2,3,1,{roll:k*45-90})}
 box('hub',0,c,-1.5,2,2,1)
 box('gem',0,c,-2.3,1,1,1,{roll:45})
 // The arbor: a boss on the back face and the pivot pin through the wheel.
 box('hub',0,c,1.5,3,3,1)
 box('brass',0,c,2.5,1,1,1)
},(x,y)=>{
 // Eight teeth around an octagonal rim, dark windows, crossed spokes and the jade hub.
 const mask=['......####......','..##..####..##..','.####.####.####.','.##############.','..############..','..############..','################','################',
  '################','################','..############..','..############..','.##############.','.####.####.####.','..##..####..##..','......####......']
 if(mask[y][x]!=='#')return null
 const dx=x-7.5,dy=y-7.5,X=abs(dx),Y=abs(dy),lit=dx+dy<0
 if(Math.max(X,Y)<1)return lit?jade[4]:jade[3]
 if(Math.max(X,Y)<2&&X+Y<3)return lit?gold[4]:gold[2]
 if(Math.max(X,Y)<4&&X+Y<6)return abs(X-Y)<1.1?(lit?bronze[5]:bronze[4]):ink[1]
 if(Math.max(X,Y)<5&&X+Y<7)return lit?gold[3]:gold[2]
 return lit?(dx+dy<-6?gold[5]:gold[4]):dx+dy>6?gold[2]:gold[3]
})

item('star_chart_vellum','A sheet of vellum pricked with the positions of the summer stars. Scribes copy it into new ledgers.',{
 ink:bronze[0],kind:'material',category:'items',stack:64,grip:[0,11,0],span:21,center:-4.6,yaw:.45,
 hold:{first:[[-4,2,-3],[0,-35,0]],third:[[0,-1,1],[0,0,0]]},
 shape:'a hanging vellum chart between two rollers with brass finials, tied with a red ribbon and wax seal',
 pose:'held by the top roller, so the chart hangs below the hand'
},box=>{
 box('roller',0,11,0,12,2,2)
 for(const s of [-1,1])box('knob',s*6.5,11,0,1,3,3)
 box('chart',0,6,0,10,8,1)
 box('roller',0,1.5,0,10,2,2)
 for(const s of [-1,1])box('knob',s*5.5,1.5,0,1,3,3)
 box('ribbon',3,8,-.9,1,4,1)
 box('seal',3,5.6,-1.2,2,2,1)
 // The ribbon tails hang below the seal.
 for(const s of [-1,1])box('ribbon',3+s*.5,3.6,-.9,1,2,1,{roll:s*12})
},(x,y)=>{
 if(y===2||y===13){
  if(x===0||x===15)return y===2?gold[4]:gold[3]
  if(x<1||x>14)return null
  return x===5?seal:y===2?wax[4]:wax[2]
 }
 if((y===1||y===3||y===12||y===14)&&(x===0||x===15))return gold[2]
 if(y<1||y>14||x<2||x>13)return null
 if(y===1||y===3||y===12||y===14)return x>=2&&x<=13?(y<4?wax[y===1?4:1]:wax[y===12?3:1]):null
 if(x===10&&y>=4&&y<=8)return y===8?gold[4]:seal
 if(x>=9&&x<=11&&y===9)return sealDark
 const stars=[[4,5],[6,4],[8,6],[12,5],[4,10],[7,10]]
 if(stars.some(([a,b])=>a===x&&b===y))return teal[4]
 if([[5,5],[5,4],[7,5],[4,9],[5,10],[6,10]].some(([a,b])=>a===x&&b===y))return teal[1]
 if(y===8)return bronze[3]
 return x===13?wax[2]:(x*3+y)%11===0?wax[3]:wax[4]
})

item('starglass_shard','A splinter of the lens that focuses the blue fire. It stays cool and faintly bright.',{
 ink:teal[0],kind:'material',category:'items',stack:64,grip:[0,1,0],span:20,center:7,
 hold:{first:[[-4,0,-2],[10,-60,-20]],third:[[0,-1,1],[0,0,0]]},
 shape:'a cluster of three starglass crystals rising from a brass claw mount',
 pose:'gripped by the brass mount with the crystals pointing up'
},box=>{
 box('mount',0,1,0,5,2,5)
 box('brass',0,2.5,0,4,1,4)
 for(const [sx,sz] of [[-1,-1],[1,-1],[1,1],[-1,1]])box('claw',sx*1.6,4,sz*1.6,1,3,1,{roll:-sx*12,pitch:-sz*12})
 box('crystal',0,6.5,0,3,7,3,{yaw:45})
 box('crystal',0,10.9,0,2,3,2,{yaw:45})
 box('crystal',0,12.9,0,1,2,1,{yaw:45})
 box('crystal',-2.1,5.4,.3,2,5,2,{yaw:45,roll:26})
 box('crystal',2.1,4.8,-.4,2,4,2,{yaw:45,roll:-30,pitch:-10})
 // Two chips that broke off with the shard still sit in the claw.
 box('crystal',-1.2,4,-2.2,2,3,2,{yaw:45,pitch:24,roll:10})
 box('crystal',1.3,3.6,2,1,2,1,{yaw:45,pitch:-26})
},sprite([
 '.......oo.......',
 '......oSAo......',
 '......oSBo......',
 '.....oSABCo.....',
 '.oo..oSABCo.....',
 '.oAo.oSABCo..oo.',
 '.oSAooSABCo.oBo.',
 '..oSAoSABCooBCo.',
 '..oSABoABCoBCDo.',
 '...oABoABCoCDo..',
 '...oBCoABCoDEo..',
 '....oCoBCDoEo...',
 '..oooooooooooo..',
 '..oMNMNMNMNMNo..',
 '..oKKKKKKKKKKo..',
 '..oooooooooooo..'
],{S:star[2],A:jade[4],B:jade[3],C:jade[2],D:teal[3],E:teal[2],M:gold[4],N:teal[4],K:gold[2]}))

item('hourglass_cordial','A phial of the tea the custodians pour at the turning of the year. It tastes of cold brass and mint.',{
 ink:gold[0],kind:'drink',category:'equipment',stack:16,grip:[0,5.6,0],span:19,center:1.6,
 hold:{first:[[-4,0,-2],[0,-45,-10]],third:[[0,-1,1],[0,0,0]]},
 shape:'an hourglass phial in a four-post brass cradle, mint cordial settled in the lower bulb, corked and beaded',
 pose:'held upright around its narrow waist'
},box=>{
 box('plinth',0,.5,0,8,1,8)
 box('plinth',0,10.5,0,8,1,8)
 for(const sx of [-1,1])for(const sz of [-1,1])box('post',sx*3,5.5,sz*3,1,9,1)
 box('glass:1',0,2.8,0,4,4,4)
 box('neck',0,5.5,0,2,2,2)
 box('glass:0',0,8.2,0,4,4,4)
 box('cork',0,11.9,0,2,2,2)
 box('gem',0,13.3,0,1,1,1)
},sprite([
 '......oooo......',
 '......ojjo......',
 '.....occcco.....',
 '.oooooooooooooo.',
 '.oGGGGGGGGGGGGo.',
 '..oPdIiiiisdPo..',
 '..oPddIiisddPo..',
 '..oPdddLLdddPo..',
 '..oPddLLLLddPo..',
 '..oPdtlllllmPo..',
 '..oPdlllllmdPo..',
 '..oPdmmmmmmdPo..',
 '.oggggggggggggo.',
 '.oooooooooooooo.',
 '................',
 '................'
],{j:jade[4],c:bronze[3],G:gold[4],g:gold[2],P:gold[3],d:robe[1],I:ivory[5],i:ivory[4],s:ivory[3],L:jade[4],l:jade[3],m:jade[2],t:star[2]}))

item('pocket_astrolabe','A brass astrolabe on a suspension ring. Hold it up to find true north and the hour of the vault.',{
 ink:gold[0],kind:'trinket',category:'equipment',stack:1,hand:true,grip:[0,15,0],span:19,center:-8.2,yaw:.4,
 hold:{first:[[-4,2,-3],[0,-35,0]],third:[[0,-1,1],[0,0,0]]},
 shape:'a brass astrolabe with a navy tympan, an open rete with a jade star pointer, an alidade on the back and a suspension ring',
 pose:'hung from its suspension ring below the fist, face forward'
},box=>{
 const c=6
 disc(box,'astroface',0,c)
 // The rete: one pointer bar with a jade star at its tip, pinned at the hub.
 box('rete',0,c,-1.5,1,6,1,{roll:-35})
 box('point',1.75,c+2.5,-1.9,1,1,1,{roll:45})
 box('hub',0,c,-1.7,2,2,1,{roll:45})
 box('gem',0,c,-2.5,1,1,1,{roll:45})
 box('alidade',0,c,1.5,1,8,1,{roll:-20})
 // The throne and an open suspension ring.
 box('brass',0,c+5.6,0,4,2,2)
 box('brass',0,c+9,0,2,1,1)
 for(const s of [-1,1])box('brass',s*1.5,c+7.5,0,1,4,1)
},(x,y)=>{
 if(y<=4){
  // The suspension ring and throne above the disc.
  if(y===0)return x>=6&&x<=9?gold[4]:null
  if(y<=2)return x===6||x===9?gold[3]:null
  return x>=6&&x<=9?(x<8?gold[4]:gold[2]):null
 }
 const dx=x-7.5,dy=y-10,r=hypot(dx,dy)
 if(r>5.6)return null
 if(r>4.6)return dx+dy<0?gold[5]:gold[2]
 if(r>3.9)return gold[1]
 if(r<1)return jade[4]
 // The rete: a bright bar to the upper right and a jade pointer star.
 if(abs(dx+dy)<.8)return gold[4]
 if(x===10&&y===7||x===5&&y===9)return star[2]
 if(abs(r-2.6)<.5)return teal[2]
 return (x*5+y)%7===0?robe[3]:robe[2]
})

// The closed outline is a dark tone of the item's own hue, not a shared ink.
export function icon({draw,ink:line=outline}){
 const im=new PNG({width:16,height:16}),fill=[]
 for(let y=0;y<16;y++)for(let x=0;x<16;x++)fill.push(draw(x,y))
 const at=(x,y)=>x>=0&&y>=0&&x<16&&y<16?fill[y*16+x]:null
 for(let y=0;y<16;y++)for(let x=0;x<16;x++){
  const hex=at(x,y)
  if(!hex)continue
  const edge=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>!at(x+a,y+b))
  im.data.writeUInt32BE(parseInt((edge||hex===outline?line:hex)+'ff',16),4*(y*16+x))
 }
 return im
}

// The hold pose turns and moves grip_root, branching on the camera.
export function holdClip({id,hold}){
 const pick=i=>hold.first[i].map((v,k)=>'c.is_first_person ? '+v+' : '+hold.third[i][k])
 return {['animation.modelling.'+id+'.hold']:{loop:true,bones:{grip_root:{position:pick(0),rotation:pick(1)}}}}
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
 files['RP/attachables/'+p.id+'.json']={format_version:'1.10.0','minecraft:attachable':{description:{
  identifier:ns,
  materials:{default:'entity_alphatest',enchanted:'entity_alphatest_glint'},
  textures:{default:'textures/entity/'+p.id,enchanted:'textures/misc/enchanted_item_glint'},
  geometry:{default:'geometry.modelling.'+p.id},
  render_controllers:['controller.render.item_default'],
  animations:{hold:'animation.modelling.'+p.id+'.hold'},
  scripts:{animate:['hold']}
 }}}
 files['RP/animations/'+p.id+'.animation.json']={format_version:'1.10.0',animations:holdClip(p)}
}
