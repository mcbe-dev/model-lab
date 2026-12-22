// Sculpting kit for the dock and quay creatures.
//
// Axes: 16 units to a block, feet at y=0, the front looks towards -z and +x is on the right of the front view.
// Boxes take a center and a size. Angles are right-handed degrees: positive pitch raises the nose, positive
// yaw turns the nose towards -x and positive roll leans the top towards -x. Motion uses the same signs.
//
// Rig: root > body > trunk > everything else. `body` sits on the floor and carries no cubes: it moves the whole
// creature. The torso is the `trunk` bone. Legs hang from the trunk and are named leg_<x>, with shin_<x> and
// paw_<x> below where they bend. The clip sampler keeps those feet planted while the trunk moves.
export const sides=[-1,1]
export const tag=s=>s<0?'l':'r'
const rad=Math.PI/180
const mul=(a,b)=>a.map(row=>[0,1,2].map(j=>row[0]*b[0][j]+row[1]*b[1][j]+row[2]*b[2][j]))
export const apply=(m,v)=>m.map(row=>row[0]*v[0]+row[1]*v[1]+row[2]*v[2])
// The game turns X first, then Y, then Z.
export function matrix([pitch,yaw,roll]){
 const [a,b,c]=[pitch*rad,yaw*rad,roll*rad],{sin,cos}=Math
 return mul([[cos(c),-sin(c),0],[sin(c),cos(c),0],[0,0,1]],mul([[cos(b),0,sin(b)],[0,1,0],[-sin(b),0,cos(b)]],[[1,0,0],[0,cos(a),-sin(a)],[0,sin(a),cos(a)]]))
}
export function angles(m){
 const yaw=Math.asin(Math.max(-1,Math.min(1,-m[2][0])))
 if(Math.abs(m[2][0])>.99999)return [Math.atan2(-Math.sign(m[2][0])*m[0][1],m[1][1])/rad,yaw/rad,0]
 return [Math.atan2(m[2][1],m[2][2]),yaw,Math.atan2(m[1][0],m[0][0])].map(v=>v/rad)
}
const tidy=v=>+v.toFixed(3)||0
// sculpt(meta,build) returns the `model` function that models.mjs calls. `build` receives the drawing calls.
export function sculpt({id,action,story,span,center,size:[width,height],color,yaw=.55,pitch=.24,paints={},inks={}},build){
 return ({start})=>{
  const p=start(id,action,story,span,center,width,height,color,yaw,pitch,true)
  p.crew={paints,inks}
  p.joints={}
  p.bones[1].pivot=[0,0,0]
  let bone=p.bones[1],frame={at:[0,0,0],turn:matrix([0,0,0])}
  const place=v=>apply(frame.turn,v).map((n,i)=>n+frame.at[i])
  const draw={p,sides,tag,
   // Start a bone. Later boxes belong to it until the next bone or use().
   bone(name,pivot,parent='body'){
    bone={name,pivot:place(pivot).map(tidy),cubes:[],parent}
    p.bones.push(bone)
   },
   use(name){bone=p.bones.find(b=>b.name===name)},
   // box(paint,[x,y,z],[w,h,d],{pitch,yaw,roll,inflate,art,quiet})
   // art paints pixel rows over single faces, such as {front:['.K.','KWK']}. quiet keeps the box out of the
   // contact shadows, for eyes and other thin inlays.
   box(paint,at,size,{pitch=0,yaw=0,roll=0,inflate=0,art,quiet}={}){
    const center=place(at),turn=angles(mul(frame.turn,matrix([pitch,yaw,roll]))).map(tidy)
    bone.cubes.push({paint,origin:center.map((v,i)=>tidy(v-size[i]/2)),size,...inflate?{inflate}:{},
     ...turn.some(Boolean)?{pivot:center.map(tidy),rotation:[-turn[0]||0,turn[1],-turn[2]||0]}:{},...art?{art}:{},...quiet?{quiet}:{}})
   },
   // Draw inside a tilted frame that starts at a point. Frames nest.
   within(at,{pitch=0,yaw=0,roll=0},fn){
    const outer=frame
    frame={at:place(at),turn:mul(outer.turn,matrix([pitch,yaw,roll]))}
    fn();frame=outer
   },
   // A rounded mass: three crossed boxes with the corners cut by `cut` units.
   round(paint,at,[w,h,d],{cut=2,art,...rest}={}){
    draw.box(paint,at,[w-2*cut,h,d-cut],rest)
    draw.box(paint,at,[w,h-2*cut,d-cut-1],rest)
    draw.box(paint,at,[w-2*cut,h-2*cut,d],{...rest,art})
   },
   // An eight-sided ring around the x, y or z axis. Paints repeat around it.
   ring(paint,at,r,{axis='z',wide=2,deep=2,count=8,start=0,...rest}={}){
    const paints=[paint].flat(),long=Math.max(1,Math.round(2*(r+wide/2)*Math.tan(Math.PI/count)))
    draw.within(at,{x:{yaw:90},y:{pitch:90},z:{}}[axis],()=>{
     for(let i=0;i<count;i++){
      const a=(start+i*360/count)*rad
      draw.box(paints[i%paints.length],[r*Math.sin(a),r*Math.cos(a),0],[long,wide,deep],{roll:-a/rad,...rest})
     }
    })
   },
   // A bar between two points in the current frame.
   bar(paint,a,b,t,u=t,extra=1){
    const d=b.map((v,i)=>v-a[i]),flat=Math.hypot(d[0],d[2]),long=Math.hypot(...d)
    draw.box(paint,a.map((v,i)=>v+d[i]/2),[t,u,Math.max(1,Math.round(long)+extra)],{pitch:Math.atan2(d[1],flat)/rad,yaw:flat?Math.atan2(-d[0],-d[2])/rad:0})
   },
   // A pair of eyes, or one with {only}. Each is a thin plate with painted pupil and catchlight on its own
   // blink bone, so a clip can close it. The plate stands .3 proud of the surface at depth z.
   eyes([x,y,z],parent,{w=2,h=2,rows,only,...rest}={}){
    const back=bone
    for(const s of only?[only]:sides){
     draw.bone('blink_'+tag(s),[s*x,y,z],parent)
     const face=rows??[...Array(h)].map((_,j)=>[...Array(w)].map((_,i)=>j||i!==(s<0?0:w-1)?'K':'W').join(''))
     draw.box('ink',[s*x,y,z+.2],[w,h,1],{art:{front:s>0&&rows?rows.map(r=>[...r].reverse().join('')):face},quiet:true,...rest})
    }
    bone=back
   }
  }
  build(draw)
  return p
 }
}
