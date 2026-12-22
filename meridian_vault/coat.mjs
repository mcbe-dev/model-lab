// Coats: painted surfaces for living bodies. A material name such as `fur:rust` picks a surface and
// a ramp, and `@face` lays hand-placed pixel rows over it. Machine metals stay in paint.mjs.
const {max,min,abs,floor,hypot,round}=Math
// Each ramp runs from the deepest fold to the brightest edge and shifts its hue on the way.
export const coats={
 rust:'4a1a16 7a2f1c a94a20 cf6a28 ea9040 fbc26e',
 fawn:'5a3522 8a5630 b57c42 d6a05c ecc383 fbe3b0',
 umber:'2a1a20 452a2a 633f34 855a42 a87a56 cda37a',
 sable:'17131f 262032 383049 4f4663 6c6385 948bad',
 slate:'1a2233 2a3850 3d5270 557093 7894b0 a6bccb',
 cream:'7d6650 a98e6b cdb48a e6d2a8 f5e7c4 fffae6',
 sand:'6e4a34 9b7049 c49a62 dfbd80 f0d9a2 fdf0cb',
 snow:'5f6a86 8b98b0 b4c0cd d5dde0 ecf0ea ffffff',
 rose:'6b2a3c 96434e bf6563 dc8c7e f0b59d fcdcc2',
 velvet:'1c1230 301d4c 4a2f6d 684792 8a68b3 b394d2',
 moss:'22302a 34493a 4c664a 6d8659 95a870 c4cf96',
 shell:'3d2320 63392b 8f5a36 b98148 dcaa66 f4d594'
}
for(const k in coats)coats[k]=coats[k].split(' ')
// Letters for hand-placed pixels. Digits 0-5 pick a tone of the ramp under them.
export const inks={
 k:'110f20',K:'2b243b',u:'51445f',w:'fff4d5',W:'ffffff',v:'d5c8a0',
 j:'16c7aa',J:'4df4ce',s:'9effdf',S:'efffff',t:'016575',T:'0bc2bb',
 g:'b97940',G:'e2a95a',y:'f8d78c',Y:'fff1bb',o:'865134',O:'59372c',
 i:'f5e7c4',e:'e6d2a8',d:'cdb48a',b:'98643e',B:'bf904e',c:'c8692f',C:'e8923f',r:'243249',R:'455e70',q:'648497',
 p:'e08a7a',P:'f3b6a0',n:'3a1c1d',m:'9a4326',x:'c4483e',X:'ec7352'
}
const hash=(x,y,s)=>{
 let h=Math.imul(x+7,374761393)+Math.imul(y+13,668265263)+Math.imul(s+1,1442695041)
 h=Math.imul(h^h>>>13,1274126177)
 return ((h^h>>>16)>>>0)/2**32
}
const across={top:1,bottom:1}
// Each surface returns the tone of one texel. The engine shades the directions, so a surface only
// paints its material, a lit upper edge and a contact shadow.
const surfaces={
 // Short strokes run down the flanks and back along the spine. A ragged fringe closes the lower edge.
 fur({x,y,W,H,side,seed}){
  const flat=across[side],lane=x+2*seed,step=floor((y+(lane*2)%5)/3)
  const r=hash(lane>>(flat?0:0),step,seed)
  let t=r<.17?2:r>.82?4:3
  if(side==='bottom')return max(1,t-1)
  if(flat)return x===0||x===W-1?(r<.4?2:3):t
  if(y===0)return H>2?(r<.3?5:4):4
  if(y===1&&H>4&&hash(x,9,seed)<.42)return 4
  if(y===H-1&&H>2)return hash(x>>1,3,seed)<.55?1:2
  if(y===H-2&&H>4&&hash(x,5,seed)<.45)return 2
  return t
 },
 // Rows of overlapping feathers, each with a lit crown and a shaded gap.
 plume({x,y,W,H,side,seed}){
  const row=floor((y+1)/3),k=(x+(row%2)*2+seed)%4,v=(y+1)%3
  let t=v===0?(k===0?2:4):v===1?(k===0?2:3):(k===0?1:k===2?3:2)
  if(side==='bottom')t=max(1,t-1)
  if(y===0&&!across[side])t=min(5,t+1)
  if(y===H-1&&!across[side]&&H>2)t=min(t,2)
  return t
 },
 // Smooth skin: a soft light above, a cool belly below and a few paired spots.
 hide({x,y,W,H,side,seed}){
  const r=hash((x+(y>>1))>>1,y>>1,seed)
  if(side==='bottom')return r<.3?1:2
  if(across[side])return r<.14?2:r>.7?4:3
  if(y===0&&H>1)return r>.35?4:5
  if(y===H-1&&H>2)return r<.6?1:2
  const v=(y+.5)/H
  if(r<.12)return 2
  return v<.34?(r>.4?4:3):v>.72?(r<.55?2:3):r>.86?4:3
 },
 // A bevelled plate: lit upper and front edges, a shaded lower edge, one glint and corner rivets.
 plate({x,y,W,H,seed}){
  const i=min(x,W-1-x),j=min(y,H-1-y)
  if(W>=6&&H>=6&&i===1&&j===1)return 5
  if(y===0)return x<W-1?4:3
  if(y===H-1)return x>0?1:2
  if(x===0)return 4
  if(x===W-1)return 2
  const d=(x+y+seed)%(W+3)
  return H>3&&W>3&&(d===2||d===3)&&y<H*.6?4:H>3&&y===H-2&&hash(x>>1,1,seed)<.4?2:3
 },
 // Long folds under a lit top edge and a dark hem.
 cloth({x,y,W,H,side,seed}){
  const k=(x+seed)%5
  if(side==='bottom')return k===3?2:1
  const t=[3,4,3,2,3][k]
  if(across[side])return t
  if(y===0)return 4
  if(y===H-1&&H>2)return 1
  return y===H-2&&H>4?max(2,t-1):t
 },
 // The cut edge of stacked sheets. The top sheet stays clean.
 page({x,y,W,H,side,seed}){
  if(across[side])return x===0||x===W-1||y===0||y===H-1?3:hash(x>>2,y,seed)<.16?3:4
  return (y+seed)%2?(hash(x>>1,y,seed)<.25?2:3):4
 },
 // Long grain with a seam between boards.
 wood({x,y,W,H,seed}){
  const long=W>=H,a=long?x:y,b=long?y:x,r=hash((a+b*3)>>2,b,seed)
  if(b%4===3)return 1
  if(b%4===0)return r<.7?4:3
  return r<.2?2:r>.88?4:3
 },
 // A lamp: a dark rim, then light that brightens toward its heart.
 lamp({x,y,W,H}){
  const i=min(x,W-1-x),j=min(y,H-1-y)
  if(W>3&&H>3&&(i===0||j===0))return i+j===0?0:1
  const d=hypot((x-(W-1)/2)/(W/2),(y-(H-1)*.55)/(H/2))
  return d<.32?5:d<.62?4:d<.95?3:2
 },
 // A dark eye with a catchlight. Give it a bone of its own so that a blink can squash it.
 eye({x,y,W,H,side}){
  if(side!=='front')return 0
  return x===0&&y===0?'fff4d5':W*H>3&&x===W-1&&y===H-1?2:0
 },
 // A small world: glowing bands that shift from one latitude to the next.
 globe({x,y,W,H,side,seed}){
  if(across[side])return x*y===0||x===W-1||y===H-1?2:4
  const band=[4,2,3,1,3][(y+seed)%5]
  return hash(x>>1,y,seed)<.28?band+1:band
 },
 // One tone with a lit edge for parts too small to hold a pattern.
 plain({x,y,W,H,side}){
  if(side==='bottom')return y===0&&H>1?2:1
  if(across[side])return y===H-1?3:4
  return y===0&&H>1?4:y===H-1&&H>2?2:3
 }
}
// A creature can bring its own ramps and surfaces under names of its choice.
export function rampOf(p,key,ramps){
 const own=p.ramps?.[key]
 return (typeof own==='string'?own.split(' '):own)??coats[key]??ramps[key]
}
export function coat(name,p,ramps,face){
 const [kind,key]=name.split(':'),surface=p.surfaces?.[kind]??surfaces[kind],ramp=rampOf(p,key,ramps)
 if(!surface||!ramp)throw Error(p.id+' has no material '+name)
 const seed=(face.w*3+face.h*5+face.d*7+face.side.length)%11
 const value=surface({...face,seed,hash,ramp})
 return typeof value==='string'?value:ramp[max(0,min(5,value))]
}
// Pixel rows by face. `side` covers both flanks and is drawn from the front edge to the back edge.
// The top is seen from above with the front edge last. A dot keeps the coat, + and - shift its tone,
// = forces the middle tone and _ cuts a hole. The far side of a flat sheet repeats the near side.
export function mark(p,name,face,hex,ramp){
 const art=p.marks?.[name]
 if(!art)return hex
 const {side,x,y,W,H,h,d}=face,flank=side==='left'||side==='right'
 let rows=art[side]??(flank?art.side:undefined)
 if(!rows&&side==='bottom'&&!h)rows=art.top?.toReversed()
 if(!rows&&side==='back'&&!d)rows=art.front?.map(r=>[...r].reverse().join(''))
 if(!rows)return hex
 if(rows.length!==H||rows.some(r=>[...r].length!==W))throw Error(`${p.id} @${name} ${side} needs ${H} rows of ${W} texels, not ${rows.length} rows of ${rows.map(r=>r.length)}`)
 const c=rows[y][flank&&side==='left'?W-1-x:x]
 if(c==='.')return hex
 if(c==='_')return null
 if(c>='0'&&c<='5')return ramp[+c]
 if(c==='=')return ramp[3]
 if(c==='+'||c==='-'){
  const at=ramp.indexOf(hex)
  return ramp[max(0,min(5,(at<0?3:at)+(c==='+'?1:-1)))]
 }
 const ink=p.inks?.[c]??inks[c]
 if(!ink)throw Error(`${p.id} @${name} uses the unknown ink ${c}`)
 return ink
}
