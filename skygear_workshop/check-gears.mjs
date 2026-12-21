import assert from 'node:assert/strict'
import {planes,profiles,mesh,follow,angle,compatible,advance,attach} from './gears.mjs'
const root={ratio:1,offset:0}
let placements=0, poses=0
function teeth(profile,x,y,degrees){
  const {root,tip,width,teeth}=profile
  return Array.from({length:teeth},(_,i)=>{
    const a=(degrees+360*i/teeth)*Math.PI/180
    const c=Math.cos(a),s=Math.sin(a),r=(tip+root)/2
    return {x:x-s*r,y:y+c*r,axes:[[c,s,width/2],[-s,c,(tip-root)/2]]}
  })
}
function gap(a,b){
  const axes=[...a.axes,...b.axes]
  return Math.max(...axes.map(([x,y])=>Math.abs((a.x-b.x)*x+(a.y-b.y)*y)-
    axes.reduce((sum,[u,v,r])=>sum+r*Math.abs(x*u+y*v),0)))
}
for(const [axis,[u,v,w]] of Object.entries(planes)){
  for(const [size,A] of Object.entries(profiles)){
    const a={axis,size,at:[-7,2,-1]}
    for(const [other,B] of Object.entries(profiles)){
      for(let i=0;i<4;i++){
        const b={axis,size:other,at:[...a.at]}
        const distance=A===B?A.teeth/8:1
        const dx=[1,0,-1,0][i]*distance,dy=[0,1,0,-1][i]*distance
        b.at[u]+=dx-(A===B?0:dy)
        b.at[v]+=dy+(A===B?0:dx)
        const edge=mesh(a,b),node=follow(root,edge)
        assert(compatible(root,follow(node,mesh(b,a)),size))
        assert(!compatible(node,{...node,offset:node.offset+edge.pitch/2},other))
        assert(!compatible(node,{...node,ratio:-node.ratio},other))
        placements++
        if(axis!=='z')continue // All three planes use identical local coordinates.
        const x=16*(b.at[u]-a.at[u]),y=16*(b.at[v]-a.at[v]),d=Math.hypot(x,y)
        assert(d>Math.hypot(A.tip,A.width/2)+B.root)
        assert(d>Math.hypot(B.tip,B.width/2)+A.root)
        assert(d<A.tip+B.tip)
        for(let j=0;j<720;j++){
          const t=j*360/A.teeth/720
          const left=teeth(A,0,0,t),right=teeth(B,x,y,angle(node,t))
          for(const p of left)for(const q of right){
            if(Math.abs(p.x-q.x)>6 || Math.abs(p.y-q.y)>6)continue
            assert(gap(p,q)>.025,[size,other,t,gap(p,q)].join(' '))
          }
          poses++
        }
      }
    }
    const b={...a,at:[...a.at]}
    b.at[w]++
    assert.throws(()=>mesh(a,b))
    assert.throws(()=>mesh(a,{...a,axis:axis==='x'?'z':'x'}))
  }
}
const ref={degrees:315,rpm:32,tick:0}
const stop={degrees:advance(ref,100),rpm:0,tick:100}
assert.equal(advance(stop,400),1275)
assert.equal(advance({...stop,rpm:-32},200),315)
console.log({placements,poses})
// A fresh gear closing a square must agree with both paths at every speed.
const gear=(x,y)=>({axis:'z',at:[x,y,0],size:'small'})
const start={gear:gear(0,0),node:root}
const neighbors=[gear(0,1),gear(1,0)].map(g=>({gear:g,node:attach(g,[start])}))
const end=gear(1,1)
const placed=attach(end,neighbors)
assert.deepEqual(placed,root)
assert.deepEqual(attach(end,[...neighbors].reverse()),placed)
for(const rpm of [-256,-7.5,0,13.25,256]){
  for(const tick of [0,1,37,20000]){
    const t=advance({...ref,rpm},tick)
    const phase=angle(placed,t)+angle(neighbors[0].node,t)
    assert(Math.abs(phase%45-22.5)<1e-7)
  }
}
for(const bad of [{ratio:1,offset:22.5},{ratio:-1,offset:0}]){
  assert.throws(()=>attach(end,[neighbors[0],{...neighbors[1],node:bad}]),/Conflicting/)
}
console.log('PASS late placement, restart, reverse, closed loop and conflict rejection')
