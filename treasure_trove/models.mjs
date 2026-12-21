// Twelve reward chests. Eight follow the other collections and four are
// standalone treasure designs. Every chest shares one hinge, loot and topper rig.
export const products=[]
let p,b
const sides=[-1,1],rad=Math.PI/180
const title=id=>id.split('_').map(s=>s[0].toUpperCase()+s.slice(1)).join(' ')
function joint(name,pivot,parent='root',kind=null,extra={}){
 b={name,pivot,cubes:[],...(parent?{parent}:{})}
 p.bones.push(b)
 if(kind)p.joints[name]={kind,...extra}
}
function use(name){b=p.bones.find(v=>v.name===name)}
// Centered box. Angles turn about the box center.
function box(paint,x,y,z,w,h,d,rz=0,rx=0,ry=0,extra={}){
 b.cubes.push({paint,origin:[x-w/2,y-h/2,z-d/2],size:[w,h,d],...extra,...(rz||rx||ry?{pivot:[x,y,z],rotation:[-rx,ry,-rz]}:{})})
}
function gem(m,x,y,z,s,turn=0){
 box(m,x,y,z,s,s,s-1,45,0,turn)
 box(m,x,y,z,s-1,s,s,0,45,turn)
}
function shard(m,x,y,z,w,h,lean=0,tilt=0,turn=0){
 box(m,x,y,z,w,h,w,lean,tilt,turn)
 const a=lean*rad,c=tilt*rad,r=h/2+1
 box(m,x-Math.sin(a)*r,y+Math.cos(a)*Math.cos(c)*r,z+Math.sin(c)*r,Math.max(1,w-1),2,Math.max(1,w-1),lean,tilt,turn+45)
}
function coin(m,x,y,z,turn=0){box(m,x,y,z,3,1,3,0,0,turn)}
function heart(m,x,y,z,s,depth=2){
 box(m,x,y,z,s,s,depth,45)
 for(const t of sides)box(m,x+t*s*.36,y+s*.38,z,s-1,s-1,depth,45)
}
function wing(name,s,x,y,z,parent,m='feather',size=1){
 joint(name,[x,y,z],parent,'wing',{side:s,floating:parent==='topper'})
 for(let i=0;i<3;i++){
  const len=Math.round((7-i)*size),ang=s*(18+i*24)
  box(i===2?p.pal.trim:m,x+s*Math.cos((ang)*rad)*len/2,y+Math.sin(ang*s*rad)*len/2+i*.4,z+i*.5,len,2,1,ang)
 }
}
// The shared chest: feet, banded body, hinged lid and a lock plate.
function start(id,theme,story,pal,{lid='barrel',hue='#c9a23a',spot='#fff0a0',yaw=.55,pitch=.3}={}){
 p={id,title:title(id),theme,story,pal,span:46,center:16,lidStyle:lid,collision:{width:1,height:1},color:hue,spot,yaw,pitch,mob:true,bones:[],joints:{}}
 products.push(p)
 joint('root',[0,0,0],null)
 joint('body',[0,0,0])
 // Body: 16 wide, 7 high and 11 deep, standing on four 2-unit feet.
 for(const x of sides)for(const z of sides)box(pal.trim,x*7,1,z*4.5,3,2,3)
 box(pal.shell,0,5.5,0,16,7,11,0,0,0,{top:pal.dark})
 box(pal.trim,0,2.5,0,17,1,12)
 // The rim is a ring so the open chest shows its lining.
 for(const z of sides)box(pal.band,0,8.5,z*6,17,1,1)
 for(const x of sides)box(pal.band,x*8.5,8.5,0,1,1,11)
 for(const x of sides)for(const z of sides)box(pal.trim,x*8,5.5,z*5.5,1,5,1)
 box(pal.trim,0,6,-6,4,4,1)
 box(pal.dark,0,5.5,-6.5,1,2,1)
 for(const x of sides)box(pal.trim,x*8.5,6,0,1,2,4)
 joint('lid',[0,9,5.5],'body','lid')
 box(pal.shell,0,10.5,0,16,3,11)
 if(lid==='barrel'){
  box(pal.shell,0,13,0,16,2,9)
  box(pal.shell,0,14.5,0,16,1,6)
  for(const x of sides){
   box(pal.band,x*5,10.5,0,2,3,12)
   box(pal.band,x*5,13,0,2,2,10)
   box(pal.band,x*5,14.5,0,2,1,7)
  }
 }else if(lid==='peak'){
  box(pal.shell,0,13,0,14,2,9)
  box(pal.band,0,14.5,0,10,1,5)
  for(const z of sides)box(pal.trim,0,12.5,z*5.5,18,1,2)
  for(const x of sides)box(pal.trim,x*8.5,12,0,2,2,13)
 }else{
  box(pal.shell,0,12.5,0,14,1,9)
  for(const z of sides)box(pal.band,0,12.5,z*5,16,1,1)
  for(const x of sides)box(pal.band,x*7.5,12.5,0,1,1,9)
 }
 for(const x of sides)for(const z of sides)box(pal.trim,x*7.5,10.5,z*5,2,3,2)
 box(pal.trim,0,10,-6,3,3,1)
 joint('loot',[0,5.5,0],'body','loot')
}
function topper(y=21){
 joint('topper',[0,y,0],'root','topper')
}
// Spinning children keep their own pivot so they turn in place.
function spinner(name,pivot,parent,axis,turns){
 joint(name,pivot,parent,'spin',{axis,turns})
}

