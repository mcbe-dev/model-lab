import assert from 'node:assert/strict'

// A chain of rigid rotations cannot increase the sum of pivot distances.
// Include the extrema of every linear translation, including blended poses. A scale track grows the
// bone around its pivot, so its radius grows by the largest factor.
export function envelope(bones,animations){
 const norm=v=>Math.hypot(...v)
 const delta=(a,b)=>a.map((v,i)=>v-b[i])
 const offsets={},radii={},scales={}
 for(const b of bones){offsets[b.name]=[0,0,0];scales[b.name]=1}
 for(const clip of Object.values(animations)){
  // A remapped clip time (anim_time_update) still only visits its own keyframes, so the envelope holds.
  assert(!clip.blend_weight&&!clip.override_previous_animation)
  for(const [name,channels] of Object.entries(clip.bones)){
   assert(!channels.relative_to)
   for(const v of Object.values(channels.scale??{})){
    assert(v.length===3&&v.every(Number.isFinite))
    scales[name]=Math.max(scales[name],...v.map(Math.abs))
   }
   for(const v of Object.values(channels.position??{})){
    assert(v.length===3&&v.every(Number.isFinite))
    v.forEach((x,i)=>offsets[name][i]=Math.max(offsets[name][i],Math.abs(x)))
   }
  }
 }
 for(const b of bones.slice().reverse()){
  if(b.parent)assert(bones.findIndex(x=>x.name===b.parent)<bones.indexOf(b))
  let r=radii[b.name]??0
  for(const c of b.cubes){
   const center=c.origin.map((v,i)=>v+c.size[i]/2)
   const pivot=c.pivot??center
   r=Math.max(r,norm(delta(pivot,b.pivot))+norm(delta(center,pivot))+norm(c.size.map(v=>v/2+Math.abs(c.inflate??0))))
  }
  radii[b.name]=r*scales[b.name]+norm(offsets[b.name])
  if(b.parent){
   const parent=bones.find(a=>a.name===b.parent)
   radii[b.parent]=Math.max(radii[b.parent]??0,radii[b.name]+norm(delta(b.pivot,parent.pivot)))
  }
 }
 const body=bones.find(b=>b.name==='body')
 assert(bones.every(b=>b===body||b.parent&&b.parent!=='root'||b.name==='root'&&!b.cubes.length))
 assert(body.parent==='root'&&!body.pivot[0]&&!body.pivot[2])
 assert(Object.values(animations).every(c=>!c.bones.root))
 return {diameter:Math.ceil(radii.body/8)+1,center:body.pivot[1]/16}
}
