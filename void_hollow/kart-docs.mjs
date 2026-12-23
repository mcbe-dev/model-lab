import {gallery} from '../_motion/catalog.mjs'
import fs from 'node:fs'
import {karts,clips,actions} from './karts.mjs'
const commands=lines=>'\x60\x60\x60mcfunction\n'+lines.join('\n')+'\n\x60\x60\x60'
const code=s=>'\x60'+s+'\x60'
// What each clip does and how it joins the others.
const notes={
 idle:'The frame and wheels stay still while the fan idles.',
 drive:'The wheels roll forward while the frame stays level. Each loop ends on whole wheel turns.',
 reverse:'The wheels roll backward without shaking the frame.',
 steer:'Layer. The inside front wheel turns a little farther than the outside wheel. The control wheel follows the actual wheel yaw and the frame rolls outward. The motorbike leans into the turn and its fork turns instead. The steering input picks the frame of the clip, so it eases in and out with the input.',
 pitch:'Layer. Braking dips the nose on the springs. Throttle squats the frame without lifting the nose. The acceleration input picks the frame.',
 drift:'Layer. The kart yaws into the corner and the front wheels counter-steer. A separate signed pose samples the bank and yaw. Wheel yaw and the control wheel share one counter-steering input.',
 drift_fx:'Layer. The vanilla falling dust emitter marks the rear tire patches only while drifting. The motorbike has one rear contact patch.',
 start:'Three growing revs shake the engine while small vanilla vapor puffs leave the starter exhaust. Then the clutch drops into a short squat.',
 boost:'A hidden exhaust housing slides out, releases a violet-pink pixel trail and retracts.',
 nitro:'Two stages. The booster housing deploys first, then the covers open and two canisters come out and push their nozzles back. The center jet is pink-violet; the side jets are cooler and shed separate sparks. The bright pixel cores hold their opacity for about two thirds of each particle lifetime, then fade at the tail.',
 spin:'A banana spin: two full turns that ease out, a wobble on the springs, then the kart settles.',
 hit:'An item hit launches the kart into one barrel roll about its center. It lands hard and the springs settle.',
 slip:'Oil slip: the tail swings left and right with decreasing amplitude and the kart drifts sideways.',
 bump:'Wall contact pushes the kart back and the frame dips forward on its springs. The nose never rises.',
 ramp_jump:'The springs compress, the kart flies level with the wheels hanging, then it lands and settles.',
 respawn:'The kart drops back onto the track, bounces twice and settles.',
 showoff:'Hydraulic hops: one straight, one on the left springs, one on the right. The fan screams and the booster peeks out once. The motorbike drops its kickstand, leans on it and revs instead.',
 finish:'A checkered flag rises out of the seat back and waves, then folds away. The karts bounce twice and the motorbike weaves.',
 item:'The nose hatch opens, a crystal orb climbs out and flies ahead, then the hatch closes on the empty bay.'
}
// What sets each kart apart in motion.
const character={
 rift_racer:'Stiff springs keep the racer flat. Stacks and intake trumpets kick with each rev, the wing flap opens for Boost and Nitro and then stands up as an air brake, and the pod lids open before the canisters rise. The whip and both mirrors swing on their own springs.',
 geode_buggy:'Long, soft springs let the wheels droop far below the frame in the air. The pipes kick with each rev, and the rack lids open for the canisters and clap on hard landings. The whip, the tow hook and the mud flaps swing freely.',
 halo_roadster:'The roadster is heavy, rolls slowly and settles late. The hood flaps open for Boost and Nitro, the rear deck opens for the canisters and the side pipes shake with each rev. The halo sways on its hinge and tips back like a hat at the finish.',
 shard_cycle:'The fork steers around its raked axis and the bike leans around the edge of its tires. Engine and exhaust shake with each rev, and the shard shells swing up like wings for Nitro. A small shard swings from each bar end.'
}
export function kartDocs(){
 for(const k of karts){
  const {id,title,description,lore}=k,dir=id+'/',src=JSON.parse(fs.readFileSync(dir+id+'.bbmodel'))
  const img=key=>'!['+title+' '+key+'](previews/'+id+'-'+key+'.png)'
  const bones=src.outliner,count=list=>list.reduce((n,g)=>n+1+count(g.children.filter(c=>c.name)),0)
  const target='@e[type=modelling:'+id+',c=1]'
  const table=['| Clip | Kind | Length | Motion |','| --- | --- | --- | --- |',...Object.entries(clips).map(([c,v])=>'| '+c.replaceAll('_',' ')+' | '+(v.base?'Base loop':v.layer?'Layer':'Action')+' | '+v.length+' s | '+notes[c]+' |')].join('\n')
  const text=['# '+title,description,lore,img('3d'),
   '[Blockbench project]('+id+'.bbmodel) · [Individual add-on]('+id+'.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)',
   src.elements.filter(e=>e.type==='cube').length+' cubes · '+count(bones)+' bones · '+src.resolution.width+'×'+src.resolution.height+' atlas · [32×32 gallery icon]('+id+'.png)',
   '## Ride it',
   (k.bike?'The rider sits astride the tank in front of the backrest.':'The open seat behind the steering wheel holds one rider.')+' Use the kart to mount it. Movement keys drive and the camera turns it. A kart is a machine, not a creature: it has no autonomous movement, it ignores fall damage and a fatal hit removes it without the vanilla death animation.',
   'Speed lives in component groups. Cruise is 0.35, Boost 0.5 and Nitro 0.65 for the length of their clips. Spin, hit, slip, bump and respawn drop to 0.08 until the clip ends. Every action is a behavior event that sets the synced '+code('modelling:action')+' property and starts a timer that resets it. Drifting is the '+code('modelling:drift')+' property.',
   '### Low light',img('night'),'The headlight eye and crystal inlays glow through the collection emission material. Everything else is lit normally.',
   gallery(id),
   '## Animation design',
   character[id],
   'The frame rides on visible springs. The axles stay on the ground while it rolls, dives and squats, and each coil shortens with it. Loose parts are simulated as damped springs and baked into the clips.',
   'Three base loops carry the wheel and fan turns. In game the wheels follow the ground speed and the fan follows a smoothed engine speed, so changing between idle, drive and reverse never resets or reverses a wheel. The editor and the GIFs bake whole turns for each clip.',
   'The steering, acceleration and drift attitude inputs sample separate poses. Drifting blends the requested turn into counter-steering in the same front wheel and control-wheel sampler. Dust runs in its own controller while the drift state is active. The GIFs sweep both left and right.',
   'Actions play once on top of whatever loop is running and start and end in the rest pose, so they blend in from and back to driving. Each hidden part rests inside its housing. The booster, nitro canisters, flag and orb only leave it during their own clips.',
   table,
   'A motion review samples every clip at 20 Hz with full steering, braking and throttle on top, and halfway through the blend back to driving. It rejects parts that cut into each other or sink into the floor. Wheels, fan and spinning parts end every clip on whole turns.',
   '## Test in Bedrock','Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.',
   commands(['/summon modelling:'+id+' ~ ~ ~4',...actions.map(a=>'/event entity '+target+' modelling:'+a),'/event entity '+target+' modelling:drift_start','/event entity '+target+' modelling:drift_end']),
   'Run one action at a time and let it finish. Drift while steering to see the counter-steer and vanilla dust. The rider seat position, steering response and the speed-driven wheel turns and exhaust rendering are offline estimates and remain unverified in game.',
   '## Six views at rest','| Front | Back | Left |\n|:---:|:---:|:---:|\n| '+img('front')+' | '+img('back')+' | '+img('left')+' |\n| **Right** | **Top** | **Bottom** |\n| '+img('right')+' | '+img('top')+' | '+img('bottom')+' |',
   '## Texture and gallery icon','| Enlarged atlas | Enlarged icon |\n|:---:|:---:|\n| '+img('texture')+' | '+img('icon')+' |',
   'Repeated parts share UV islands. The images are offline renders. In-game appearance and behavior remain unverified.',
   'Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.']
  fs.writeFileSync(dir+'README.md',text.join('\n\n')+'\n')
 }
}