start('tidelock_coffer','brinebound','A barnacled coffer from the drowned gate. The porthole lock flashes lemon light, the clam opens on its pearl and coral spills out with the coins.',
 {shell:'reef',trim:'bronze',band:'bronze',dark:'abyss'},{hue:'#287977',spot:'#f7fa37'})
use('body')
for(const [x,y] of [[-5,4],[5,7.5],[4,3.5],[-4,7.5]])box('pearl',x,y,-5.8,1,1,1)
box('bronze',0,6,-6.3,5,5,1)
box('lemon',0,6,-6.7,3,3,1)
use('lid')
for(const [x,z] of [[-2,-1],[2,1],[-7,2]])box('pearl',x,x<-6?12.3:15.3,z,2,1,2)
topper()
box('pearl',0,21,0,4,4,4)
box('pearl',0,21,0,5,3,3)
joint('clam_top',[0,20,2],'topper','petal',{open:[-55,0,0]})
box('rose',0,22,0.5,7,2,5)
box('rose',0,23.4,1,5,1,4)
use('topper')
box('rose',0,18.8,0.5,7,2,5)
box('rose',0,17.6,1,5,1,4)
use('loot')
shard('rose',-4,5,2,2,5,-14,8)
box('pearl',-1,6,1,3,3,3)
box('pearl',3,5.5,2,2,2,2)
for(const [x,z,t] of [[-2,-2,10],[2,-2,30],[0,0,60],[-4,-1,0],[4,-2,45]])coin('gold',x,8.5,z,t)
box('pearl',2,7,-1,2,2,2)

start('astral_reliquary','meridian_vault','A brass reliquary from the celestial archive. An orrery turns above the lid and blue starlight rises from the vault when the clock face unlocks.',
 {shell:'navy',trim:'brass',band:'brass',dark:'abyss'},{hue:'#2b3f86',spot:'#7cd7ff'})
use('body')
for(let i=0;i<8;i++){
 const a=i*45*rad
 box('brass',3.2*Math.sin(a),7+3.2*Math.cos(a),-5.6,1,2,1,-i*45)
}
box('azure',0,6,-6.6,3,3,1)
box('brass',0,6,-7,1,3,1,-35)
use('lid')
for(const x of [-6,6])box('azure',x,13,-4.8,1,1,1)
topper()
box('azure',0,21,0,4,4,4)
box('azure',0,21,0,5,3,3)
box('azure',0,21,0,3,5,3)
spinner('ring_a',[0,21,0],'topper','y',1)
for(let i=0;i<8;i++){const a=i*45*rad;box('brass',7*Math.sin(a),21,7*Math.cos(a),3,1,1,0,0,i*45+90)}
spinner('ring_b',[0,21,0],'topper','x',1)
for(let i=0;i<8;i++){const a=i*45*rad;box('brass',0,21+5.5*Math.sin(a),5.5*Math.cos(a),1,2,1,0,-i*45)}
box('azure',0,21+5.5,0,2,2,2)
use('loot')
gem('azure',0,6,0,4)
for(const [x,y,z] of [[-4,5,-2],[4,5.5,1],[-2,7.5,3],[3,7.5,-3]])gem('azure',x,y,z,2)
for(const s of sides)box('vellum',s*5.5,4.5,2*s,6,2,2,0,0,s*30)

