// The lower half of a bathysphere on balloon tires. The ball is cut open around the driver, with the big window in
// front, a high shell behind the seat and the engine in a riveted housing at the back.
export function model({kartStart,use,box,strut,hoop,porthole,sidelight,axle,seat,helm,boosterRig,launcherRig,mastRig,fan,sides,rad}){
 const p=kartStart('bathy_buggy','A dune buggy built from the lower half of a retired bathysphere. The driver sits inside the ball behind its big window. It rides high on four balloon tires, breathes through two snorkel stacks and keeps its booster in the engine housing behind the seat.',56,'#509b7d',
  {seat:{z:1,y:9},exhaust:[[6.75,20.5,11.75],[-6.75,20.5,11.75]],puffTravel:[0,7,4],rollTurns:1,rearRadius:5,middle:9})
 // One course of the ball: eight plates, with the front three moved forward and the back three moved back, so the
 // cockpit is longer than it is wide. from(angle) leaves plates out. 0 is the stern and 180 the bow.
 const course=(paint,y,h,r,t,from=()=>true)=>{
  const side=.8284*(r+t/2),n=Math.max(1,Math.floor(side+.6)),g=+Math.max(0,(side-n)/2).toFixed(2)
  for(let i=0;i<8;i++){
   const a=i*45,s=r*Math.sin(a*rad),c=r*Math.cos(a*rad),beam=i===2||i===6
   if(from(a))box(paint,s,y-(i%2?.25:0),beam?-1.25:c+(c>0?1:-3.5),beam?n+4:n,h,t,0,0,a,beam?0:g)
  }
 }
 axle(true,11,5,-13,4)
 axle(false,11,5,12,4)
 // Unsprung arms stay with the wheels, and a coil spring stands on each.
 use('body')
 for(const s of sides){
  box('iron',s*6.5,5,-13,5,2,2)
  box('coil',s*6.5,8.25,-13.25,2,5,2)
  box('iron',s*7.25,5,12,4,2,2)
  box('coil',s*7.25,8.75,12,2,6,2)
 }
 use('chassis')
 box('copper',0,5,-1.25,9,2,14)
 course('copper',7.5,3,6,2)
 course('plate',11.5,5,7,2)
 course('brass',14.5,1,7,3)
 // The back of the ball stands up behind the seat, and two brass cut lines run down to the front rim.
 const back=a=>a<=45||a>=315
 course('plate',17,4,7,2,back)
 course('brass',19.5,1,7,3,back)
 for(const s of sides)strut('brass',[s*7,19.25,4],[s*7,15.25,-2.5],1,2)
 box('deck',0,6.5,-2,11,1,13)
 porthole(0,11.5,-11.5,4)
 for(const s of sides)sidelight(s,s*8,11.5,-1.25,2)
 seat(1,9)
 helm(15.5,-8.2)
 // Nose locker, spring towers and bumper.
 box('enamel',0,5.5,-15.75,8,4,6)
 box('brass',0,4.75,-19,12,2,1)
 for(const s of sides){
  box('hazard',s*4,4.75,-19.5,3,2,1)
  box('plate',s*5.5,10.75,-13.25,4,1,4)
  strut('brass',[s*3.5,7.5,-15],[s*5,10.5,-14],1,2)
 }
 // Engine housing, rear spring towers and snorkels.
 box('plate',0,9,13,12,7,9)
 box('enamel',0,5.5,13,10,2,10)
 for(const s of sides){
  box('brass',s*5.25,13,13,3,1,10)
  box('brass',s*7,12.25,12,3,1,4)
  box('copper',s*6.75,14,8.25,2,12,2)
  box('brass',s*6.75,18.25,8.25,3,1,3)
  box('copper',s*6.75,20.5,9,2,2,4)
  box('iron',s*6.75,20.5,11,3,3,1)
 }
 box('grille',0,9.5,17.5,8,5,1)
 boosterRig({y:9.5,z:13,top:12.75,hw:4,len:8})
 launcherRig({y:5.5,z:-16,top:7.5,lid:5})
 mastRig({x:-1.5,y:14,z:7,top:20})
 hoop('brass',0,8.5,19.25,4.5,1,2)
 fan(0,8.5,19.25,3,4,3)
 p.note='The balloon tires turn once per 1.96 meters, driven by the measured speed.'
}
