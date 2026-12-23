// A torpedo slung nose down between two wheels, so its warhead hangs behind the front tire and its tail climbs over
// the back one. The saddle sits where the crew cut the casing.
export function model({kartStart,joint,use,box,strut,slab,barrel,hoop,porthole,tire,boosterRig,launcherRig,mastRig,fan,sides,rad}){
 const p=kartStart('torpedo_cycle','A practice torpedo that the crew fitted with a saddle, two wheels and a steering fork. The porthole lamp turns with the bars, and the tail fairing hides the booster that once drove the torpedo.',52,'#205052',
  {seat:{z:3,y:13},exhaust:[[4.5,11.25,18.5],[-4.5,11.25,18.5]],rollTurns:1,rearRadius:4.5,bike:true,collision:[.8,1.2],film:{yaw:2.5,pitch:.38}})
 // The fork carries the lamp, the launcher and the bars.
 joint('fork',[0,4.5,-13],'body')
 for(const s of sides){
  box('steel',s*2.5,6.5,-13,1,6,2)
  box('brass',s*2.5,4.5,-13,2,3,3)
  box('coil',s*2.5,8.25,-13,2,3,2)
  strut('iron',[s*1,15.75,-12],[s*6,17.25,-10],1,1)
  strut('leather',[s*5,17.25,-10.25],[s*7.5,17.25,-7.5],2,2)
 }
 box('plate',0,12,-13.75,6,5,6)
 box('brass',0,10,-13,8,1,4)
 box('brass',0,14.25,-11.75,8,1,3)
 porthole(0,12,-16.75,3)
 tire('wheel_f',0,4.5,-13,3,'fork')
 use('body')
 tire('wheel_r',0,4.5,15,3,'body')
 p.kart.rear.push({x:0,r:4.5,z:15,w:3})
 // Swing arm with a coil spring on each side.
 use('body')
 for(const s of sides){
  strut('iron',[s*2.75,4.5,15.5],[s*2.75,6,5],2,1)
  box('gilt',s*3.25,4.5,15,1,2,2)
  box('coil',s*3.25,9.25,10.5,2,7,2)
 }
 use('chassis')
 // Casing: courses of eight facets along an axis that drops 20 degrees toward the bow. l counts from under the saddle.
 const tilt=20*rad,at=l=>[0,8.25+l*Math.sin(tilt),3+l*Math.cos(tilt)]
 const course=(paint,l,r,d)=>{
  const D=2*r,s=Math.round(.8284*r)
  for(let i=0;i<4;i++){const a=i*45*rad;slab(paint,at(l-(i%2?.25:0)),[D,s,d],[Math.cos(a),Math.sin(a)*Math.cos(tilt),-Math.sin(a)*Math.sin(tilt)],[-Math.sin(a),Math.cos(a)*Math.cos(tilt),-Math.cos(a)*Math.sin(tilt)])}
 }
 course('gilt',-11.5,1,1)
 course('lacquer',-10,2.5,2)
 course('lacquer',-7.5,3.5,3)
 course('brass',-5.5,4,1)
 course('plate',-1.5,3.5,7)
 course('brass',2.5,4,1)
 course('plate',5,3.5,4)
 // Frame: head tube, down tube and a small tank over the casing.
 strut('steel',[0,12,-10],[0,10.5,-1],2,2)
 strut('steel',[0,12,-10],[0,6,-5.5],2,2)
 box('enamel',0,11.25,-4.5,5,3,6)
 box('gilt',0,13,-6,2,1,2)
 // Two finned cylinders, pegs and long exhausts.
 for(const s of sides){
  box('grille',s*4.75,8,1,3,4,5)
  box('enamel',s*6.5,8,1,1,5,6)
  box('gilt',s*7.25,8,1,1,1,1)
  box('iron',s*5,4.25,2,4,1,2)
  strut('copper',[s*4.75,6,-.5],[s*4.75,6.75,7],2,2)
  strut('copper',[s*4.75,6.75,6.5],[s*4.5,11,16.5],2,2)
  box('iron',s*4.5,11.25,17,3,3,1)
 }
 box('quilt',0,12,3,7,2,8)
 box('quilt',0,14.5,7,7,4,1)
 // Tail fairing over the booster, then a tail cone with four fins and a guard ring.
 box('plate',0,15,12.5,8,6,10)
 for(const s of sides){box('enamel',s*4.25,14.5,12.5,1,3,8);box('brass',s*4.25,17.5,12.5,1,1,10)}
 barrel('copper',0,15,18,3,2)
 hoop('brass',0,15,20.5,4.5,1,2)
 for(const a of [45,135,225,315])box('enamel',4*Math.sin(a*rad),15+4*Math.cos(a*rad),18.25,1,3,3,-a)
 boosterRig({y:15,z:13.25,top:18,hw:4,len:7})
 launcherRig({y:12,z:-13.5,top:14.5,lid:4,parent:'fork'})
 mastRig({x:-1.5,y:15,z:8.6,top:18})
 fan(0,15,20.25,3,3,3)
 p.note='Both wheels turn once per 1.77 meters, driven by the measured speed. The bike leans into turns instead of turning a pair of front wheels.'
}