start('rift_casket','void_hollow','An obsidian casket that fell with the star. The lid watches through a violet eye, curved horns hold the seal and singing crystals burst out when it wakes.',
 {shell:'obsidian',trim:'bone',band:'violet',dark:'abyss'},{lid:'flat',hue:'#2a1838',spot:'#c86bff'})
use('body')
box('bone',0,6,-6.3,5,3,1)
box('violet',0,6,-6.7,3,3,1)
box('abyss',0,6,-7.1,1,2,1)
for(const x of sides)box('violet',x*4.5,4.5,-5.8,1,3,1)
use('lid')
for(const s of sides){
 box('bone',s*9,12,-1,2,4,2,s*20)
 box('bone',s*10,15,-1,2,4,2,s*5)
 box('bone',s*10,18,-1,1,3,1,-s*20)
}
for(const [x,z,l] of [[-3,1,-12],[3,-1,14],[0,2,0]])shard('violet',x,14,z,2,3,l,-6)
topper(22)
gem('violet',0,22,0,5)
spinner('ring_a',[0,22,0],'topper','y',1)
for(let i=0;i<4;i++){const a=i*90*rad;shard('violet',6*Math.sin(a),22,6*Math.cos(a),1,3,0,0,i*90)}
use('loot')
shard('violet',0,5,0,3,5)
shard('violet',-4,4.5,0,2,5,-38,4)
shard('violet',4,4.5,0,2,5,38,-4)
shard('violet',-1,4.5,-3,2,4,-10,-34)
shard('violet',1.5,4.5,3,2,4,8,34)
for(const [x,z] of [[-5,-3],[5,3]])box('bone',x,4,z,2,2,2,0,0,30)

start('lotus_jewel_box','moonglaze_court','A porcelain jewel box from the moonlit garden. Cobalt glaze bands it in gold, and the lotus on top unfolds around a moon pearl as the box opens.',
 {shell:'porcelain',trim:'gold',band:'glaze',dark:'glaze'},{hue:'#e9eef8',spot:'#bfe9ff'})
use('body')
for(const x of [-4.5,4.5])box('glaze',x,6,-5.8,2,4,1)
box('glaze',0,6,-6.3,5,5,1)
box('moon',0,6,-6.7,2,2,1)
use('lid')
for(const x of [-6,0,6])box('glaze',x,13,-4.8,2,1,1)
topper(20)
box('moon',0,21,0,4,4,4)
box('moon',0,21,0,3,5,3)
for(let i=0;i<6;i++){
 const a=i*60
 joint('petal'+i,[2*Math.sin(a*rad),19,2*Math.cos(a*rad)],'topper','petal',{open:[38*Math.cos(a*rad),0,-38*Math.sin(a*rad)]})
 box(i%2?'porcelain':'blossom',3*Math.sin(a*rad),21.5,3*Math.cos(a*rad),3,5,1,0,0,a)
}
use('topper')
box('jade',0,18.5,0,7,1,7)
use('loot')
box('moon',0,6,0,4,4,4)
box('moon',0,6,0,5,3,3)
for(const [x,z] of [[-4,-2],[4,2],[-4,3],[4,-3]])gem('jade',x,5.5,z,3)
for(const [x,z] of [[-2,2],[2,-2]])box('blossom',x,8.5,z,2,2,2)

start('forge_strongbox','cinder_foundry','A riveted strongbox from the foundry that never closed. Ember seams glow along the iron and stacked gold ingots slide out beneath a caged furnace core.',
 {shell:'iron',trim:'copper',band:'iron',dark:'soot'},{lid:'flat',hue:'#4a3c3a',spot:'#ff8a2a'})
