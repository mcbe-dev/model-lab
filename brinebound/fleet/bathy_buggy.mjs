// A bathysphere crew cab on four balloon tires with snorkel exhausts.
export function model({kartStart,box,axle,seat,helm,boosterRig,launcherRig,mastRig,fan,port,sides}){
 const p=kartStart('bathy_buggy','A dune buggy built around the open crew ring of a retired bathysphere. It rides high on four balloon tires, breathes through two snorkel stacks and keeps its booster in the engine bell behind the seat.',54,'#509b7d',
  {seat:{z:1,y:9},exhaust:[[6.5,19.5,5.5],[-6.5,19.5,5.5]],puffTravel:[0,7,4],rollTurns:1,rearRadius:5,middle:9})
 axle(true,10,5,-10,3)
 axle(false,10,5,10,3)
 box('reef',0,6,1,14,2,24)
 box('dark',0,4.5,1,10,1,20)
 // The crew ring: two curved side walls with portholes either side of the seat.
 for(const s of sides){
  box('reef',s*6,10,.5,2,6,11)
  box('reef',s*5.5,10,.5,3,4,11)
  box('bronze',s*6,13.5,.5,3,1,11)
  for(const z of [-3,3])box('gold',s*7.2,12,z,1,1,1)
  box('dark',s*7.2,9,-3.5,1,2,2)
  box('light',s*7.4,9,-3.5,1,1,1)
 }
 box('reef',0,8.5,-12.5,12,7,7)
 box('reef',0,7.5,-12,12,5,6)
 box('bronze',0,12.5,-12,10,1,6)
 box('bronze',0,5.5,-16.5,16,2,1)
 for(const s of sides)port(s*3.5,8.5,-16.7,2)
 box('rose',0,11.5,-16.2,10,1,1)
 box('bronze',0,13,-10,4,2,2)
 seat(1,9)
 helm(15,-8)
 box('reef',0,9.5,11,12,7,8)
 box('reef',0,9,11,10,7,9)
 for(const s of sides){box('rose',s*4.5,13.5,11,3,1,8);box('bronze',s*6.5,16,5.5,2,6,2);box('dark',s*6.5,19.25,5.5,1,1,1);box('reef',s*6.5,18.5,5.5,3,1,3)}
 box('bronze',0,6.5,15.5,14,2,1)
 box('dark',0,9.5,15.6,1,1,2)
 boosterRig({y:9.5,z:11,top:13,hw:4,len:8})
 launcherRig({y:8.5,z:-13,top:13})
 mastRig({x:0,y:12,z:4.5,top:17.5})
 fan(0,9.5,16.6,2)
 p.note='The balloon tires turn once per 1.96 meters, driven by the measured speed.'
}
