// The frame is a ship's anchor laid flat. The ring hangs at the nose lamp, the stock is the front wing, the shank
// is the rail and the arms sweep up behind the slicks into two flukes.
export function model({kartStart,use,box,strut,slab,porthole,axle,seat,helm,boosterRig,launcherRig,mastRig,fan,sides,rad}){
 const p=kartStart('anchor_dragster','A long, low dragster built on a ship\'s anchor. The ring hangs from the nose lamp, the stock serves as a front wing and the shank runs back between tiny front wheels to an enamel cockpit. Behind the fat rear slicks the arms sweep up into two pointed flukes, and the booster fires straight out between them.',58,'#d83356',
  {seat:{z:2,y:5},exhaust:[[5.5,7,17.6],[-5.5,7,17.6]],rollTurns:1,rearRadius:5,film:{yaw:2.45,pitch:.42}})
 axle(true,6,2.5,-13.5,2)
 axle(false,9.5,5,9,5)
 // Unsprung axles stay with the wheels.
 use('body')
 for(const s of sides){box('iron',s*3.25,2.5,-13.5,2,1,2);box('iron',s*5.75,5,9,3,2,2)}
 use('chassis')
 // Shank, eye and lamp.
 box('steel',0,4.25,-13,5,4,10)
 box('steel',0,4.75,-20,5,5,5)
 porthole(0,4.75,-22.5,2)
 // Stock with ball ends.
 box('steel',0,5.25,-18.5,9,3,3)
 for(const s of sides){box('steel',s*6.5,5.25,-18.5,6,2,2);box('steel',s*10.5,5.25,-18.5,3,3,3)}
 // The ring leans back on two pins through the eye.
 for(let i=0;i<8;i++){
  const a=i*45*rad,u=[Math.cos(a),-Math.sin(a)*.77,-Math.sin(a)*.64],o=[Math.sin(a),Math.cos(a)*.77,Math.cos(a)*.64],n=[0,.64,-.77],k=i%2?.25:0
  slab('steel',o.map((c,j)=>4*c+n[j]*k+[0,5.75,-21.5][j]),[4,2,1],u,o)
 }
 for(const s of sides)box('brass',s*3,5.75,-21.5,1,2,2)
 // Cockpit tub.
 box('iron',0,2.75,-1,9,1,12)
 for(const s of sides){
  box('enamel',s*5.5,4.75,-1,2,5,10)
  box('enamel',s*4,4.75,-9,2,5,8,0,0,s*22)
  box('brass',s*5.5,7.5,-1,1,1,11)
 }
 seat(2,5,'leather')
 helm(11.5,-7)
 box('iron',0,5.75,-8.6,4,1,3)
 // Engine over the crown.
 box('steel',0,3.5,11,4,2,12)
 box('enamel',0,7,10.75,10,6,8)
 box('iron',0,3.75,10.5,8,2,8)
 box('grille',0,7,14.75,6,4,1)
 for(const s of sides){box('brass',s*5.5,7,14,2,2,6);box('iron',s*5.5,7,17,2,2,1)}
 // Crown, arms and flukes.
 box('steel',0,3.75,17.5,7,3,4)
 box('steel',0,3.75,18.5,4,2,4,0,0,45)
 for(const s of sides){
  const at=[[2,3.75,17.5],[7,4,17.75],[10.5,7,17.75],[12.5,11,15.75]].map(([x,y,z])=>[s*x,y,z])
  for(let i=1;i<at.length;i++)strut('steel',at[i-1],at[i],3)
  const d=[s*.15,.7,-.7],e=[s,-.1,.1],tip=k=>at[3].map((c,i)=>c+d[i]*k)
  slab('steel',tip(1.5),[6,3,1],e,d);slab('steel',tip(3.8),[4,2,1],e,d);slab('steel',tip(5.6),[2,2,1],e,d)
 }
 boosterRig({y:7,z:10.5,top:10,hw:4,len:7,core:2.4})
 launcherRig({y:4.25,z:-12,top:6.25,lid:5})
 mastRig({x:-2.5,y:9,z:5.5,top:13})
 fan(0,7,16.25,3,3,2)
 p.note='The rear slicks turn once per 1.96 meters and the small front wheels twice, both driven by the measured speed.'
}