use('body')
for(const x of sides)for(const y of [4,8])box('copper',x*5,y,-5.8,1,1,1)
box('ember',0,5,-5.8,10,1,1)
box('iron',0,7,-6.2,5,5,1)
box('ember',0,6,-6.6,1,3,1)
use('lid')
box('ember',0,12.5,-4.8,10,1,1)
for(const x of sides)box('copper',x*5.5,13.5,2,2,1,2)
topper(21)
box('ember',0,21,0,3,4,3)
box('lemon',0,21,0,2,2,2,0,0,0,{inflate:.6})
spinner('ring_a',[0,21,0],'topper','y',1)
for(let i=0;i<4;i++){const a=i*90*rad;box('iron',3.5*Math.sin(a),21,3.5*Math.cos(a),1,7,1)}
box('copper',0,24.5,0,7,1,7)
box('copper',0,17.5,0,7,1,7)
use('loot')
for(const [x,y,z,t] of [[-3,3.5,-2,0],[3,3.5,-2,0],[0,3.5,2,0],[-1.5,5.5,0,15],[1.5,5.5,0,-10],[0,7.5,0,40]])box('gold',x,y,z,5,2,3,0,0,t)

start('glacier_chest','aurora_caravan','A pine supply chest from the glacier camp. Frost-steel bands hold a snow cap, an aurora star spins overhead and ice crystals rise around a green aurora gem.',
 {shell:'pine',trim:'frost',band:'frost',dark:'abyss'},{hue:'#5a3b2a',spot:'#6fffd2'})
use('body')
box('frost',0,6,-6.3,5,5,1)
box('aurora',0,6,-6.7,2,2,1)
for(const x of [-5,5])box('ice',x,8,-5.8,1,2,1)
use('lid')
box('snow',0,15.3,0,15,1,6)
box('snow',-3,14.3,-3.8,6,1,2)
box('snow',4,14.3,3.8,5,1,2)
topper(21)
box('aurora',0,21,0,3,3,3)
spinner('ring_a',[0,21,0],'topper','z',1)
for(let i=0;i<4;i++)box('ice',0,21,0,9,1,1,i*45)
use('loot')
gem('aurora',0,6,0,4)
for(const [x,z,l,t] of [[-4,-1,-20,5],[4,1,20,-5],[-2,3,-8,20],[2,-3,8,-20]])shard('ice',x,5,z,2,5,l,t)

start('lacquer_treasure_box','bamboo_teahouse','A red lacquer box from the mountain teahouse. Gold eaves and jade studs frame the lid, the knot tassel sways and jade coins rise with gold ingots.',
 {shell:'lacquer',trim:'gold',band:'jade',dark:'soot'},{lid:'peak',hue:'#b5232a',spot:'#7fe0a0'})
use('body')
box('gold',0,6,-6.3,5,5,1)
box('gemjade',0,6,-6.7,3,3,1)
box('lacquer',0,6,-7.1,1,1,1)
for(const x of [-4.5,4.5])box('gemjade',x,6,-5.8,1,1,1)
use('lid')
for(const x of sides)box('gemjade',x*3,14.5,-2.8,1,1,1)
topper(22)
gem('lacquer',0,23,0,4)
box('gold',0,23,0,2,2,5)
joint('tassel',[0,21,0],'topper','sway')
box('gold',0,20,0,2,2,2)
box('lacquer',0,17.5,0,2,4,2)
box('gold',0,15.2,0,3,1,3)
use('loot')
for(const [x,z] of [[-3.5,-1],[3.5,1]])box('gold',x,4,z,5,2,3)
for(const s of sides)box('gold',s*3.5,5.5,s,3,1,3)
for(const [x,y,z,t] of [[0,6,-2,0],[-2,7.5,2,30],[2,8.5,0,60]])box('gemjade',x,y,z,4,1,4,0,0,t)

start('airmail_strongbox','stormpost_quay','A postal strongbox for sky couriers. Airmail stripes run around the lid, feathered wings beat at its sides, a propeller beacon spins up and letters fly out around a bottled bolt.',
 {shell:'postal',trim:'brass',band:'signal',dark:'abyss'},{hue:'#244a8a',spot:'#ffe85a'})
