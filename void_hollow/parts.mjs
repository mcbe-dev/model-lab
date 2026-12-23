// Building parts shared by the machines and the racing karts.
// Coordinates use the horizontal center and the bottom of each box. The front faces -Z.
import {styles} from './styles.mjs'
import {worn} from './finish.mjs'
export const sides=[-1,1]
// A paint that belongs to one member: finish('drum',(side,x,y,w,h,size)=>hex color).
export function finish(name,paint){
 if(styles[name])throw Error('The paint '+name+' exists already')
 styles[name]=worn(paint)
}
// A box turned around its own center.
export const turn=(x,y,z,w,h,d,paint,rotation)=>({origin:[x-w/2,y,z-d/2],size:[w,h,d],paint,rotation,pivot:[x,+(y+h/2).toFixed(3),z]})
// A round tire in the YZ plane around the center x, y, z. Four bars crossed at 45 degrees make
// a true octagon. The slanted pair is one unit narrower, so no two sidewalls share a plane
// and the tread looks knobbed. An enamel disc, a steel boss and one pale valve show the spin.
export function tire(add,x,y,z,r,w=3,{disc=Math.round(r*1.1),boss='steel'}={}){
 const d=2*r,chord=Math.max(2,Math.round(d*Math.tan(Math.PI/8)))
 add(x,y-r,z,w,d,chord,'tire')
 add(x,y-chord/2,z,w,chord,d,'tire')
 add(turn(x,y-r,z,w-1,d,chord,'tire',[45,0,0]))
 add(turn(x,y-chord/2,z,w-1,chord,d,'tire',[45,0,0]))
 add(x,y-disc/2,z,w+1,disc,disc,'rim')
 add(turn(x,y-disc/2,z,w,disc,disc,'rim',[45,0,0]))
 add(x,y-1,z,w+2,2,2,boss)
 add(x,y+disc/2-1,z,w+2,1,1,'ivory')
}
