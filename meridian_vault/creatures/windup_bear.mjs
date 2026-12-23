import {TAU,smooth,hump,hold,shut,sides,bounce,clamp} from '../kit.mjs'
import {keys,ring} from '../rig.mjs'
const {sin,cos,floor,max}=Math,deg=180/Math.PI
// An escapement: every whole step of v is a quick push and a rest.
const tick=(v,push=.5)=>floor(v)+smooth((v-floor(v))/push)
// One click at the given moment.
const click=(u,at,length=.025)=>smooth((u-at)/length)

export default {
 id:'windup_bear',action:'wind',
 story:'A wind-up bear cub with a brass key in its back. It marches in place to wind itself whenever the key runs down.',
 view:{span:40,center:14.4,yaw:.46,pitch:.2},size:{width:.9,height:1.6},egg:['#c9803f','#f8d78c'],
 limbs:{leg1:{paw:'paw1'},leg3:{paw:'paw3'}},
 springs:{ear1:{hz:3.4,damp:.4,limit:16,guard:[1,0,0]},ear3:{hz:3.4,damp:.4,limit:16,guard:[-1,0,0]}},
 ramps:{teddy:'46201f 6c3527 95502d ba6f39 da9853 f2c784',cream:'8f6f52 bd9a72 dfc598 f2deb4 fbf0cf fffaea'},
 inks:{h:'7d4328'},
 surfaces:{
  // Short plush: calm, with a few soft tufts, a lit crown and a shaded seam below.
  plush({x,y,W,H,side,seed,hash}){
   const r=hash((x+(y&1))>>1,y>>1,seed),edge=x===0||x===W-1
   if(side==='bottom')return r<.35?1:2
   if(side==='top')return edge||y===0||r<.06?3:4
   if(y===0)return 4
   if(y===H-1&&H>2)return 2
   return r>.93?4:3
  }
 },
 marks:{
  face:{front:[
   '.....h.....',
   '4=========4',
   '=====h=====',
   '=44=====44=',
   '===========',
   '===========',
   '===========',
   'pp=======pp',
   '===========',
   '...........'],
   top:[
   '.....h.....',
   '...........',
   '.....h.....',
   '...........',
   '.....h.....',
   '...........',
   '.....h.....',
   '...........',
   '.....h.....',
   '...........']},
  muzzle:{front:['.......','.......','.h...h.','..hhh..']},
  // A cream patch frames the porthole.
  belly:{front:['==iiiiiii==','=iiiiiiiii=',...Array(5).fill('iiiiiiiiiii'),'=eeeeeeeee=']},
  heart:{front:['kJkJk','JSJJJ','JJJJT','kJJTk','kkTkk']},
  bow:{front:['Gqqq','GRRR','Grrr']},wob:{front:['qqqG','RRRG','rrrG']},
  inner:{front:['.....','.iii.','.iii.','.iii.']},
  toes:{front:['.....','.-.-.','eeeee'],side:['.......','.......','eeeeeee'],back:['.....','.....','ddddd'],bottom:['.....','.www.','.www.','.www.','.....','w.w.w','.....']}
 },
 build({j,b}){
  j('torso',0,6,0)
  b('plush:teddy',0,14.5,0,8,5,6)
  b('cloth:robe@wob',2.9,14,-4.7,4,3,1,10)
  b('cloth:robe@bow',-2.9,14,-4.7,4,3,1,-10)
  b('plate:gold',0,14,-5,2,2,1)
  j('belly',0,9,0,'torso')
  b('plush:teddy@belly',0,9,0,11,8,9)
  b('plush:teddy',0,8.5,0,12,5,7)
  b('plush:teddy',0,7.5,5.1,4,3,2)
  for(const s of sides)b('plain:gold',s*5.9,6.5,0,1,3,3)
  b('plain:jade@heart',0,8.75,-4.6,5,5,1)
  for(const s of sides){b('plain:gold',s*3,8.75,-4.9,1,5,1);b('plain:gold',0,8.75+s*3,-4.9,5,1,1)}
  j('head',0,16,0,'torso')
  b('plush:teddy@face',0,21,-1,11,10,10)
  b('plush:teddy',0,21,-1,13,8,8)
  b('plain:cream@muzzle',0,18,-7,7,4,3)
  b('plain:ink',0,19.2,-8.3,3,2,1)
  j('eyes',0,21.5,-5.8,'head')
  for(const s of sides)b('eye:ink',s*3.5,21.5,-5.8,2,3,1)
  for(const s of sides){
   j('ear'+(s+2),s*5,24.5,-.5,'head')
   b(s<0?'plush:teddy@inner':'cloth:robe@inner',s*5.7,25.4,-1,5,4,2)
   b(s<0?'plush:teddy':'cloth:robe',s*5.7,27.9,-1,3,1,2)
  }
  for(const s of sides){
   j('arm'+(s+2),s*6.4,14,0,'torso')
   const t=10/deg,at=d=>[s*(6.4+d*sin(t)),14-d*cos(t),0]
   b('plush:teddy',...at(2),3,6,4,s*10)
   b('plush:cream',...at(6),3,2,4,s*10)
   b('plain:gold',s*8,14,0,1,3,3,s*10)
  }
  j('key',0,16.5,4,'torso')
  b('plate:gold',0,16.5,5,2,2,4)
  b('plate:gold',0,16.5,7.5,10,3,2)
  for(const s of sides)for(let i=0;i<8;i++)b('plain:gold',s*9.5+5*sin(i*TAU/8),16.5+5*cos(i*TAU/8),7.5,5,2,i%2?1:2,-i*45)
  for(const s of sides){
   j('leg'+(s+2),s*3.1,6,0,'torso')
   b('plush:teddy',s*3.1,4.5,0,4,5,5)
   j('paw'+(s+2),s*3.1,1.5,0,'leg'+(s+2))
   b('plush:teddy@toes',s*3.1,1.5,-1.3,5,3,7)
  }
 },
 clips:{
  // The spring runs down tick by tick, the bear sags with it and catches itself.
  idle:[4.5,(q,u)=>{
   const tilt=click(u,.13)+click(u,.2)-click(u,.38)-click(u,.43)
   const run=[.1,.19,.28,.37,.47,.58].reduce((s,at)=>s+click(u,at),0)
   const back=keys(u,[.7,0],[.735,1,'out'],[1,1]),slump=keys(u,[.44,0],[.48,.2],[.55,.2],[.6,.6],[.66,.62],[.7,1],[.735,-.28,'out'],[.77,.1],[.81,0])
   q.move('torso',0,-.9*slump-.12*(1-cos(TAU*2*u)),0);q.turn('torso',-5*slump)
   q.turn('head',-13*slump,5*tilt,7*tilt)
   for(const s of sides)q.turn('arm'+(s+2),7*slump,0,-s*2*slump)
   q.turn('key',0,0,-9*run+54*back+5*ring(4.5*u,3.32,4,7))
   q.size('eyes',1,shut(u,.31,4.5)*(1-.6*hold(u,.56,.66,.69,.72))*shut(u,.9,4.5))
  }],
  // A tin march: the body tips onto the standing foot and rests there until the next beat.
  walk:[1.6,(q,u)=>{
   const c=TAU*(2*u-.3125),stiff=a=>Math.tanh(2.2*cos(a))/Math.tanh(2.2)
   const lean=stiff(c),swing=stiff(TAU*2*u-.3)
   q.walk(u,{gait:'biped',cycles:2,duty:.625,reach:2.4,lift:1.7,toe:16})
   q.move('torso',-.9*lean,-.3*cos(2*c),0);q.turn('torso',0,-3*swing,6*lean)
   q.turn('head',-2.5*cos(2*c-.8),2*swing,-4.5*stiff(c-.5))
   q.turn('arm1',-30*swing);q.turn('arm3',30*swing)
   q.turn('key',0,0,-45*tick(8*u))
  }],
  wind:[3.2,(q,u)=>{
   // Sag, four strokes of the key that lift the bear notch by notch, four high steps, a hop.
   // The march lets the key run back, so it ends where it began.
   const f=64*u,v=clamp((f-18)/18)*4,wound=tick(v,.55),stroke=v>0&&v<4?hump(v%1,0,.8):0
   const sag=keys(u,[0,0],[.05,.3],[.09,.3],[.14,.7],[.18,.7],[.23,1],[1,1])*(1-1.15*wound/4)+.15*smooth((u-.8)/.1)
   const s=clamp((f-37)/16)*4,step=s>0&&s<4?sin(Math.PI*(s%1)):0,left=floor(s)%2===0
   const crouch=hump(u,.8,.87)+.8*hump(u,.92,.985),up=sin(Math.PI*clamp((u-.845)/.09)),arms=hold(u,.82,.875,.92,.99)
   q.turn('key',0,0,90*wound-360*smooth((f-37)/22))
   q.turn('torso',-9*sag,4*stroke*(floor(v)%2?1:-1),(left?-5:5)*step)
   q.move('torso',(left?1:-1)*step,-1.1*sag+.5*stroke-1.1*crouch,0)
   q.turn('head',-19*sag+6*stroke-4*crouch+8*up,0,(left?3:-3)*step);q.move('head',0,.5*max(0,sag),0)
   q.size('belly',1+.07*stroke,1+.04*stroke,1+.08*stroke)
   q.size('eyes',1,1-.75*keys(u,[0,0],[.23,1],[.29,1],[.33,0,'out'],[1,0]))
   for(const d of sides){
    const on=(d<0)===left?step:0
    q.turn('arm'+(d+2),12*sag+36*step*((d<0)===left?-1:1),0,d*(70*arms-3*sag+15*stroke))
    q.foot('leg'+(d+2),{y:2.8*on,z:-3.4*on,pitch:16*on})
   }
   q.carry(0,3.4*up,0)
  }],
  // It rocks back on its heels like a roly-poly.
  hit:[.4,(q,u)=>{
   const k=keys(u,[0,0],[.22,1,'out'],[.6,-.35],[.85,.08],[1,0])
   q.turn('torso',15*k,0,3*k);q.move('torso',0,-.3*Math.abs(k),1.3*k)
   q.turn('head',9*k,0,-5*k)
   q.turn('arm1',32*k,0,-10*k);q.turn('arm3',32*k,0,10*k)
   q.feet({y:.35*max(0,k),pitch:9*max(0,k)})
   q.turn('key',0,0,-38*k)
   q.size('eyes',1,1-.88*hold(u,0,.1,.6,.9))
  }]
 },
 death:[2.4,'The key ticks slower and slower and stops in the middle of a step. The toy bear hangs there on one leg, then tips over stiffly onto its side and shuts its eyes.',(q,u)=>{
  const t=2.4*u,jolt=hold(t,0,.08,.12,.32)
  // One slow step, then the other foot stays in the air when the spring is empty.
  const one=clamp((t-.26)/.28),lift1=sin(Math.PI*one),two=smooth((t-.62)/.16),lean=lift1-1.1*two
  const drop=clamp((t-1)/.46),fall=drop**2.3,roll=90*fall,a=roll/deg,skid=smooth((fall-.12)/.7),tuck=smooth((fall-.45)/.5)
  const knock=bounce(t,1.56,.1)+.25*bounce(t,1.73,.07),free=smooth((t-1)/.12),rest=smooth((t-1.5)/.25)
  q.turn('key',0,0,8*jolt-34*click(t,.1,.12)-26*click(t,.32,.14)-18*click(t,.54,.16)-12*click(t,.78,.12)+4*ring(t,1.46,4,7))
  q.turn('torso',7*jolt-3*two*(1-rest),0,(5*lean+7*two*smooth((t-.82)/.2))*(1-free))
  q.move('torso',-1.1*lean*(1-free),-.3*two*(1-free),0)
  q.turn('head',12*jolt-7*two*(1-rest)-4*rest,0,-4*lean*(1-free)+9*fall*(1-rest)+3*rest-7*knock)
  // The feet hold for the first part of the fall, then they slip away under the body.
  q.turn('heart',0,0,roll-5*knock)
  q.move('heart',(3*cos(a)-3-14.4*sin(a))*(1-skid)-3*skid,0,0)
  q.foot('leg3',{y:1.6*lift1,z:-2*smooth(one),pitch:9*lift1})
  q.foot('leg1',{y:2*two,z:-2.6*two,pitch:12*two})
  q.limp(free)
  q.turn('leg1',24*free-16*rest,0,-11*rest);q.turn('leg3',-14*free+20*rest,0,-5*rest)
  // The lower arm and ear fold in, so that the flank and the head carry the body.
  q.turn('arm1',30*jolt+22*lift1-30*two+80*tuck,0,-10*jolt+12*tuck);q.move('arm1',2.7*tuck,0,0)
  q.turn('arm3',30*jolt-22*lift1+30*two-4*rest,0,10*jolt+34*fall*(1-rest)+12*knock)
  q.firm(tuck,'ear1');q.move('ear1',1.8*tuck,0,0)
  q.size('eyes',1,1-.88*max(hold(t,0,.05,.12,.28),.5*two*(1-smooth((t-1)/.1)),smooth((t-1.46)/.12)))
  q.land(1,'ear1','key')
 }]
}