use('body')
for(const x of [-5,-2,1,4])box(x%2?'signal':'paper',x,5,-5.8,2,1,1)
box('brass',0,6,-6.3,5,5,1)
box('lemon',0,6,-6.7,1,3,1,-25)
for(const s of sides)wing('wing_'+(s<0?'left':'right'),s,s*8.5,6,2,'body')
use('lid')
for(const x of [-6,-2,2,6])box(x%4?'paper':'signal',x,13,-4.8,2,1,1)
topper(21)
box('brass',0,21,0,3,4,3)
box('lemon',0,21,-1.8,1,2,1)
spinner('blade',[0,23.5,0],'topper','y',2)
box('brass',0,23.5,0,2,1,2)
for(const s of sides)box('paper',s*3.5,23.5,0,5,1,2,0,s*14)
use('loot')
for(const [x,y,z,t] of [[-3,5,-1,10],[3,5.5,1,-20],[0,7,2,35],[-2,8,-2,-40]])box('paper',x,y,z,4,1,3,0,0,t)
box('lemon',0,5,0,2,5,2,-20)
box('lemon',1,8,0,2,3,2,25)

start('geode_chest','treasure_trove','A slate chest that cannot hold its crystals. Amethyst spears already split the lid, and the whole geode erupts when the gold lock turns.',
 {shell:'slate',trim:'gold',band:'gold',dark:'abyss'},{hue:'#2e3246',spot:'#c79bff'})
use('body')
gem('amethyst',0,6,-6.9,2)
use('lid')
for(const [x,z,l,t,h] of [[-5,-1,-35,-10,5],[5,1,38,6,6],[-2,3,-15,25,4],[3,-3,12,-24,3]])shard('amethyst',x,15,z,2,h,l,t)
topper(23)
gem('amethyst',0,23,0,4)
use('loot')
shard('amethyst',0,5.5,0,3,7)
shard('amethyst',-3.5,5,-1,2,6,-28,-6)
shard('amethyst',3.5,5,1,2,6,28,6)
shard('amethyst',-1,5,3,2,5,-6,28)
shard('amethyst',1,5,-3,2,5,6,-28)

start('royal_regalia_chest','treasure_trove','A crimson velvet chest with steel straps and gold corners. The crown above it spins and lifts while rubies and gold coins rise from the quilted lining.',
 {shell:'crimson',trim:'gold',band:'silver',dark:'soot'},{hue:'#8e1c2c',spot:'#ff6d84'})
use('body')
box('gold',0,6,-6.3,5,6,1)
box('ruby',0,6,-6.7,2,3,1)
for(const x of sides)box('silver',x*4,5.5,-5.8,2,6,1)
use('lid')
topper(21)
box('gold',0,20,0,7,2,7)
for(let i=0;i<4;i++){
 const a=i*90*rad
 box('gold',3*Math.sin(a),22.5,3*Math.cos(a),2,3,1,0,0,i*90)
 box('ruby',3*Math.sin(a),24.5,3*Math.cos(a),1,1,1)
}
gem('ruby',0,22,0,3)
use('loot')
for(const [x,z,t] of [[-3,-2,0],[3,-1,20],[-1,2,45],[2,2,10],[0,-1,70],[-4,1,30]])coin('gold',x,4.5+Math.abs(x)*.4,z,t)
gem('ruby',-2,7,0,3)
gem('ruby',2.5,7.5,-1,3,30)

start('heartwing_chest','treasure_trove','A rose-gold chest that flies to its winner. Small wings flutter on each side, a winged heart floats above and candy hearts burst out with sparkling gems.',
 {shell:'pink',trim:'gold',band:'gold',dark:'rose'},{hue:'#f06aa6',spot:'#ffd1e8'})
use('body')
heart('gold',0,6,-6.3,3,1)
heart('rose',0,6,-6.7,2,1)
for(const s of sides)wing('wing_'+(s<0?'left':'right'),s,s*8.5,7,1,'body')
topper(22)
heart('rose',0,22,0,4,2)
for(const s of sides)wing('heart_wing_'+(s<0?'left':'right'),s,s*3,23,0,'topper','feather',.6)
use('loot')
heart('rose',-2,6,0,3,2)
heart('pink',2.5,7,1,3,2)
gem('moon',0,5,-2,3)
gem('rose',-3,8,2,2)

start('emerald_jackpot','treasure_trove','An emerald strongbox for the biggest prize. A four-pointed emerald star turns above it and a fountain of gold coins and emeralds pours out when the lid flips.',
 {shell:'emerald',trim:'gold',band:'gold',dark:'abyss'},{lid:'flat',hue:'#1d8a50',spot:'#8affb0'})
