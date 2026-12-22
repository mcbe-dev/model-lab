// A practice torpedo with a saddle, two wheels and a lamp on the fork.
export function model({kartStart,joint,use,box,tire,boosterRig,launcherRig,mastRig,fan,port,sides}){
 const p=kartStart('torpedo_cycle','A practice torpedo that the crew fitted with a saddle, two wheels and a steering fork. The porthole lamp turns with the bars, and the tail fairing hides the booster that once drove the torpedo.',46,'#205052',
  {seat:{z:3,y:13},exhaust:[[3,13,16.9],[-3,13,16.9]],rollTurns:1,rearRadius:4.5,bike:true,collision:[.8,1.2],film:{yaw:2.5,pitch:.38}})
 joint('fork',[0,4.5,-12],'body')
 for(const s of sides){box('bronze',s*2.5,9,-12,1,9,2);box('dark',s*2.5,4.5,-12,1,2,2)}
 box('reef',0,12,-13,6,5,5)
 box('bronze',0,14,-9.5,2,2,3)
 box('dark',0,15,-8.5,10,1,1)
 for(const s of sides)box('dark',s*5.5,15,-8.5,2,2,2)
 port(0,12,-15.8,2)
 tire('wheel_f',0,4.5,-12,3,'fork')
 use('body')
 tire('wheel_r',0,4.5,12,3,'body')
 p.kart.rear.push({x:0,r:4.5,z:12,w:3})
 use('chassis')
 box('reef',0,8,0,6,6,13)
 box('reef',0,8,0,8,4,12)
 box('rose',0,8,-5.5,7,5,1)
 box('rose',0,8,5.5,7,5,1)
 for(const s of sides){box('bronze',s*4.1,8,0,1,2,8);box('gold',s*4.2,8,-3,1,1,1);box('gold',s*4.2,8,3,1,1,1)}
 box('dark',0,4.5,0,4,1,10)
 box('rose',0,12,2,5,2,7)
 box('dark',0,11,-4,4,2,3)
 box('reef',0,15,11,8,6,9)
 box('reef',0,15,11.5,6,5,10)
 for(const s of sides){box('rose',s*4.1,15,11,1,2,7);box('bronze',s*3,13,16,2,2,1);box('dark',s*3,13,16.4,1,1,1)}
 box('dark',0,15,16.1,1,1,2)
 box('bronze',0,12,7.5,2,1,4)
 boosterRig({y:15,z:11.5,top:18,hw:4,len:7})
 launcherRig({y:12,z:-13,top:14.5,lid:4,parent:'fork'})
 mastRig({x:0,y:15,z:7,top:18})
 fan(0,15,17.1,2)
 p.note='Both wheels turn once per 1.77 meters, driven by the measured speed. The bike leans into turns instead of turning a pair of front wheels.'
}
