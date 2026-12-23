// A clinker lifeboat cut down into a kart. The planking bends twice to a blunt bow, the bottom sweeps up over a
// dropped front axle, the sheer rises toward the stem and a lifebuoy stands behind the driver as a roll hoop.
export function model({kartStart,use,box,hoop,porthole,axle,seat,helm,boosterRig,launcherRig,mastRig,fan,sides,rad}){
 // A pair of mirrored planks. The middle of each outer face runs from a (aft) to b (fore).
 const planking=(paint,[x,y,z],[X,Y,Z],h,t=2)=>{
  const [dx,dy,dz]=[X-x,Y-y,Z-z],flat=Math.hypot(dx,dz),n=Math.hypot(flat,dy)
  const cx=(x+X)/2+dz/flat*t/2,cz=(z+Z)/2-dx/flat*t/2
  for(const s of sides)box(paint,s*cx,(y+Y)/2,cz,t,h,Math.round(n),0,Math.asin(dy/n)/rad,-s*Math.asin(dx/flat)/rad)
 }
 const p=kartStart('hull_racer','A lifeboat hull that the salvage crew cut down, bolted to four wheels and fitted with a booster from a wrecked torpedo. One porthole lamp leads the way and the deck hatches hide a nitro stage behind the seat.',50,'#f4d69c',
  {seat:{z:2,y:6},exhaust:[[5.5,9,19.7],[-5.5,9,19.7]],rollTurns:2,rearRadius:4.5,sagFront:.9})
 axle(true,9.5,3,-12,3)
 axle(false,10,4.5,11,3)
 // The axles stay with the wheels. The front beam drops below the bow, with a coil spring at each end.
 use('body')
 box('iron',0,1.25,-12,13,1,2)
 for(const s of sides){
  box('iron',s*7,3,-12,1,3,2)
  box('coil',s*4,4.25,-11.75,2,6,2)
  box('iron',s*7,4.5,11,3,2,2)
 }
 use('chassis')
 // Keel, painted bottom and ivory topsides.
 box('timber',0,2.5,4,3,1,28)
 box('enamel',0,4.5,6,12,3,22)
 for(const s of sides){
  box('clinker',s*6,7.5,6,2,6,22)
  box('brass',s*6.25,10.5,6,2,1,22)
 }
 planking('enamel',[6,4.5,-5],[5,6.5,-11.5],3)
 planking('enamel',[5,6.5,-11.5],[2,8,-18.5],3)
 planking('clinker',[7,7.5,-5],[6.2,8.6,-11.5],6)
 planking('clinker',[6.2,8.6,-11.5],[3.4,10.2,-18.5],6)
 planking('brass',[7.25,10.5,-5],[6.45,11.6,-11.5],1)
 planking('brass',[6.45,11.6,-11.5],[3.65,13.2,-18.5],1)
 // Foredeck over the launcher, stem and lamp.
 box('timber',0,7.5,-9.5,9,5,3)
 box('timber',0,7.5,-13.5,7,5,5)
 box('timber',0,9,-17,5,7,2)
 box('timber',0,14,-17.5,2,5,2)
 box('brass',0,16.75,-17.5,3,1,3)
 porthole(0,9,-18.3,3)
 seat(2,6)
 helm(12.5,-6.5)
 box('plate',0,6.5,12,10,6,8)
 for(const s of sides)box('ivory',s*4,10,12,2,1,8)
 box('clinker',0,7.5,17,14,7,2)
 for(const s of sides){box('brass',s*5.5,9,18.5,2,2,2);box('iron',s*5.5,9,19.25,1,1,1)}
 boosterRig({y:6,z:12,top:10,hw:4,len:8})
 launcherRig({y:7,z:-11.5,top:10,lid:5})
 mastRig({x:-1.5,y:7,z:17,top:11})
 fan(0,6.5,19.4,4,3,3)
 hoop('enamel',0,16.5,6.75,4,2,2,'z',a=>a%90)
 hoop('ivory',0,16.5,6.75,4,2,2,'z',a=>!(a%90))
 p.note='The wheels make one turn per meter of rolling driven by the measured speed, so they never wind backwards between states.'
}