use('body')
box('gold',0,6,-6.3,5,5,1)
gem('gememerald',0,6,-6.9,2)
for(const x of sides)box('gold',x*4,5,-5.8,2,2,1,45)
use('lid')
for(const x of [-4,0,4])coin('gold',x,13.6,1,x*10)
topper(22)
gem('gememerald',0,22,0,4)
spinner('ring_a',[0,22,0],'topper','z',1)
for(let i=0;i<4;i++){const a=i*90*rad;box('gold',4*Math.sin(a),22+4*Math.cos(a),0,1,3,1,-i*90)}
use('loot')
for(let i=0;i<9;i++){
 const a=i*40*rad
 coin('gold',3.5*Math.sin(a),3.5+i*.65,3*Math.cos(a)*.8,i*20)
}
gem('gememerald',0,6,0,3)
gem('gememerald',-3,8,1,2)
gem('gememerald',3,8,-1,2)
// Short labels for the collection table.
const labels={
 tidelock_coffer:['Pearls, coral and coins','Clam that opens on a pearl'],
 astral_reliquary:['Star gems and scrolls','Orrery with two turning rings'],
 rift_casket:['Violet crystal burst','Crystal with orbiting shards'],
 lotus_jewel_box:['Moon pearl and jade','Lotus that blooms'],
 forge_strongbox:['Stacked gold ingots','Caged furnace core'],
 glacier_chest:['Ice crystals and aurora gem','Spinning aurora star'],
 lacquer_treasure_box:['Jade coins and gold ingots','Knot with a swaying tassel'],
 airmail_strongbox:['Letters and a bottled bolt','Propeller beacon'],
 geode_chest:['Amethyst geode','Amethyst gem'],
 royal_regalia_chest:['Rubies and gold coins','Ruby crown'],
 heartwing_chest:['Candy hearts and gems','Winged heart'],
 emerald_jackpot:['Coin fountain and emeralds','Emerald star']
}
for(const p of products)[p.loot,p.top]=labels[p.id]

// Each chest has a matching key. The key bone sits in the lock and stays
// hidden at scale zero until the unlock clip brings it out.
const keys={
 tidelock_coffer:['ring','pearl','Tidelock Key'],astral_reliquary:['star','azure','Astral Key'],
 rift_casket:['diamond','violet','Rift Key'],lotus_jewel_box:['ring','moon','Lotus Key'],
 forge_strongbox:['ring','ember','Forge Key'],glacier_chest:['star','aurora','Glacier Key'],
 lacquer_treasure_box:['diamond','gemjade','Lacquer Key'],airmail_strongbox:['ring','lemon','Airmail Key'],
 geode_chest:['diamond','amethyst','Geode Key'],royal_regalia_chest:['crown','ruby','Royal Key'],
 heartwing_chest:['heart','rose','Heartwing Key'],emerald_jackpot:['star','gememerald','Jackpot Key']
}
export const keyhole=[0,5.5,-6.5]
for(p of products){
 const [bow,stone,name]=keys[p.id],m=p.pal.trim
 p.key={bow,stone,metal:m,name,id:p.id+'_key'}
 joint('key',keyhole,'body','key')
 const [x,y]=keyhole,z=-12
 box(m,x,y,-7.5,1,1,5)
 box(m,x,y-1,-5.5,1,1,1)
 box(m,x,y-1,-7,1,1,1)
 box(m,x,y,-10.5,2,2,1)
 if(bow==='heart'){heart(m,x,y+.5,z,4,1);heart(stone,x,y+.6,z-.5,2,1)}
 else if(bow==='diamond'){box(m,x,y,z,4,4,1,45);box(stone,x,y,z-.5,2,2,1,45)}
 else if(bow==='star'){for(const a of [0,45])box(m,x,y,z,5,5,1,a);box(stone,x,y,z-.5,3,3,1)}
 else{
  for(const t of sides){box(m,x,y+t*2,z,5,1,1);box(m,x+t*2,y,z,1,3,1)}
  box(stone,x,y,z,3,3,1)
  if(bow==='crown')for(const t of [-2,0,2])box(m,x+t,y+3,z,1,2,1)
 }
}
