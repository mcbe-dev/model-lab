// The second watch maintains the vault during the missing minute.
export function secondWatch(rig,installed){
 const sides=[-1,1]
 function make(id,action,story,span,center,width,height){
  const [j,b,d]=rig(id,story,span,center,width,height,undefined,undefined,action)
  function ring(name,y,z,r,n,material='gold'){
   j(name,0,y,z)
   for(let i=0;i<n;i++){
    const a=i*2*Math.PI/n,x=Math.sin(a),v=Math.cos(a)
    b(material,r*x,y+r*v,z,Math.round(2*r*Math.tan(Math.PI/n)),2,3,-i*360/n)
    b('bronze',r*x,y+r*v,z-1.5,3,3,1,45-i*360/n)
    b(i%3?'teal':'star',r*x,y+r*v,z-2.5,1,1,1)
   }
  }
  function hood(y){
   j('mask',0,y,0)
   b('ink',0,y,0,11,10,10)
   b('face',0,y,-5,9,9,2)
   b('ivory',0,y+5,0,13,3,12)
   b('gold',0,y+4,-6,13,1,2)
   for(const s of sides){
    b('ivory',s*6,y,0,3,10,11,-s*7)
    b('bronze',s*6,y-5,-4,3,2,4)
   }
   d(0,y+5,-7,4)
  }
  return {j,b,d,ring,hood}
 }
 if(!installed('vesper_arbiter')){
  const {j,b,d,hood}=make('vesper_arbiter','weigh','The arbiter weighs a stolen minute against a sunstone. Its suspended pans stay level as the beam tips.',74,30,1.4,3.25)
  b('robe',0,21,0,13,23,10)
  b('bronze',0,27,0,19,6,12)
  b('gold',0,24,0,17,2,12)
  b('sigil',0,15,-6,7,22,2)
  d(0,26,-8,7)
  for(const s of sides){
   b('robe',s*8,15,1,6,20,9,s*12)
   b('gold',s*10,6,1,6,2,10,s*12)
   b('azure',s*9,26,-5,4,8,4,-s*20)
   b('ivory',s*12,34,2,3,16,4,s*16)
   b('gold',s*14,42,2,4,3,5,45)
  }
  hood(35)
  b('gold',0,44,0,3,6,3)
  j('balance',0,47,0)
  b('bronze',0,47,0,45,3,4)
  b('gold',0,49,0,43,1,4)
  d(0,47,-3,7)
  for(const s of sides){
   const x=s*22
   b('gold',x,48,0,5,5,5,45)
   b('jade',x,48,-3,3,3,1,45)
  }
  for(const s of sides){
   const x=22*s
   j('pan'+(2+s),x,46,0,'balance')
   for(const a of sides){
    b('bronze',x+a*3,37,0,1,20,1,a*16)
    for(const k of [0,1,2])b('gold',x+a*(1.4+k*1.6),42-k*5.5,0,2,2,2,45)
   }
   b('gold',x,27,0,14,2,9)
   b('ink',x,25,0,10,2,7)
   b('bronze',x,23,0,6,2,5)
   b('jade',x,21,0,2,3,2,45)
   b(s>0?'jade':'gold',x,32,0,5,5,5,45)
   b('star',x,32,-3,2,2,1,45)
  }
 }
 if(!installed('aeon_spindle')){
  const {j,b,d,ring}=make('aeon_spindle','invert','The spindle inverts an ivory hourglass inside a revolving brass gimbal to reclaim the missing minute.',56,24,1.5,2.8)
  for(const s of sides){
   b('bronze',s*15,24,0,8,5,6)
   d(s*16,24,-4,5)
   for(const a of sides){
    b('ivory',s*17,24+a*6,0,4,9,6,-s*a*13)
    b('gold',s*18,24+a*11,0,5,3,7,45)
    b('teal',s*18,24+a*11,-4,2,2,1,45)
   }
  }
  ring('gimbal',24,6,18,16,'bronze')
  j('glass',0,24,0)
  for(const s of sides){
   const y=k=>24+s*k
   b('gold',0,y(12),0,17,2,12)
   b('bronze',0,y(10),0,15,2,11)
   b('azure',0,y(8),0,13,2,10)
   b('ivory',0,y(6),0,10,2,8)
   b('teal',0,y(4),0,7,2,6)
   b('jade',0,y(2),0,4,2,4)
   b('gold',0,y(14),0,7,2,7)
   d(0,y(11),-7,4)
   b('gold',0,y(11),7,4,4,2,45)
   b('ink',0,y(11),8,3,3,1,45)
   b('jade',0,y(11),8.6,2,2,1,45)
   for(const a of sides)b('bronze',a*9,y(6),0,2,12,3)
  }
  b('star',0,24,0,2,3,2)
  for(const s of sides){
   d(s*9,24,-2,4)
   b('gold',s*9,24,2,4,4,2,45)
   b('ink',s*9,24,3,3,3,1,45)
   b('jade',s*9,24,3.6,2,2,1,45)
  }
 }
 if(!installed('brass_carillon')){
  const {j,b,d}=make('brass_carillon','toll','A walking pipe organ strikes its temple bell with alternating mallets. The ivory pipes rise in a travelling chord.',63,26,1.6,2.8)
  b('ink',0,16,1,22,13,12)
  b('bronze',0,22,1,26,4,14)
  b('gold',0,10,1,23,3,13)
  b('face',0,16,-6,9,7,2)
  for(const s of sides){
   b('vermillion',s*8,16,-6,6,9,3)
   b('gold',s*8,16,-8,3,3,1,45)
   b('bronze',s*9,29,-4,2,14,3)
   b('gold',s*5,37,-4,13,2,3,-s*25)
  }
  for(const s of sides){
   j('foot'+(s+2),s*7,9,0)
   b('bronze',s*7,7,0,6,6,6)
   b('ivory',s*7,4,-1,8,4,10)
   b('gold',s*7,1,-1,9,2,11)
   j('mallet'+(s+2),s*12,20,-5)
   b('gold',s*13,26,-6,2,14,2,-s*8)
   b('ink',s*14,32,-6,6,5,5)
   b('bronze',s*14,32,-6,3,6,6)
   d(s*14,32,-10,3)
  }
  j('bell',0,38,-5)
  b('bronze',0,36,-5,2,5,2)
  b('gold',0,32,-5,7,6,7)
  b('bronze',0,29,-5,9,2,9)
  b('gold',0,27,-5,12,2,11)
  b('jade',0,25,-5,3,3,3,45)
  for(let i=-3;i<=3;i++){
   const x=5*i,h=25-Math.abs(i)*4
   j('pipe'+(i+3),x,21,6)
   b('ivory',x,21+h/2,6,4,h,4)
   b('bronze',x,20+h,6,5,3,5)
   b('gold',x,22+h,6,5,1,5)
   b('ink',x,22.6+h,6,3,1,3)
   b('teal',x,17+h,4,2,2,1)
  }
 }
 if(!installed('seraph_lens')){
  const {j,b,d,ring}=make('seraph_lens','unseal','Six enamel shutters unfold around a survey lens. Its rotating reticle measures the distance between stars.',69,30,1.3,3.1)
  b('ink',0,30,1,16,16,11,45)
  b('bronze',0,30,-4,14,14,5,45)
  b('teal',0,30,-7,10,10,3,45)
  ring('reticle',30,-9,10,12)
  j('socket',0,30,-9)
  b('ink',0,30,-9,7,7,3,45)
  j('pupil',0,30,-10.5,'socket')
  b('jade',0,30,-11,3,6,2)
  b('star',0,31,-12,2,3,1)
  b('teal',0,26.5,-11,1,1,1,45)
  for(let i=0;i<6;i++){
   const a=i*60+30,t=a*Math.PI/180
   const plate=(m,k,z,w,h,l,tilt=0)=>b(m,k*Math.sin(t),30+k*Math.cos(t),z,w,h,l,-a+tilt)
   j('shutter'+i,8*Math.sin(t),30+8*Math.cos(t),1)
   plate('bronze',13,1,5,12,5)
   plate('gold',15,0,10,3,6)
   plate('azure',20,0,9,9,4)
   plate('ivory',25,0,6,4,4)
   plate('gold',27,0,4,3,4,45)
   plate('jade',27,-2,2,2,2,45)
   plate('sigil',20,-2,3,10,1)
  }
 }
 if(!installed('archive_scribe')){
  const {j,b,d,hood}=make('archive_scribe','inscribe','A masked scribe unfolds a brass-bound codex and writes the recovered minute with a floating quill.',54,24,1.15,2.55)
  b('robe',0,18,0,13,20,10)
  b('gold',0,9,0,14,2,11)
  b('sigil',0,13,-6,7,17,2)
  b('bronze',0,25,0,17,4,12)
  d(0,24,-7,6)
  for(const s of sides){
   b('ivory',s*9,22,-2,6,9,9,-s*20)
   b('gold',s*10,18,-2,6,3,9,-s*20)
   b('robe',s*7,12,1,5,10,7,s*12)
   b('bronze',s*6,23,7,3,24,3)
   for(const y of [11,35])b('gold',s*6,y,7,4,3,4)
  }
  b('vermillion',0,25,7,10,18,3)
  hood(32)
  b('bronze',0,39,0,9,2,9)
  b('gold',0,41,0,5,2,5)
  d(0,43,0,4)
  j('codex',0,17,-13)
  b('gold',0,16,-13,2,3,12)
  for(const s of sides){
   j('page'+(s+2),0,16,-13,'codex')
   b('bronze',s*5,16,-13,10,1,13,s*15)
   b('script',s*5,17,-13,9,2,11,s*15)
   b('gold',s*10,17,-13,1,2,13,s*15)
   b('jade',s*10,17,-20,2,2,2,45)
  }
  j('quill',5,20,-14)
  b('gold',10,27,-14,1,17,2,-35)
  for(let i=0;i<5;i++){
   b(i===4?'jade':'ivory',9+i*1.5,29+i*2,-15,5,3,1,-12)
   b('teal',11+i*1.5,28+i*2,-16,1,2,1,-35)
  }
  b('jade',5,20,-14,2,3,2,-35)
 }
}
